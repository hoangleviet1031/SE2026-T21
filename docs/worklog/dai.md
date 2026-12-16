# Worklog – Đại (TV3)

Quy ước ở [README.md](README.md).

## Việc mở

| Việc | Chặn bởi | Ghi chú |
|---|---|---|
| Thử nốt trên Android thật: P9, P11–P13, GPS lúc offline (P4) | – | không chặn TV3-11; thử được thì điền test-report §7 |

## Nhật ký

| Ngày | Ticket | Loại | Việc đã làm | Ref | Trạng thái |
|---|---|---|---|---|---|
| 2026-12-16 | TV3-11 | docs | `test-report.md` 0.4.13: §1 và đoạn mở đầu khớp với kết quả Android thật ở §7; đóng TV3-11 trong plan | nhánh `docs/tv3-11-dong-ticket` | chờ review |
| 2026-11-20 | N28 | fix | Bộ xử lý lỗi cuối ở server (`errorHandler.ts`): lỗi lạ → `500 internal_error` JSON + dòng log lỗi; thân quá 2 MB → `413 payload_too_large`; lỗi body-parser 4xx khác → `400 invalid_body`; 3 ca integration (đỏ với `app.ts` cũ) + unit; design 0.5.90, deploy.md, tech-debt, test-report 0.4.1 | PR #155 | xong |
| 2026-11-20 | TV3-11 | docs | PR #135 đã merge (test-report 0.4); ghi số PR trong plan | PR #135 | xong |
| 2026-11-20 | TV3-11 | docs | Merge `main` vào nhánh (gộp §7 của Dương); `test-report.md` 0.4 viết lại: §6 thêm QS4 1,1 s ở CPU ×4 và lưu phiếu 33 ms (PR #151), 6/10 chỉ tiêu đạt, N33 máy yếu; QS1–QS5 đạt; §2.3 thử đột biến (PR #153); §8.1 theo tech-debt (N9, N28–N30, N33…) | nhánh `docs/tv3-11-perf` | chờ review |
| 2026-11-12 | TV3-11 | docs | `test-report.md` bản 0.4: §6 điền từ `perf.md` (pull 5.000 phiếu 2,3 s, danh sách 2.000 phiếu 211 ms, đổi dự án 246 ms, đều đạt); 5 chỉ tiêu không ticket nào nhận ghi "Chưa đo", gồm QS4; §1, §8.2, §9 theo đó; plan: TV3-16 ✅ PR #128 | nhánh `docs/tv3-11-perf` | chờ review |
| 2026-11-05 | TV3-16 | docs | `docs/user-guide.md`: điều tra viên, giám sát viên/Owner, quản trị; 17 ảnh từ bản build `main` 152303c, chữ UI đã kiểm với code; README trỏ tới | nhánh `docs/tv3-16-user-guide` | chờ review |
| 2026-11-05 | — | docs | Plan: TV3-14 ✅ PR #83, TV3-15 ✅ PR #104 (trước còn ghi "chờ PR" và tên nhánh) | nhánh `docs/plan-trang-thai-tv3` | chờ review |
| 2026-10-29 | TV3-15 | quyết định | Ngăn kéo menu giữ con trỏ khi mở, như hộp thoại (ui.md chờ TV3-15 quyết); ghi design §14, ui 0.2.32 | design §14 | xong |
| 2026-10-29 | TV3-15 | docs | Rà khả năng tiếp cận 9 màn PWA + A0–A3 ở 360/1280px bằng script Playwright: bảng đạt/chưa đạt ở design §11.3 (0.5.53); N8 trả, tách N16–N21 cho TV1-12 | nhánh `docs/tv3-15-a11y-audit` | chờ review |
| 2026-10-24 | TV3-14 | test | E2E `gps-offline.spec.ts` (offline lấy vị trí, server nhận đúng toạ độ) và `form-sync.spec.ts` (điều tra viên thấy form sau Đồng bộ ở máy khác); requirements 0.4, test-report 0.3 | nhánh `test/tv3-14-gps-form-sync` | chờ review |
| 2026-10-24 | TV3-13 | docs | PR #66 đã merge; ghi ✅ trong plan | PR #66 | xong |
| 2026-10-22 | TV3-13 | feat | `scripts/backup-daily.mjs`: sao lưu CSDL (`VACUUM INTO`) rồi ảnh đã ghép, kiểm đủ ảnh đúng SHA-256, thư mục tạm rồi đổi tên, giữ 7 bản; `backup-db.mjs` xuất `backupDb()`; test `backup.test.ts` (server đang chạy, WAL); `deploy.md` chuyển `UPLOAD_DIR`, systemd timer, kéo bản về hằng tuần, khôi phục kèm nâng `seq`; design 0.5.44 §12; nợ N9 | nhánh `feat/tv3-13-daily-backup` | chờ review |
| 2026-10-22 | TV3-11 | docs | `docs/test-report.md` bản 0.2: phương pháp, ma trận 64 ca kèm file chứng minh, truy vết 12 story, số liệu CI (198 lần chạy, 0 đỏ), lỗi đã biết; chạy lại trên `5db0c36` (682 unit/integration, 118 E2E). §6 hiệu năng và §7 điện thoại thật còn chờ | PR #65 | xong |
| 2026-10-22 | — | fix | Trả nợ N7: seed bỏ token demo cố định và xoá phiên token cũ trong DB dev; E2E lấy token bằng đăng nhập (`global-setup.ts`), `TOKENS` giữ nguyên cách dùng nên 19 spec không đổi | PR #60 | xong |
| 2026-10-22 | TV3-09 | docs | PR #48 đã merge; ghi ✅ trong plan | PR #48 | xong |
| 2026-10-18 | TV3-09 | feat | Xuất CSV/JSON `P/export/:formId` (RFC 4180, BOM, chống CSV injection, gộp nhiều bản form, gps 3 cột, URL ảnh, cột `updatedByName`); nút Xuất CSV/JSON ở trang chủ; test csv, exportTable, export (A3), E2E tải file | nhánh `feat/tv3-09-export` | chờ review |
| 2026-10-18 | TV3-08 | docs | PR #47 đã merge; ghi ✅ trong plan | PR #47 | xong |
| 2026-10-18 | TV3-08 | feat | Hộp thoại xoá vs sửa trong màn hình xung đột (đúng câu chữ §4.5, không chọn sẵn, Áp dụng khoá tới khi trả lời), `deleted` theo lựa chọn; E2E C4, C5 (4 ca) | nhánh `feat/tv3-08-delete-conflict` | chờ review |
| 2026-10-18 | TV3-07 | docs | PR #41 đã merge; ghi ✅ trong plan | PR #41 | xong |
| 2026-10-17 | TV3-07 | feat | Màn hình xung đột thẻ mỗi trường (nhãn theo form, "Gộp cả hai", "Đã gộp tự động"), xoá vs sửa khoá Áp dụng; phiếu conflict chỉ đọc + banner (C7); bộ lọc trạng thái §4.8 + "Cần xử lý (n)" | nhánh `feat/tv3-07-conflict-ui` | chờ review |
| 2026-10-17 | TV3-10 | docs | PR #40 đã merge; ghi ✅ trong plan | PR #40 | xong |
| 2026-10-17 | TV3-10 | test | API kiểm thử `match`, `chunkIndex`, `stats` (P8); E2E R4 (cắt trước/sau khi ghi chunk 2, chunk 0 không gửi lại), O3 2 ảnh + "Đang tải ảnh (2)"; thử phá logic gửi tiếp thì R4 đỏ | nhánh `feat/tv3-10-e2e-o3-r4` | chờ review |
| 2026-10-17 | TV3-06 | docs | PR #37 đã merge; ghi ✅ trong plan | PR #37 | xong |
| 2026-10-16 | TV3-06 | feat | Hàng đợi upload ảnh: status → chunk thiếu → complete (SHA-256), backoff, `failed`; `displayState` ("Đang tải ảnh (n)", "Lỗi ảnh"); nút Thử lại/Bỏ ảnh này; ảnh đã bỏ không tính chưa gửi; E2E O3 + ảnh lỗi | nhánh `feat/tv3-06-upload-queue` | chờ review |
| 2026-10-16 | TV3-12 | docs | PR #36 đã merge (cùng TV2-14); ghi ✅ trong plan | PR #36 | xong |
| 2026-10-16 | TV3-12 | feat | CLI theo tên + mật khẩu (`user:add --username`, `reset-password`, `revoke-sessions`, `disable` thu hồi phiên, bỏ `rotate-token`); `seed:demo` mật khẩu demo + Owner `chu`; fixture và helper E2E đăng nhập qua `/api/auth/login` | nhánh `feat/tv2-14-accounts` | chờ review |
| 2026-10-16 | — | chore | Merge `main` (PR #34, #35) vào `feat/tv2-14-accounts`, gộp xung đột design.md (TV2-14 → 0.5.15) và worklog Hoàng | d413516 | xong |
| 2026-10-15 | TV3-03 | feat | Nén ảnh khi chọn/chụp: xoay theo EXIF, cạnh dài ≤ 1600, JPEG ≤ 600 KB, bỏ EXIF/GPS; thumbnail + nút bỏ ảnh; báo bộ nhớ đầy, ảnh không đọc được; E2E `photo.spec.ts` | nhánh `feat/tv3-03-compress-photo` | chờ review |
| 2026-10-15 | TV3-05 | docs | PR #30 đã merge; ghi ✅ trong plan | PR #30 | xong |
| 2026-10-15 | TV3-05 | feat | Upload ảnh theo chunk: migration 3 bảng `attachments`, 4 route `P/attachments/*`, kiểm SHA-256/magic bytes/giới hạn, dọn chunk 7 ngày; 23 ca test | nhánh `feat/tv3-05-attachments` | chờ review |
| 2026-10-15 | TV3-04 | docs | PR #29 đã merge; ghi ✅ trong plan | PR #29 | xong |
| 2026-10-15 | TV3-04 | test | `isolation.test.ts`: T1–T4; T5 tự liệt kê mọi route `P/...`, đòi đúng `403 not_member`/`401`; thử bỏ `requireMember` thì T5 đỏ | nhánh `feat/tv3-04-isolation-tests` | chờ review |
| 2026-10-15 | TV3-02 | docs | PR #8 đã merge (cùng TV2-01→03); ghi ✅ cho TV3-01 (PR #2), TV3-02 (PR #8) trong plan | PR #8 | xong |
| 2026-10-11 | TV3-02 | feat | CLI `user:add`, `user:rotate-token`, `user:disable`, `seed:demo` (chặn khi production), 14 ca test | nhánh `feat/tv3-02-cli-fixtures` | chờ review |
| 2026-10-09 | TV3-01 | feat | Route tiêm lỗi chỉ bật khi `ENABLE_TEST_ROUTES=1`; thêm Vitest cho client; cập nhật design §9, §10 | PR #2 | xong |
| 2026-10-08 | — | docs | Ghi tên thành viên thay cho TV1/TV2/TV3 trong plan | 94fd618, PR #1 | xong |
