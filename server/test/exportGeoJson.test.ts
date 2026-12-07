import { describe, expect, it } from 'vitest';
import type { FormSchema, ServerRecord } from '@field-survey/shared';
import { exportGeoJson } from '../src/lib/exportGeoJson';

// Xuất GeoJSON (design §4.6, Could): mỗi phiếu có toạ độ hợp lệ là một Point [lng, lat].

const form: FormSchema = {
  id: 'ho',
  version: 1,
  title: 'Hộ',
  fields: [
    { id: 'ten', type: 'text', label: 'Tên' },
    { id: 'anh', type: 'photo', label: 'Ảnh' },
    { id: 'cong', type: 'gps', label: 'Cổng' },
    { id: 'nha', type: 'gps', label: 'Nhà' },
  ],
};

function rec(id: string, data: ServerRecord['data']): ServerRecord {
  return {
    id, formId: 'ho', formVersion: 1, data, version: 1, deleted: false,
    updatedAt: '2026-12-07T03:00:00.000Z', updatedBy: 'u_lan', updatedByName: 'Lan',
    createdBy: 'u_lan', createdByName: 'Lan',
  };
}

const photoUrl = (id: string) => `https://vd.test/a/${id}`;

describe('exportGeoJson', () => {
  it('toạ độ theo thứ tự [kinh độ, vĩ độ]; properties có cột cố định và trường thường, ảnh là URL', () => {
    const out = exportGeoJson([form], [rec('r1', { ten: 'An', anh: ['a1'], cong: { lat: 10.5, lng: 106.25, accuracy: 8 } })], photoUrl);
    expect(out.type).toBe('FeatureCollection');
    expect(out.features).toHaveLength(1);
    const f = out.features[0];
    expect(f?.geometry).toEqual({ type: 'Point', coordinates: [106.25, 10.5] });
    expect(f?.properties).toMatchObject({ id: 'r1', ten: 'An', anh: 'https://vd.test/a/a1', cong_accuracy: 8, updatedByName: 'Lan' });
  });

  it('không lặp _lat/_lng của trường đã làm hình học', () => {
    const out = exportGeoJson([form], [rec('r1', { cong: { lat: 1, lng: 2 } })], photoUrl);
    const keys = Object.keys(out.features[0]?.properties ?? {});
    expect(keys).not.toContain('cong_lat');
    expect(keys).not.toContain('cong_lng');
  });

  it('bỏ phiếu không có toạ độ; nhiều trường gps thì lấy trường đầu tiên có toạ độ hợp lệ', () => {
    const out = exportGeoJson(
      [form],
      [rec('khong', { ten: 'Không GPS' }), rec('hai', { nha: { lat: 3, lng: 4 } }), rec('ca', { cong: { lat: 1, lng: 2 }, nha: { lat: 3, lng: 4 } })],
      photoUrl,
    );
    expect(out.features.map((f) => f.properties.id)).toEqual(['hai', 'ca']);
    expect(out.features.map((f) => f.geometry.coordinates)).toEqual([[4, 3], [2, 1]]);
  });

  it('toạ độ ngoài khoảng hợp lệ coi như không có', () => {
    const out = exportGeoJson([form], [rec('x', { cong: { lat: 91, lng: 0 } }), rec('y', { cong: { lat: 0, lng: 181 } })], photoUrl);
    expect(out.features).toHaveLength(0);
  });

  it('không có phiếu thì FeatureCollection rỗng', () => {
    expect(exportGeoJson([form], [], photoUrl)).toEqual({ type: 'FeatureCollection', features: [] });
  });
});
