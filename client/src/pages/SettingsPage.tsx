import { useCallback, useEffect, useId, useRef, useState, type FormEvent } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import type { MeResponse } from '@field-survey/shared';
import { accountUsername } from '../accountDisplay';
import { apiFailureText } from '../apiErrors';
import {
  CHANGE_PASSWORD_DONE_MSG,
  CHANGE_PASSWORD_OFFLINE_MSG,
  changePasswordError,
  changePasswordErrorText,
  type ChangePasswordInput,
} from '../changePasswordForm';
import { BusyNote } from '../components/BusyNote';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { Icon } from '../components/Icon';
import { UsernameActions } from '../components/UsernameActions';
import { getAccountValue } from '../db/accountDb';
import { cleanupPhotoStatsOnDevice, deleteCleanupPhotosOnDevice } from '../db/attachments';
import { getCurrentProjectId, openProjectDb, projectDbExists, useCurrentProject } from '../db/current';
import { deviceStatus } from '../deviceStatus';
import { formatBytes, storageNearlyFull, usagePercent } from '../formatBytes';
import { logout, projectsBlockingLogout, wipeDeviceData, withSyncLock } from '../logout';
import {
  CLEANUP_BUTTON,
  CLEANUP_CONFIRM_LABEL,
  CLEANUP_EMPTY_MSG,
  CLEANUP_FAILED_MSG,
  cleanupConfirmText,
  cleanupDoneText,
  type CleanupTotals,
} from '../photoCleanup';
import { apiFailure, changePassword } from '../sync/api';
import { requestSync } from '../sync/engine';
import { useOnline } from '../useOnline';
import { readThemeChoice, saveThemeChoice, type ThemeChoice } from '../theme';
import {
  WIPE_BUTTON,
  WIPE_CONFIRM_LABEL,
  WIPE_CONFIRM_MSG,
  WIPE_DONE_MSG,
  WIPE_FAILED_MSG,
  blockedMessage,
} from '../wipeData';

// Xem docs/ui.md màn hình 8 và design §4.2, §4.7. Chỉ đọc IndexedDB (nút dọn ảnh thì xoá ảnh server đã có), dùng
// được khi offline; riêng Đổi mật khẩu gọi API thẳng (cần mạng, CLAUDE.md bất biến 7).

// Đang chạy như app đã cài: Android/máy tính báo qua display-mode, Safari iOS qua navigator.standalone
// (thuộc tính riêng của Safari, không có trong kiểu DOM chuẩn nên đọc bằng Reflect)
function isInstalled(): boolean {
  return window.matchMedia('(display-mode: standalone)').matches || Reflect.get(navigator, 'standalone') === true;
}

