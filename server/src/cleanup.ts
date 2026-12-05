// Lịch dọn định kỳ chạy được độc lập với `index.ts` để test được (nợ N29).

export const CLEANUP_INTERVAL_MS = 24 * 60 * 60 * 1000;

export interface CleanupTask {
  /** Tên ngắn ghi vào log để `journalctl` lọc được. */
  name: string;
  /** Trả số mục đã dọn. */
  run: () => number;
  /** Câu báo khi dọn được ít nhất một mục. */
  describe: (removed: number) => string;
}

/**
 * Chạy một tác vụ dọn, không bao giờ ném: lỗi fs hoặc CSDL ở đây không được làm sập tiến trình
 * hay chặn `app.listen` (systemd sẽ khởi động lại liên tục). Một dòng JSON như log request;
 * không ghi dữ liệu người dùng. Trả `true` nếu tác vụ chạy xong.
 */
export function runCleanupTask(task: CleanupTask): boolean {
  try {
    const removed = task.run();
    if (removed > 0) console.log(task.describe(removed));
    return true;
  } catch (error) {
    console.error(
      JSON.stringify({
        level: 'error',
        event: 'cleanup_failed',
        task: task.name,
        message: error instanceof Error ? error.message : String(error),
        stack: error instanceof Error ? error.stack : undefined,
      }),
    );
    return false;
  }
}

/**
 * Chạy ngay một lần rồi lặp mỗi 24 giờ. Mỗi tác vụ có try/catch riêng nên một tác vụ hỏng
 * không làm tác vụ kia bị bỏ qua, và lần dọn sau vẫn chạy. unref: lịch dọn không giữ tiến trình
 * sống khi server đã đóng. Trả hàm dừng lịch (dùng trong test).
 */
export function startCleanupSchedule(tasks: CleanupTask[], intervalMs = CLEANUP_INTERVAL_MS): () => void {
  const timers = tasks.map((task) => {
    runCleanupTask(task);
    return setInterval(() => runCleanupTask(task), intervalMs).unref();
  });
  return () => timers.forEach((t) => clearInterval(t));
}
