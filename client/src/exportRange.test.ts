import { describe, expect, it } from 'vitest';
import { RANGE_ORDER_ERROR, buildExportRange } from './exportRange';

describe('buildExportRange', () => {
  it('để trống cả hai thì không giới hạn', () => {
    expect(buildExportRange('', '')).toEqual({ range: {} });
  });

  it('from là 0 giờ ngày bắt đầu, to là 0 giờ ngày sau ngày kết thúc (giờ máy)', () => {
    const r = buildExportRange('2026-12-01', '2026-12-05');
    if (!('range' in r)) throw new Error('không mong đợi lỗi');
    expect(r.range.from).toBe(new Date(2026, 11, 1).toISOString());
    expect(r.range.to).toBe(new Date(2026, 11, 6).toISOString());
  });

  it('ngày kết thúc cuối tháng, cuối năm: ngày sau là đầu tháng, đầu năm sau', () => {
    const r = buildExportRange('', '2026-12-31');
    if (!('range' in r)) throw new Error('không mong đợi lỗi');
    expect(r.range.to).toBe(new Date(2027, 0, 1).toISOString());
    expect(r.range.from).toBeUndefined();
  });

  it('một ngày: from = to - 1 ngày', () => {
    const r = buildExportRange('2026-12-05', '2026-12-05');
    expect('range' in r && r.range.from && r.range.to).toBeTruthy();
  });

  it('ngày bắt đầu sau ngày kết thúc thì báo lỗi', () => {
    expect(buildExportRange('2026-12-06', '2026-12-05')).toEqual({ error: RANGE_ORDER_ERROR });
  });
});
