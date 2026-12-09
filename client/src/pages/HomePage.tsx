import { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import type { MeResponse } from '@field-survey/shared';
import { RemovedProjectBanners } from '../components/RemovedProjectBanners';
import { OrgsPage } from './OrgsPage';
import { ExportButtons } from '../components/ExportButtons';
import { RecordErrorBox } from '../components/RecordErrorBox';
import { getAccountValue } from '../db/accountDb';
import { useCurrentProject, useCurrentProjectDb } from '../db/current';
import { canManageProject } from '../projects';
import type { LocalAttachment, ProjectDb } from '../db/projectDb';
import { requestSync } from '../sync/engine';
import { dropAttachment, retryAttachment } from '../sync/attachments';
import { displayState } from '../sync/displayState';
import { staleWarnings } from '../sync/staleWarnings';
import { SYNC_FAILURE_MESSAGE, type SyncFailure } from '../sync/syncFailureMessage';
import { navigate } from '../useHashRoute';
import {
  RECORD_FILTERS,
  creatorLabel,
  creatorOfRecord,
  matchesFilter,
  needsAttention,
  recordCreators,
  type RecordFilter,
} from '../recordFilter';
import { statusIcon } from '../statusIcon';
import { HOME_FORM_LIMIT, formTone, homeForms, latestForms, matchesQuery } from '../formDisplay';
import { RECORD_PAGE_SIZE, editedAtFormatter, groupKey, groupRecordsByForm, pageGroups, recordTitle } from '../recordList';
import { Icon } from '../components/Icon';
import { listTypingBuffers } from '../db/typingBuffer';
import { getMemberIds } from '../db/memberIds';
import { unsavedNewRecords } from '../typingBuffer';

export function HomePage() {
  const db = useCurrentProjectDb();
  return (
    <>
      <RemovedProjectBanners />
      {db === null ? <NoProject /> : db && <ProjectHome db={db} />}
    </>
  );
}

/**
 * Chưa có dự án active nào. Chưa từng nhận /me thì đang tải (vừa đăng nhập, hoặc mất mạng ngay sau
 * đó); đã nhận mà không có dự án thì trang chủ là màn hình Tổ chức (design §4.7 "Sau khi đăng nhập").
 * Hiện tại chỗ thay vì chuyển sang #/orgs: yêu cầu được duyệt thì vòng đồng bộ kế tiếp tự đưa về trang
 * chủ của tổ chức mới.
 */
function NoProject() {
  const user = useLiveQuery(() => getAccountValue<MeResponse['user'] | null>('user', null), []);
  if (user === undefined) return null;
  if (user === null) return <p data-testid="no-project">Đang tải danh sách dự án…</p>;
  return <OrgsPage home />;
}

const NO_LIMITS: ReadonlyMap<string, number> = new Map();

function ProjectHome({ db }: { db: ProjectDb }) {
  const project = useCurrentProject();
  // Sửa form chỉ cho giám sát viên và Owner (ui.md màn hình 2); server cũng chặn (403 forbidden)
  const canManage = project ? canManageProject(project.role) : false;
  const forms = useLiveQuery(async () => db.forms.toArray(), [db]) ?? [];
  const loadedRecords = useLiveQuery(async () => db.records.orderBy('updatedAt').reverse().toArray(), [db]);
  const records = loadedRecords ?? [];
  // Ảnh theo phiếu để tính nhãn "Đang tải ảnh (n)" / "Lỗi ảnh" (design §5.6)
  const attachments = useLiveQuery(async () => db.attachments.toArray(), [db]) ?? [];
  const photosByRecord = new Map<string, LocalAttachment[]>();
  for (const a of attachments) photosByRecord.set(a.recordId, [...(photosByRecord.get(a.recordId) ?? []), a]);
  // Bộ lọc trạng thái và số "Cần xử lý" đầu trang (design §4.8), tính theo nhãn hiển thị của từng phiếu.
  const [filter, setFilter] = useState<RecordFilter>('all');
  // Phiếu đã xoá ẩn khỏi danh sách (§4.8), trừ khi đang xung đột (vd. xoá ở máy này, sửa ở máy kia):
  // người dùng phải thấy để xử lý, không thì phiếu kẹt ở conflict mãi.
  const rows = records
    .filter((r) => !r.deleted || r.syncState === 'conflict')
    .map((r) => {
      const photos = photosByRecord.get(r.id) ?? [];
      return { r, photos, state: displayState(r, photos) };
    });
  const attentionCount = rows.filter((x) => needsAttention(x.state.kind)).length;
  // Ô tìm tên và lọc theo biểu mẫu chỉ hiện từ 3 biểu mẫu (ui.md màn hình 2); ít hơn thì không lọc theo hai thứ này
  const [query, setQuery] = useState('');
  const [formFilter, setFormFilter] = useState('');
  const manyForms = latestForms(forms).length > HOME_FORM_LIMIT;
  const byForm = manyForms ? formFilter : '';
  const byQuery = manyForms ? query : '';
  // Giám sát viên và Owner thấy tên người tạo và lọc theo người tạo (§4.8); điều tra viên chỉ có phiếu của mình
  const user = useLiveQuery(() => getAccountValue<MeResponse['user'] | null>('user', null), []);
  const me = canManage && user ? { id: user.id, name: user.name } : null;
  const creators = me ? recordCreators(rows.map((x) => x.r), me) : [];
  // Danh sách thành viên lần gần nhất màn Thành viên tải được, để ghi "(đã rời dự án)" (§6.2); chưa có thì null
  const memberIds = useLiveQuery(() => getMemberIds(db), [db]) ?? null;
  const [creatorFilter, setCreatorFilter] = useState('');
  // Người đang chọn không còn phiếu nào (đổi dự án, phiếu bị xoá) thì coi như "Tất cả", không để danh sách rỗng khó hiểu
  const byCreator = creators.length > 1 && creators.some((c) => c.id === creatorFilter) ? creatorFilter : '';
  const shown = rows.filter(
    (x) =>
      matchesFilter(x.state.kind, filter) &&
      (byForm === '' || x.r.formId === byForm) &&
      (byCreator === '' || (me !== null && creatorOfRecord(x.r, me).id === byCreator)) &&
      matchesQuery(recordTitle(x.r, forms), byQuery),
  );
  // Nhóm theo form sau khi lọc: số trong ngoặc là số phiếu khớp bộ lọc, form không còn phiếu khớp thì ẩn
  const groups = groupRecordsByForm(shown, forms);
  // Mỗi nhóm chỉ vẽ một trang, bấm "Xem thêm phiếu" thì thêm (tech-debt N33): vẽ hết 2.000 dòng một lần
  // làm máy yếu chờ quá 1 s mỗi lần về trang chủ (design §11.2). Số trang đang mở gắn với dự án và bộ lọc
  // đang chọn: đổi một trong hai thì bỏ số trang đã mở ngay lúc render (không đợi effect), nên quay lại
  // bộ lọc cũ cũng về trang đầu.
  const listKey = `${db.name}|${filter}|${byForm}|${byCreator}|${byQuery}`;
  const [opened, setOpened] = useState<{ key: string; limits: ReadonlyMap<string, number> }>({
    key: listKey,
    limits: NO_LIMITS,
  });
  if (opened.key !== listKey) setOpened({ key: listKey, limits: NO_LIMITS });
  const limits = opened.key === listKey ? opened.limits : NO_LIMITS;
  const paged = pageGroups(groups, limits);
  const showMore = (key: string) =>
    setOpened({ key: listKey, limits: new Map(limits).set(key, (limits.get(key) ?? RECORD_PAGE_SIZE) + RECORD_PAGE_SIZE) });
  // Giờ sửa chỉ tính lại khi danh sách phiếu đổi, không phải mỗi lần ảnh hay outbox đổi (design §11.2)
  const editedAt = useMemo(() => editedAtFormatter(new Date()), [records]);
  // Tính lại mỗi khi outbox đổi; giờ thiết bị chỉ để hiển thị cảnh báo (design §5.2)
  const warnings = useLiveQuery(async () => staleWarnings(await db.outbox.toArray(), Date.now()), [db]);
  // Vòng đồng bộ gần nhất lỗi (/me, forms, pull trả 5xx; lỗi lạ), design §8
  const syncFailure = useLiveQuery(() => getAccountValue<SyncFailure | null>('syncFailure', null), []);
  const serverFailing = warnings?.serverFailing || syncFailure === 'server';
  const allForms = latestForms(forms);
  // Từ 3 biểu mẫu: chỉ 2 thẻ gần dùng nhất + "Xem tất cả" (ui.md màn hình 2); màu thẻ theo vị trí trong danh sách đầy đủ
  const shownForms = homeForms(allForms, records);
  // Phiếu mới gõ dở chưa Lưu lần nào (design §4.8, tự lưu ở §4.1): app bị tắt rồi mở lại vẫn tìm được đường về
  // Chỉ tính khi đã đọc xong cả phiếu lẫn bộ đệm: phiếu chưa đọc xong thì bộ đệm của phiếu đã có sẽ lóe lên dải
  const typingBuffers = useLiveQuery(() => listTypingBuffers(db), [db]);
  const unsaved =
    loadedRecords && typingBuffers ? unsavedNewRecords(typingBuffers, new Set(loadedRecords.map((r) => r.id)), forms) : [];

  return (
    <>
      {warnings?.staleRecords ? (
        <p className="warning" role="status">
          ⚠ Có {warnings.staleRecords} phiếu chưa đồng bộ hơn 1 ngày
        </p>
      ) : null}
      {serverFailing && (
        <p className="warning" role="status" data-testid="sync-failure">
          ⚠ {SYNC_FAILURE_MESSAGE.server}
        </p>
      )}
      {syncFailure === 'local' && !serverFailing && (
        <p className="warning" role="status" data-testid="sync-failure">
          ⚠ {SYNC_FAILURE_MESSAGE.local}
        </p>
      )}
      {unsaved.length > 0 && (
        <section className="unsaved" aria-labelledby="unsaved-title" data-testid="typing-unsaved">
          <h2 id="unsaved-title">Phiếu đang nhập dở, chưa lưu</h2>
          <ul>
            {unsaved.map((u) => (
              <li key={u.id}>
                {/* Mở phiếu thì màn hình 4 hỏi Khôi phục / Bỏ; không có Bỏ ở đây để tránh mất nhầm */}
                <a href={`#/fill/${u.formId}/${u.id}`}>
                  <span className="t">{u.title}</span>
                  <span className="m">
                    {u.formTitle}
                    <span aria-hidden="true"> · </span>
                    {editedAt(u.savedAt)}
                  </span>
                  <Icon name="right" className="go" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      <section>
        <div className="sec">
          <h2>Biểu mẫu</h2>
        </div>
        {allForms.length === 0 && <p>Chưa có biểu mẫu. Kết nối mạng một lần để tải về.</p>}
        {/* Thẻ màu xoay vòng theo thứ tự form, nút trong thẻ đậm cùng tông; trang điền phiếu dùng cùng màu */}
        <ul className="forms">
          {shownForms.map(({ form: f, index: i }) => (
            <li key={f.key} className={`fcard tone-${formTone(i)}`}>
              <div className="t" id={`form-title-${i}`}>
                <span className="ft">
                  <Icon name="form" />
                </span>
                {f.title}
              </div>
              <button className="primary" onClick={() => navigate('fill', f.id, crypto.randomUUID())}>
                <Icon name="plus" />
                Tạo phiếu mới
              </button>
              {canManage && (
                <div className="more">
                  <a className="button-link" href={`#/builder/${encodeURIComponent(f.id)}`}>
                    Sửa form
                  </a>
                  {project && <ExportButtons projectId={project.id} formId={f.id} describedBy={`form-title-${i}`} />}
                </div>
              )}
            </li>
          ))}
        </ul>
        {allForms.length > HOME_FORM_LIMIT && (
          <a className="add-row" href="#/forms" data-testid="all-forms-link">
            Xem tất cả ({allForms.length}) →
          </a>
        )}
        {canManage && (
          <a className="add-row" href="#/builder">
            + Biểu mẫu mới
          </a>
        )}
      </section>
      <section>
        <div className="sec">
          <h2>Phiếu đã nhập</h2>
          {attentionCount > 0 && (
            <button type="button" className="attn" data-testid="needs-attention" onClick={() => setFilter('attention')}>
              <Icon name="alert" />
              Cần xử lý ({attentionCount})
            </button>
          )}
        </div>
        {/* Chưa có phiếu nào thì bộ lọc không lọc được gì, ẩn đi (TV1-12 b2, design §4.8).
            Chọn đúng một trạng thái: nhóm radio (không dùng nút, để không trùng tên với nút "Đồng bộ") */}
        {rows.length > 0 && (
          <div className="record-filters" role="radiogroup" aria-label="Lọc theo trạng thái">
            {RECORD_FILTERS.map((f) => (
              <label key={f.id}>
                <input
                  type="radio"
                  name="record-filter"
                  checked={filter === f.id}
                  onChange={() => setFilter(f.id)}
                />
                <Icon name="check" />
                {f.label}
              </label>
            ))}
          </div>
        )}
        {rows.length > 0 && manyForms && (
          <div className="record-search">
            <input
              type="search"
              aria-label="Tìm tên phiếu"
              placeholder="Tìm tên…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <select aria-label="Biểu mẫu" value={formFilter} onChange={(e) => setFormFilter(e.target.value)}>
              <option value="">Biểu mẫu: Tất cả</option>
              {latestForms(forms).map((f) => (
                <option key={f.id} value={f.id}>
                  {f.title}
                </option>
              ))}
            </select>
          </div>
        )}
        {creators.length > 1 && (
          <div className="record-search">
            <select aria-label="Người tạo" value={byCreator} onChange={(e) => setCreatorFilter(e.target.value)}>
              <option value="">Người tạo: Tất cả</option>
              {creators.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>
        )}
        {rows.length === 0 && (
          <p className="empty" data-testid="records-empty">
            <Icon name="form" />
            Chưa có phiếu nào.
          </p>
        )}
        {rows.length > 0 && groups.length === 0 && (
          <p className="empty" data-testid="no-records">
            <Icon name="inbox" />
            {byForm !== '' || byCreator !== '' || byQuery.trim() !== '' ? 'Không có phiếu nào khớp.' : 'Không có phiếu nào ở trạng thái này.'}
          </p>
        )}
        {groups.length > 0 && (
          <div data-testid="records">
            {/* Mỗi form một nhóm, cùng màu với thẻ form; tiêu đề là heading để trình đọc màn hình nhảy giữa các nhóm */}
            {paged.map((g, gi) => (
              <section
                key={g.formId ?? ''}
                className={g.formIndex < 0 ? 'rgroup' : `rgroup tone-${formTone(g.formIndex)}`}
                aria-labelledby={`record-group-${gi}`}
                data-testid="record-group"
              >
                <h3 id={`record-group-${gi}`}>
                  {g.title} ({g.rows.length})
                </h3>
                <ul className="records">
                  {g.visible.map(({ r, photos, state }) => (
                    <li key={r.id} className={`st-${state.kind}`}>
                      {/* Link tên phủ cả phần trên của dòng (mũi tên › báo bấm được); link xung đột nằm trên lớp đó */}
                      <div className="rec-top">
                        <Icon name={statusIcon(state.kind)} className="st-icon" />
                        <a className="name" href={`#/fill/${r.formId}/${r.id}`} data-testid="record-title">
                          {recordTitle(r, forms)}
                        </a>
                        <Icon name="right" className="go" />
                        <div className="meta">
                          {r.syncState === 'conflict' ? (
                            <a className="st st-link" href={`#/conflict/${r.id}`}>
                              {state.label}
                              <Icon name="right" />
                            </a>
                          ) : (
                            <span className="st" data-testid="sync-state">
                              {state.label}
                            </span>
                          )}
                          {/* Dấu ngăn chỉ để nhìn, trình đọc màn hình không đọc (design §11.3) */}
                          <span className="sep" aria-hidden="true">
                            ·
                          </span>
                          <time dateTime={r.updatedAt} data-testid="edited-at">
                            {editedAt(r.updatedAt)}
                          </time>
                          {me && (
                            <span className="creator" data-testid="record-creator">
                              Người tạo: {creatorLabel(creatorOfRecord(r, me), memberIds)}
                            </span>
                          )}
                        </div>
                      </div>
                      {r.syncState === 'error' && <RecordErrorBox db={db} recordId={r.id} lastError={r.lastError} />}
                      {state.failedPhotoIds.map((photoId) => (
                        <div className="record-error" key={photoId} data-testid="photo-error">
                          <span>Lỗi ảnh: {photos.find((p) => p.id === photoId)?.lastError ?? 'không gửi được ảnh'}</span>
                          <div className="acts">
                            <button className="primary" onClick={() => void retryPhoto(db, photoId)}>
                              Thử lại
                            </button>
                            {/* Phiếu đang xung đột thì chỉ đọc (ADR 0001 quy tắc 7): bỏ ảnh là sửa phiếu */}
                            {r.syncState !== 'conflict' && (
                              <button onClick={() => void dropPhoto(db, r.id, photoId)}>Bỏ ảnh này</button>
                            )}
                          </div>
                        </div>
                      ))}
                    </li>
                  ))}
                </ul>
                {g.hidden > 0 && (
                  // Mỗi nhóm có một nút cùng chữ: trình đọc màn hình đọc kèm tiêu đề nhóm (như nút Xuất ở thẻ form)
                  <button
                    type="button"
                    className="records-more"
                    aria-describedby={`record-group-${gi}`}
                    data-testid="records-more"
                    onClick={() => showMore(groupKey(g))}
                  >
                    Xem thêm phiếu
                  </button>
                )}
              </section>
            ))}
          </div>
        )}
      </section>
    </>
  );
}

async function retryPhoto(db: ProjectDb, photoId: string) {
  await retryAttachment(db, photoId);
  void requestSync();
}

async function dropPhoto(db: ProjectDb, recordId: string, photoId: string) {
  await dropAttachment(db, recordId, photoId);
  void requestSync();
}
