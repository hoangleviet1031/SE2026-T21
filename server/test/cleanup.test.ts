import { afterEach, describe, expect, it, vi } from 'vitest';
import { runCleanupTask, startCleanupSchedule, type CleanupTask } from '../src/cleanup';

// Lịch dọn định kỳ (nợ N29): lỗi một tác vụ không làm sập tiến trình hay chặn tác vụ kia.
const ok = (name: string, removed: number): CleanupTask => ({
  name,
  run: vi.fn(() => removed),
  describe: (n) => `dọn ${n} ${name}`,
});
const failing = (name: string): CleanupTask => ({
  name,
  run: vi.fn(() => {
    throw new Error('EACCES: thư mục upload hỏng');
  }),
  describe: () => '',
});

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
});

describe('runCleanupTask', () => {
  it('thành công: ghi log khi dọn được, im lặng khi không có gì', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {});
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(runCleanupTask(ok('a', 3))).toBe(true);
    expect(log).toHaveBeenCalledWith('dọn 3 a');
    log.mockClear();
    expect(runCleanupTask(ok('b', 0))).toBe(true);
    expect(log).not.toHaveBeenCalled();
    expect(err).not.toHaveBeenCalled();
  });

  it('thất bại: không ném, ghi một dòng JSON có tên tác vụ và thông báo lỗi', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(runCleanupTask(failing('cleanChunks'))).toBe(false);
    expect(err).toHaveBeenCalledOnce();
    const line = JSON.parse(String(err.mock.calls[0]?.[0])) as Record<string, unknown>;
    expect(line).toMatchObject({
      level: 'error',
      event: 'cleanup_failed',
      task: 'cleanChunks',
      message: 'EACCES: thư mục upload hỏng',
    });
  });

  it('giá trị ném không phải Error vẫn được ghi', () => {
    const err = vi.spyOn(console, 'error').mockImplementation(() => {});
    const task: CleanupTask = {
      name: 'x',
      run: () => {
        throw 'boom';
      },
      describe: () => '',
    };
    expect(runCleanupTask(task)).toBe(false);
    expect(JSON.parse(String(err.mock.calls[0]?.[0]))).toMatchObject({ message: 'boom' });
  });
});

describe('startCleanupSchedule', () => {
  it('một tác vụ hỏng lúc khởi động thì tác vụ còn lại vẫn chạy', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const first = failing('cleanKeys');
    const second = ok('cleanChunks', 1);
    const stop = startCleanupSchedule([first, second]);
    expect(first.run).toHaveBeenCalledOnce();
    expect(second.run).toHaveBeenCalledOnce();
    stop();
  });

  it('các chu kỳ sau vẫn chạy dù chu kỳ trước đã lỗi; dừng thì hết chạy', () => {
    vi.useFakeTimers();
    vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(console, 'log').mockImplementation(() => {});
    const first = failing('cleanKeys');
    const second = ok('cleanChunks', 0);
    const stop = startCleanupSchedule([first, second], 1000);
    vi.advanceTimersByTime(3000);
    expect(first.run).toHaveBeenCalledTimes(4);
    expect(second.run).toHaveBeenCalledTimes(4);
    stop();
    vi.advanceTimersByTime(3000);
    expect(first.run).toHaveBeenCalledTimes(4);
  });

  it('mặc định lặp mỗi 24 giờ', () => {
    vi.useFakeTimers();
    const task = ok('a', 0);
    const stop = startCleanupSchedule([task]);
    vi.advanceTimersByTime(24 * 60 * 60 * 1000 - 1);
    expect(task.run).toHaveBeenCalledTimes(1);
    vi.advanceTimersByTime(1);
    expect(task.run).toHaveBeenCalledTimes(2);
    stop();
  });
});
