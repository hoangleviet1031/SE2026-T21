import { describe, expect, it } from 'vitest';
import { forEachLimit } from './pool';

const tick = () => new Promise((r) => setTimeout(r, 0));

describe('forEachLimit', () => {
  it('không chạy quá limit việc cùng lúc và làm hết các việc', async () => {
    let running = 0;
    let peak = 0;
    const done: number[] = [];
    await forEachLimit([1, 2, 3, 4, 5, 6, 7], 3, async (n) => {
      running++;
      peak = Math.max(peak, running);
      await tick();
      done.push(n);
      running--;
    });
    expect(peak).toBe(3);
    expect(done.sort()).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('nhận việc theo thứ tự mảng', async () => {
    const started: number[] = [];
    await forEachLimit([1, 2, 3, 4], 2, async (n) => {
      started.push(n);
      await tick();
    });
    expect(started).toEqual([1, 2, 3, 4]);
  });

  it('mảng rỗng và limit lớn hơn số việc đều chạy được', async () => {
    await forEachLimit([], 3, async () => {});
    const seen: number[] = [];
    await forEachLimit([1, 2], 10, async (n) => void seen.push(n));
    expect(seen).toEqual([1, 2]);
  });

  it('một việc lỗi: không nhận việc mới, chờ việc đang chạy xong rồi ném lỗi đầu tiên', async () => {
    const started: number[] = [];
    const finished: number[] = [];
    const run = forEachLimit([1, 2, 3, 4, 5], 2, async (n) => {
      started.push(n);
      if (n === 1) throw new Error('lỗi 1');
      await tick();
      await tick();
      finished.push(n);
    });
    await expect(run).rejects.toThrow('lỗi 1');
    // Việc 2 đã chạy lúc việc 1 lỗi thì được chờ xong; 3, 4, 5 không bắt đầu
    expect(started).toEqual([1, 2]);
    expect(finished).toEqual([2]);
  });

  it('nhiều việc lỗi thì ném lỗi tới trước', async () => {
    const run = forEachLimit([1, 2], 2, async (n) => {
      if (n === 2) await tick();
      throw new Error(`lỗi ${n}`);
    });
    await expect(run).rejects.toThrow('lỗi 1');
  });
});
