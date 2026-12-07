// Khoảng ngày lọc khi xuất (design §4.6, Could). Hàm thuần: đổi hai ngày giờ máy (`YYYY-MM-DD` của ô
// <input type="date">) thành hai thời điểm UTC gửi cho server: `from` là 0 giờ ngày bắt đầu, `to` là 0 giờ
// ngày SAU ngày kết thúc (không gồm), để "đến ngày 5" gồm cả ngày 5 theo giờ người dùng.

export interface ExportRange {
  from?: string;
  to?: string;
}

export const RANGE_ORDER_ERROR = 'Ngày bắt đầu phải trước hoặc bằng ngày kết thúc';

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

function localMidnight(day: string, plusDays: number): Date | null {
  const m = DATE.exec(day);
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + plusDays);
  // new Date tự "tràn" ngày không có thật (31/02): coi là không hợp lệ thay vì đoán
  if (d.getMonth() !== Number(m[2]) - 1 && plusDays === 0) return null;
  return Number.isNaN(d.getTime()) ? null : d;
}

/** Ô trống là không giới hạn phía đó. Trả lỗi chữ khi ngày bắt đầu sau ngày kết thúc. */
export function buildExportRange(fromDay: string, toDay: string): { range: ExportRange } | { error: string } {
  if (fromDay !== '' && toDay !== '' && fromDay > toDay) return { error: RANGE_ORDER_ERROR };
  const range: ExportRange = {};
  if (fromDay !== '') {
    const d = localMidnight(fromDay, 0);
    if (d) range.from = d.toISOString();
  }
  if (toDay !== '') {
    const d = localMidnight(toDay, 1);
    if (d) range.to = d.toISOString();
  }
  return { range };
}