export function SettingsPage() {
  const user = useLiveQuery(() => getAccountValue<MeResponse['user'] | null>('user', null), []);
  // Đã thuộc tổ chức thì câu hướng dẫn đổi theo: tên đăng nhập chỉ còn cần khi được thêm vào tổ chức khác
  const project = useCurrentProject();
  // Tính lại mỗi khi outbox/phiếu của dự án nào đó đổi, nên nút tự bật khi đồng bộ xong
  const blocked = useLiveQuery(projectsBlockingLogout, []);
  const [storage, setStorage] = useState<{ usage: number; quota: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [confirmingLogout, setConfirmingLogout] = useState(false);
  const [confirmingWipe, setConfirmingWipe] = useState(false);
  const [wiped, setWiped] = useState(false);
  const [wipeFailed, setWipeFailed] = useState(false);
  const blockedId = useId();

  // Còn trên trang thì mới ghi state: lần đọc lại sau khi dọn ảnh có thể xong lúc đã rời trang
  const alive = useRef(true);
  const readStorage = useCallback(async () => {
    if (!navigator.storage?.estimate) return;
    const e = await navigator.storage.estimate();
    if (alive.current) setStorage({ usage: e.usage ?? 0, quota: e.quota ?? 0 });
  }, []);

  useEffect(() => {
    alive.current = true;
    void readStorage();
    return () => {
      alive.current = false;
    };
  }, [readStorage]);

  async function onLogout() {
    setConfirmingLogout(false);
    setBusy(true);
    setError(null);
    try {
      // Kiểm lại trong lúc xoá: có thể vừa có phiếu mới ở tab khác
      const stillBlocked = await logout();
      if (stillBlocked.length > 0) setError(blockedMessage(stillBlocked));
    } finally {
      setBusy(false);
    }
  }

  async function onWipe() {
    setConfirmingWipe(false);
    setBusy(true);
    setError(null);
    setWiped(false);
    setWipeFailed(false);
    try {
      // Kiểm lại trong khoá như Đăng xuất: hộp đang mở thì tab khác có thể vừa lưu phiếu
      const stillBlocked = await wipeDeviceData();
      if (stillBlocked.length > 0) {
        setError(blockedMessage(stillBlocked));
      } else {
        setWiped(true);
        // Gọi sau khi đã nhả khoá; offline thì vòng đồng bộ tự chạy khi có mạng lại
        if (navigator.onLine) void requestSync();
      }
    } catch (e) {
      // Không còn gì chưa gửi nên không mất gì; phần đã xoá thì tải lại, bấm lại được (design §8)
      console.warn('không xoá được dữ liệu trên máy', e);
      setWipeFailed(true);
    } finally {
      setBusy(false);
    }
    void readStorage();
  }

  const percent = storage ? usagePercent(storage.usage, storage.quota) : null;
  const isBlocked = blocked === undefined || blocked.length > 0;
  const describedBy = blocked && blocked.length > 0 ? blockedId : undefined;

  return (
    <section className="settings">
      {/* Về #/ chứ không ghi "Về danh sách phiếu": người chưa thuộc tổ chức nào về màn hình Tổ chức */}
      <a href="#/" className="back">
        ← Quay lại
      </a>
      <h2>Cài đặt</h2>

      <div className="card">
        <h3>Tài khoản</h3>
        {user === undefined ? null : user ? (
          <>
            <p className="acct-name">{user.name}</p>
            <p>
              Tên đăng nhập:{' '}
              <code className="ucode" data-testid="settings-username">
                {accountUsername(user)}
              </code>
            </p>
            <UsernameActions username={accountUsername(user)} />
            <p className="hint">
              {project === null
                ? 'Gửi tên này cho giám sát viên của tổ chức để được thêm vào.'
                : 'Giám sát viên hoặc Owner cần tên này nếu muốn thêm bạn vào tổ chức khác.'}
            </p>
          </>
        ) : (
          <p data-testid="settings-username">Chưa có, cần kết nối mạng một lần.</p>
        )}
      </div>

      {user && <ChangePasswordCard />}

      {/* Trình duyệt không có storage.estimate thì chỉ ẩn dòng và thanh, khối vẫn có nút dọn ảnh (ui.md màn hình 8) */}
      <div className="card">
        <h3>Dung lượng</h3>
        {storage && (
          <p data-testid="settings-storage">
            Đã dùng {formatBytes(storage.usage)} / {formatBytes(storage.quota)}
          </p>
        )}
        {/* Chữ ở trên đã nói đủ con số, thanh chỉ để nhìn nên trình đọc màn hình bỏ qua */}
        {percent !== null && (
          <div className="bar" aria-hidden="true" data-testid="storage-bar">
            <i style={{ width: `${percent}%` }} />
          </div>
        )}
        {/* Có sẵn ngay khi mở trang nên không cần role="alert"; chỉ gợi ý việc làm được ngay trên app: nút Đồng
            bộ trên header và nút dọn ảnh ngay dưới */}
        {storage && percent !== null && storageNearlyFull(storage.usage, storage.quota) && (
          <p className="warning" data-testid="storage-warning">
            ⚠ Bộ nhớ gần đầy (đã dùng {Math.floor(percent)}%). Đầy rồi thì không lưu được phiếu và ảnh mới. Bấm
            Đồng bộ để gửi dữ liệu lên máy chủ, rồi bấm {CLEANUP_BUTTON}.
          </p>
        )}
        <PhotoCleanup onCleaned={readStorage} />
      </div>

      {project && <DeviceStatusCard projectName={project.name} />}

      <ThemeCard />

      <div className="card">
        <h3>Cài lên màn hình chính</h3>
        <div className="install" data-testid="settings-install">
          {isInstalled() ? (
            <p className="ok-line">
              <Icon name="synced" />
              Đã cài lên màn hình chính.
            </p>
          ) : (
            <>
              <p>
                <b>Android:</b> mở bằng Chrome, bấm menu ⋮ rồi chọn "Cài đặt ứng dụng" hoặc "Thêm vào màn hình chính".
              </p>
              <p>
                <b>iPhone:</b> mở bằng Safari, bấm nút Chia sẻ rồi chọn "Thêm vào màn hình chính". Trên iPhone phải
                cài thì dữ liệu chưa gửi mới không bị xoá sau 7 ngày không mở.
              </p>
            </>
          )}
        </div>
      </div>

      <div className="card">
        {/* Hai nút cùng điều kiện khoá nên dùng chung một dòng lý do. Nút khoá thì trình đọc màn hình đọc luôn lý
            do khi tới nút, không phải dò xuống dòng dưới (audit C4) */}
        <button
          className="danger-outline wide"
          data-testid="wipe-data-button"
          onClick={() => setConfirmingWipe(true)}
          disabled={busy || isBlocked}
          aria-describedby={describedBy}
        >
          {WIPE_BUTTON}
        </button>
        {/* Vùng status luôn có, chỉ đổi chữ: vùng chèn vào cùng lúc với chữ thì có máy bỏ qua (như Đổi mật khẩu) */}
        <p className="visually-hidden" role="status">
          {wiped ? WIPE_DONE_MSG : ''}
        </p>
        {wiped && (
          <p className="ok-line" data-testid="wipe-data-done">
            <Icon name="synced" />
            {WIPE_DONE_MSG}
          </p>
        )}
        {wipeFailed && (
          <p className="field-error" role="alert" data-testid="wipe-data-error">
            ⚠ {WIPE_FAILED_MSG}
          </p>
        )}
        <button
          className="danger-outline wide"
          data-testid="logout-button"
          onClick={() => setConfirmingLogout(true)}
          disabled={busy || isBlocked}
          aria-describedby={describedBy}
        >
          Đăng xuất
        </button>
        {/* Ngay dưới nút để thấy vì sao nút khoá (ui.md màn hình 8) */}
        {blocked && blocked.length > 0 && (
          <p className="warning" id={blockedId} data-testid="logout-blocked">
            {blockedMessage(blocked)}
          </p>
        )}
        {error && (
          <p className="warning" role="alert">
            ⚠ {error}
          </p>
        )}
      </div>
      {confirmingWipe && (
        <ConfirmDialog
          message={WIPE_CONFIRM_MSG}
          confirmLabel={WIPE_CONFIRM_LABEL}
          onConfirm={() => void onWipe()}
          onCancel={() => setConfirmingWipe(false)}
        />
      )}
      {confirmingLogout && (
        <ConfirmDialog
          message="Đăng xuất khỏi máy này? Đăng nhập lại cần có mạng."
          confirmLabel="Đăng xuất"
          onConfirm={() => void onLogout()}
          onCancel={() => setConfirmingLogout(false)}
        />
      )}
    </section>
  );
}

/**
 * Nút "Dọn ảnh đã tải lên" trong khối Dung lượng (design §4.2, §5.6; ui.md màn hình 8). Chỉ đọc/xoá IndexedDB
 * nên offline vẫn dùng được. Đếm bằng liveQuery: ảnh vừa lên server xong thì nút tự bật.
 */
function PhotoCleanup({ onCleaned }: { onCleaned: () => Promise<void> }) {
  const totals = useLiveQuery(cleanupPhotoStatsOnDevice, []);
  // Con số chốt lúc bấm nút: hộp đang mở mà vòng đồng bộ gửi thêm ảnh thì câu hỏi không tự đổi dưới tay người dùng
  const [asking, setAsking] = useState<CleanupTotals | null>(null);
  const [busy, setBusy] = useState(false);
  const [cleaned, setCleaned] = useState<CleanupTotals | null>(null);
  const [failed, setFailed] = useState(false);
  const emptyId = useId();
  const empty = totals !== undefined && totals.count === 0;

  async function clean() {
    setAsking(null);
    setBusy(true);
    setCleaned(null);
    setFailed(false);
    try {
      // Trong khoá vòng đồng bộ: ảnh chưa gửi mồ côi xét theo op và phiếu, không được đổi giữa chừng (nợ N27)
      const result = await withSyncLock(deleteCleanupPhotosOnDevice);
      // Số thật đã xoá, có thể khác số trong hộp; không xoá được ảnh nào thì không báo "đã dọn"
      if (result.cleaned.count > 0) setCleaned(result.cleaned);
      setFailed(result.failed);
    } catch (e) {
      // Không đọc được danh sách tổ chức: chưa dọn được gì, báo theo design §8
      console.warn('không dọn được ảnh', e);
      setFailed(true);
    } finally {
      setBusy(false);
    }
    // Đọc lại dòng "Đã dùng"; trình duyệt có thể chưa giảm ngay nên dòng kết quả mới là chỗ ghi số đã dọn
    void onCleaned();
  }

  return (
    <>
      <button
        className="wide"
        data-testid="cleanup-photos-button"
        onClick={() => totals && setAsking(totals)}
        disabled={busy || totals === undefined || empty}
        aria-describedby={empty ? emptyId : undefined}
      >
        {CLEANUP_BUTTON}
      </button>
      {empty && (
        <p className="hint" id={emptyId} data-testid="cleanup-photos-empty">
          {CLEANUP_EMPTY_MSG}
        </p>
      )}
      {/* Vùng status luôn có, chỉ đổi chữ: vùng chèn vào cùng lúc với chữ thì có máy bỏ qua (như Đổi mật khẩu) */}
      <p className="visually-hidden" role="status">
        {cleaned ? cleanupDoneText(cleaned) : ''}
      </p>
      {cleaned && (
        <p className="ok-line" data-testid="cleanup-photos-done">
          <Icon name="synced" />
          {cleanupDoneText(cleaned)}
        </p>
      )}
      {failed && (
        <p className="field-error" role="alert" data-testid="cleanup-photos-error">
          ⚠ {CLEANUP_FAILED_MSG}
        </p>
      )}
      {asking && (
        <ConfirmDialog
          message={cleanupConfirmText(asking)}
          confirmLabel={CLEANUP_CONFIRM_LABEL}
          onConfirm={() => void clean()}
          onCancel={() => setAsking(null)}
        />
      )}
    </>
  );
}

/**
 * Khối "Dữ liệu trên máy" (ui.md màn hình 8; Could, cắt được): số biểu mẫu và thay đổi chờ gửi của dự
 * án đang chọn. Chỉ đọc IndexedDB qua liveQuery nên offline vẫn đúng, đồng bộ xong số tự đổi.
 */
const THEME_OPTIONS: { id: ThemeChoice; label: string }[] = [
  { id: 'system', label: 'Theo máy' },
  { id: 'light', label: 'Sáng' },
  { id: 'dark', label: 'Tối' },
];

/**
 * Chọn giao diện (ui.md màn hình 8 "Giao diện"; Could, Dương duyệt 2026-11-19). Đổi ngay khi chọn, không có nút Lưu.
 * Chỉ là tuỳ chọn hiển thị của máy nên lưu ở localStorage, offline vẫn dùng được.
 */
function ThemeCard() {
  const [choice, setChoice] = useState<ThemeChoice>(readThemeChoice);
  const headingId = useId();

  function choose(next: ThemeChoice) {
    saveThemeChoice(next);
    setChoice(next);
  }

  return (
    <div className="card" role="radiogroup" aria-labelledby={headingId} data-testid="settings-theme">
      <h3 id={headingId}>Giao diện</h3>
      {THEME_OPTIONS.map((o) => (
        <label key={o.id} className="opt">
          <input type="radio" name="theme" checked={choice === o.id} onChange={() => choose(o.id)} />
          {o.label}
        </label>
      ))}
    </div>
  );
}

function DeviceStatusCard({ projectName }: { projectName: string }) {
  const status = useLiveQuery(readDeviceStatus, []);
  // Chưa đọc xong, hoặc máy chưa có CSDL của dự án, thì chưa vẽ, để không nháy số 0 trước số thật
  if (!status) return null;
  return (
    <div className="card" data-testid="settings-device">
      <h3>Dữ liệu trên máy</h3>
      <p className="hint">Tổ chức "{projectName}"</p>
      <p data-testid="settings-form-count">Biểu mẫu: {status.formCount}</p>
      <p data-testid="settings-pending-ops">Thay đổi chờ gửi: {status.pendingOps}</p>
    </div>
  );
}

/**
 * Không dùng `useCurrentProjectDb`: lúc Đăng xuất xoá CSDL dự án, dự án vẫn còn trong `projects` nên hook đó mở
 * lại đúng CSDL vừa xoá và Dexie tạo lại nó rỗng. Kiểm CSDL còn trên máy trước khi mở, như `projectsBlockingLogout`.
 */
async function readDeviceStatus() {
  const id = await getCurrentProjectId();
  if (id === null || !(await projectDbExists(id))) return null;
  const db = openProjectDb(id);
  return deviceStatus(await db.forms.toArray(), await db.outbox.count());
}

const EMPTY_PASSWORDS: ChangePasswordInput = { currentPassword: '', newPassword: '', newPassword2: '' };

/**
 * Đổi mật khẩu (design §4.7, ui.md màn hình 8). Ba ô chỉ hiện khi bấm [Đổi mật khẩu…]: trang Cài đặt mở
 * thường xuyên, để sẵn ô mật khẩu thì trình duyệt tự điền và trang rối (Dương chốt 2026-10-26).
 */
function ChangePasswordCard() {
  const online = useOnline();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState(EMPTY_PASSWORDS);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstRef = useRef<HTMLInputElement>(null);
  const formId = useId();
  const offlineId = useId();

  useEffect(() => {
    if (open) firstRef.current?.focus();
  }, [open]);

  // Huỷ, đổi xong đều xoá chữ đã gõ: không để mật khẩu nằm lại trong ô khi mở lại
  function close() {
    setOpen(false);
    setInput(EMPTY_PASSWORDS);
    setError(null);
    toggleRef.current?.focus();
  }

  function edit(key: keyof ChangePasswordInput, value: string) {
    setInput((prev) => ({ ...prev, [key]: value }));
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    const invalid = changePasswordError(input);
    if (invalid) return setError(invalid);
    setBusy(true);
    setError(null);
    try {
      const r = await changePassword({ currentPassword: input.currentPassword, newPassword: input.newPassword });
      if (!r.ok) return setError(changePasswordErrorText(r.error));
      close();
      setDone(true);
    } catch (err) {
      const failure = apiFailure(err);
      if (!failure) throw err;
      setError(apiFailureText(failure, CHANGE_PASSWORD_OFFLINE_MSG));
    } finally {
      setBusy(false);
    }
  }

  const field = (key: keyof ChangePasswordInput, label: string, autoComplete: string) => (
    <label className="field">
      <span>{label}</span>
      <input
        ref={key === 'currentPassword' ? firstRef : undefined}
        type="password"
        autoComplete={autoComplete}
        value={input[key]}
        onChange={(e) => edit(key, e.target.value)}
      />
    </label>
  );

  return (
    <div className="card">
      <h3>Đổi mật khẩu</h3>
      <button
        ref={toggleRef}
        className="wide"
        aria-expanded={open}
        aria-controls={open ? formId : undefined}
        onClick={() => {
          // Không khoá nút bằng disabled: đổi xong con trỏ quay về nút này ngay, lúc đó busy chưa kịp tắt
          if (busy) return;
          if (open) return close();
          setDone(false);
          setOpen(true);
        }}
      >
        Đổi mật khẩu…
      </button>
      {/* Vùng status luôn có, chỉ đổi chữ: vùng chèn vào cùng lúc với chữ thì có máy bỏ qua (như màn hình 9) */}
      <p className="visually-hidden" role="status">
        {done ? CHANGE_PASSWORD_DONE_MSG : ''}
      </p>
      {done && (
        <p className="ok-line" data-testid="change-password-done">
          <Icon name="synced" />
          {CHANGE_PASSWORD_DONE_MSG}
        </p>
      )}
      {open && (
        <form id={formId} className="form" noValidate onSubmit={(e) => void submit(e)}>
          {field('currentPassword', 'Mật khẩu hiện tại', 'current-password')}
          {field('newPassword', 'Mật khẩu mới', 'new-password')}
          {field('newPassword2', 'Nhập lại mật khẩu mới', 'new-password')}
          <div className="actions">
            <button
              type="submit"
              className="primary"
              disabled={busy || !online}
              aria-busy={busy}
              aria-describedby={online ? undefined : offlineId}
            >
              Đổi mật khẩu
            </button>
            <button type="button" className="soft" onClick={close} disabled={busy}>
              Huỷ
            </button>
          </div>
          <BusyNote busy={busy} text="Đang đổi mật khẩu…" />
          {!online && (
            <p className="hint" id={offlineId} data-testid="change-password-offline">
              {CHANGE_PASSWORD_OFFLINE_MSG}
            </p>
          )}
          {error && (
            <p className="field-error" role="alert" data-testid="change-password-error">
              ⚠ {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
