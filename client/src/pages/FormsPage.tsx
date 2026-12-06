import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { ExportButtons } from '../components/ExportButtons';
import { Icon } from '../components/Icon';
import { useCurrentProject, useCurrentProjectDb } from '../db/current';
import { filterForms, formTone, latestForms } from '../formDisplay';
import { canManageProject } from '../projects';
import { navigate } from '../useHashRoute';

/**
 * Tất cả biểu mẫu của dự án (ui.md màn hình 2b): trang chủ chỉ hiện 2 thẻ khi có từ 3 biểu mẫu,
 * trang này liệt kê hết bằng dòng gọn kèm ô tìm. Chỉ đọc IndexedDB; Xuất cần mạng như ở thẻ trang chủ.
 */
export function FormsPage() {
  const db = useCurrentProjectDb();
  const project = useCurrentProject();
  const forms = useLiveQuery(async () => (db ? db.forms.toArray() : []), [db]);
  const [query, setQuery] = useState('');
  // Dòng đang mở phần Sửa form / Xuất (mỗi lần một dòng cho gọn)
  const [openId, setOpenId] = useState<string | null>(null);
  const canManage = project ? canManageProject(project.role) : false;

  if (forms === undefined) return null;
  const all = latestForms(forms).map((form, index) => ({ form, index }));
  const shown = filterForms(all, query);

  return (
    <section className="all-forms" data-testid="all-forms">
      <a className="back" href="#/">
        ← Quay lại
      </a>
      <h2>Tất cả biểu mẫu ({all.length})</h2>
      <input
        type="search"
        aria-label="Tìm biểu mẫu"
        placeholder="Tìm biểu mẫu…"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      {all.length === 0 && <p>Chưa có biểu mẫu. Kết nối mạng một lần để tải về.</p>}
      {all.length > 0 && shown.length === 0 && <p data-testid="no-forms">Không có biểu mẫu nào khớp.</p>}
      <ul className="form-rows">
        {shown.map(({ form: f, index }) => (
          <li key={f.key} className={`frow tone-${formTone(index)}`}>
            <div className="frow-top">
              <span className="ft">
                <Icon name="form" />
              </span>
              <span className="t" id={`all-form-title-${index}`}>
                {f.title}
              </span>
              <button
                className="primary"
                aria-describedby={`all-form-title-${index}`}
                onClick={() => navigate('fill', f.id, crypto.randomUUID())}
              >
                <Icon name="plus" />
                Tạo
              </button>
              {canManage && (
                <button
                  type="button"
                  className="frow-more"
                  aria-expanded={openId === f.id}
                  aria-label={`Thêm tuỳ chọn cho ${f.title}`}
                  onClick={() => setOpenId(openId === f.id ? null : f.id)}
                >
                  ⋯
                </button>
              )}
            </div>
            {canManage && openId === f.id && (
              <div className="more">
                <a className="button-link" href={`#/builder/${encodeURIComponent(f.id)}`}>
                  Sửa form
                </a>
                {project && (
                  <ExportButtons projectId={project.id} formId={f.id} describedBy={`all-form-title-${index}`} />
                )}
              </div>
            )}
          </li>
        ))}
      </ul>
      {canManage && (
        <a className="add-row" href="#/builder">
          + Biểu mẫu mới
        </a>
      )}
    </section>
  );
}
