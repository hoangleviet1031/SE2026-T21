import type { FormSchema, GpsValue, ServerRecord } from '@field-survey/shared';
import { exportColumns, exportFields } from './exportTable';

// Xuất GeoJSON của một form (design §4.6, Could): mỗi phiếu có toạ độ là một Feature kiểu Point.
// Hàm thuần, dùng chung cột và định dạng ô với CSV để hai file khớp nhau; cách ghép URL ảnh do nơi gọi truyền vào.

export interface GeoFeature {
  type: 'Feature';
  geometry: { type: 'Point'; coordinates: [number, number] };
  properties: Record<string, string | number | boolean | null>;
}

export interface GeoCollection {
  type: 'FeatureCollection';
  features: GeoFeature[];
}

function validGps(v: unknown): v is GpsValue {
  if (typeof v !== 'object' || v === null || Array.isArray(v)) return false;
  const { lat, lng } = v as Record<string, unknown>;
  return (
    typeof lat === 'number' && typeof lng === 'number' &&
    Number.isFinite(lat) && Number.isFinite(lng) &&
    lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180
  );
}

/**
 * Phiếu lấy vị trí từ trường gps đầu tiên (theo thứ tự form) có toạ độ hợp lệ; phiếu không có toạ độ
 * thì bỏ qua vì Feature cần hình học. Toạ độ theo RFC 7946: [kinh độ, vĩ độ]. Trường gps đã dùng làm
 * hình học không lặp lại trong `properties` dạng `_lat`/`_lng`, nhưng `_accuracy` vẫn giữ.
 */
export function exportGeoJson(
  forms: FormSchema[],
  records: ServerRecord[],
  photoUrl: (attachmentId: string) => string,
): GeoCollection {
  const gpsIds = exportFields(forms).filter((f) => f.type === 'gps').map((f) => f.id);
  const columns = exportColumns(forms);
  const features: GeoFeature[] = [];
  for (const r of records) {
    const geoId = gpsIds.find((id) => validGps(r.data[id]));
    if (geoId === undefined) continue;
    const point = r.data[geoId];
    if (!validGps(point)) continue; // chỉ để thu hẹp kiểu: đã kiểm ở trên
    const properties: GeoFeature['properties'] = {};
    for (const c of columns) {
      if (c.header === `${geoId}_lat` || c.header === `${geoId}_lng`) continue;
      properties[c.header] = c.cell(r, photoUrl) ?? null;
    }
    features.push({ type: 'Feature', geometry: { type: 'Point', coordinates: [point.lng, point.lat] }, properties });
  }
  return { type: 'FeatureCollection', features };
}
