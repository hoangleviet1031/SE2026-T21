// Chạy song song có giới hạn (design §5.3 bước 1, N35). Tách khỏi engine để unit test được.

/**
 * Chạy `worker` cho từng phần tử, tối đa `limit` việc cùng lúc, nhận việc theo đúng thứ tự mảng.
 * Một việc ném lỗi thì không nhận thêm việc mới; các việc đang chạy vẫn được chờ xong (để không có
 * request bay lơ lửng sau khi vòng đồng bộ đã kết thúc), rồi ném lại lỗi đầu tiên.
 */
export async function forEachLimit<T>(
  items: readonly T[],
  limit: number,
  worker: (item: T) => Promise<void>,
): Promise<void> {
  let next = 0;
  let failed = false;
  let firstError: unknown;

  async function lane(): Promise<void> {
    while (!failed && next < items.length) {
      const item = items[next++]!; // chỉ số đã kiểm `< items.length` ở trên
      try {
        await worker(item);
      } catch (err) {
        if (!failed) firstError = err;
        failed = true;
      }
    }
  }

  await Promise.all(Array.from({ length: Math.max(1, Math.min(limit, items.length)) }, lane));
  if (failed) throw firstError;
}
