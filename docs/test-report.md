# Báo cáo kiểm thử

- **Phiên bản:** 0.4.14 (2026-12-24)
- **Người viết:** Đại (TV3, Quality owner), ticket [TV3-11](plan/tv3-conflict-media-test.md)
- **Bản được kiểm:** `main` ở commit `f5c9b81` (sau PR #193), CI xanh ngày 2026-12-10 (số E2E lấy từ log lần chạy đó, số unit và integration chạy lại local cùng ngày)
- **Liên quan:** ma trận ca ở [design.md §10.1](design.md#101-ma-trận-e2e-bắt-buộc), ca cách ly ở [ADR 0002](adr/0002-multi-tenancy.md#kiểm-chứng), chỉ tiêu ở [§11.2](design.md#112-chỉ-tiêu), story ở [requirements.md](requirements.md), nợ ở [tech-debt.md](tech-debt.md)

File này trả lời: hệ thống đã được kiểm chứng tới đâu, bằng chứng nằm ở file nào, và còn gì chưa đạt hoặc chưa kiểm. Bản 0.2 chốt phần đã kiểm được bằng test tự động và CI (§1–§5, §8). Bản 0.4 điền hiệu năng (§6) từ [perf.md](perf.md): pull, danh sách, đổi dự án của TV2-11 và mở app offline (QS4), lưu một phiếu (PR #151). Bản 0.4.12 điền §7 theo buổi thử trên một điện thoại Android thật; các kịch bản chưa thử ghi "Chưa thử". Hai điều kiện đóng ticket TV3-11 đã đủ: §7 có kết quả trên điện thoại thật, số liệu đã chạy lại sau đóng băng tính năng (§9).

## 1. Tóm tắt

| Hạng mục | Kết quả |
|---|---|
| Ca bắt buộc trong ma trận (§10.1 + T1–T10) | **64/64 đạt**, A4 bỏ theo ADR 0003 (thay bằng A7) |
| Test tự động | 1.177 unit và integration (shared 146, server 484, client 547), 368 E2E trong 55 file, không ca nào `skip` |
| CI (2026-10-07 → 2026-12-10) | 605 lần chạy: 446 xanh, 157 bị huỷ vì có push mới hơn, **2 đỏ** (trên nhánh PR, §5); trung vị 4,0 phút |
| Kịch bản chất lượng §11.4 | **5/5 đạt**; QS4 mở app offline tới khi nhập được 1,1 s ở CPU ×4 (mục tiêu ≤ 3 s, §6) |
| Chỉ tiêu hiệu năng §11.2 | 9/10 có số đo: 9 đạt (mở app offline 1,1 s; lưu phiếu 33 ms; pull 5.000 phiếu 2,3 s; danh sách 2.000 phiếu 211 ms, cuộn p95 33 ms; đổi dự án 246 ms; ảnh ≤ 600 KB; dung lượng khoảng 142 MB; 50 ảnh 3G 169 s sau N36; 100 phiếu Slow 3G 71 s sau N35, theo chỉ tiêu nới ≤ 90 s), không còn chỉ tiêu nào không đạt; 1 chỉ là thiết kế. Máy yếu (CPU ×4): sau N33 danh sách và đổi dự án 2.000 phiếu đã dưới 1 s; cuộn khi bung đủ 2.000 dòng vượt ngưỡng (§6) |
| Điện thoại thật | Một máy Android (Xiaomi 11T): 8/13 kịch bản đạt (P1–P3, P5–P8, P10), P4 đạt một phần, P9 và P11–P13 chưa thử, không có lỗi mới. Bản cuối không thử trên iPhone vì không có máy; iPhone mới có lần cài và mở offline ở TV1-01 (N13) (§7) |
| User story | 16/16 story có test; mọi tiêu chí có test (§4, requirements 0.50) |

## 2. Phương pháp

### 2.1 Các mức kiểm thử

| Mức | Công cụ | Kiểm cái gì | Vị trí |
|---|---|---|---|
| Unit | Vitest | Hàm thuần: `threeWayMerge`, backoff, validate phiếu/form/tài khoản, CSV escape, dựng bảng xuất, trạng thái hiển thị, luật ảnh, bộ lọc | `shared/src/*.test.ts`, `client/src/**/*.test.ts`, `server/test/csv.test.ts`, `exportTable.test.ts` |
| Integration | Vitest + `fetch` vào server thật cổng ngẫu nhiên, SQLite `:memory:` | Route, phân quyền, cách ly dự án, idempotency, migration, CLI | `server/test/*.test.ts`, fixture `server/test/fixtures.ts` |
| E2E | Playwright, Chromium | Luồng người dùng trên **bản build** (`vite preview`) để service worker chạy như production; API in-memory có dữ liệu demo | `client/e2e/*.spec.ts` |

Phần lớn logic nằm ở unit và integration (chạy khoảng 20 giây); E2E giữ cho các ca chỉ kiểm được khi có trình duyệt thật: offline, service worker, IndexedDB, nhiều tab, nén ảnh bằng canvas, tải file.

### 2.2 Tạo điều kiện lỗi

Mạng chập chờn không chờ được nó tự xảy ra, nên server có API kiểm thử `/api/__test/*` (chỉ bật khi `ENABLE_TEST_ROUTES=1`, design §10.1):

- `POST /api/__test/faults` làm `count` request khớp tiếp theo bị lỗi: `500`, `400`, giữ 15 s (`timeout`), **ghi xong rồi cắt kết nối** (`drop`, cho R3), cắt trước khi vào handler (`drop-before`). `match` chọn đường dẫn (vd. `/attachments`), `chunkIndex` chọn đúng chunk ảnh (R4).
- `GET /api/__test/stats` trả nhật ký request (method, đường dẫn, `Idempotency-Key`, mã trả về, `0` là bị cắt). Test dùng nó để khẳng định **số lần** chứ không chỉ kết quả cuối: mỗi `opId` chỉ một `PUT` (O6), mỗi chunk chỉ ghi một lần (R4), phiếu xoá trước khi gửi không có request nào (O7, T7).
- Mất mạng ở phía trình duyệt bằng `context.setOffline`.

### 2.3 Chống "xanh giả"

Test xanh chỉ có nghĩa khi nó đỏ được lúc code sai:

- **Thử phá code có chủ đích:** R4 được thử bằng cách tạm sửa client gửi lại mọi chunk; test đỏ, khôi phục code thì xanh (TV3-10).
- **Thử đột biến phần lõi** ([mutation.md](mutation.md), PR #153): script `scripts/mutation.mjs` lần lượt cài 25 lỗi nhỏ vào `threeWayMerge`, `valuesEqual`, `detectDeleteConflict`, `nextRetryDelay` và luật upload ảnh, rồi chạy unit test của chỗ đó. Lần đầu test bắt 17/25; 8 đột biến còn sống (vd. `null` coi khác trường không có, trần backoff 50 phút, mọi `409` đều gửi bù chunk) cho thấy chỗ test hở, thêm 8 ca thì bắt 25/25. Không chạy trong CI.
- **Không để dữ liệu chuẩn bị che lỗi:** T5 tạo dữ liệu mẫu thẳng qua lớp `repo` thay vì gọi HTTP trong `beforeAll`, vì nếu chính route đang kiểm bị hỏng thì bước chuẩn bị đã lỗi theo và ca kiểm thật không chạy tới (TV3-04).
- **Khẳng định tiền điều kiện:** R4 kiểm ảnh nén > 256 KB (nhiều hơn một chunk) trước khi kiểm việc gửi tiếp; nếu ảnh nhỏ thì ca này vô nghĩa và test báo lỗi.
- **T5 tự liệt kê route** từ router Express thay vì danh sách viết tay, nên thêm route mới mà quên middleware thì test tự bắt.
- Không `waitForTimeout`; chờ bằng `expect(...).toHaveText(..., { timeout })`. Không sửa test cũ để nó qua (CLAUDE.md "Kiểm thử").

### 2.4 Môi trường

| | CI | Máy dev |
|---|---|---|
| Hệ điều hành | `ubuntu-latest` (GitHub Actions) | Windows 11 |
| Node | 22 | 22.13+ |
| Trình duyệt E2E | Chromium do Playwright cài | Chromium do Playwright cài |
| Dữ liệu | SQLite `:memory:`, `SEED_DEMO=1` | như CI |

E2E chạy tuần tự (`workers: 1`) vì dùng chung một server và cơ chế tiêm lỗi toàn cục.

## 3. Ma trận ca kiểm thử

Mọi ca dưới đây **đạt** trên `main` ở commit `f5c9b81` (CI xanh: `npm test` và `npm run test:e2e`). Các file test được nhắc trong báo cáo đều còn trong repo; bản 0.4.8 và 0.4.10 không dò lại từng ca theo từng dòng, chỉ dựa vào việc cả bộ xanh. Cột "Mức": U = unit, I = integration, E = E2E.

### 3.1 Offline

| # | Ca | Mức | Bằng chứng | Kết quả |
|---|---|---|---|---|
| O1 | Tải app, offline, reload vẫn mở, nhập phiếu, online thì đồng bộ | E | `offline.spec.ts` | Đạt |
| O2 | Mở app lần đầu khi đã mất mạng (đã cài), tạo 10 phiếu, online | E | `offline-install.spec.ts` | Đạt |
| O3 | Phiếu có ảnh offline, online thì ảnh lên đủ, "Đã đồng bộ" chỉ khi ảnh xong | E | `upload.spec.ts` (2 ảnh, SHA-256 khớp, thấy "Đang tải ảnh (2)") | Đạt |
| O4 | Đóng tab khi còn op, mở lại vẫn đồng bộ | E | `offline-install.spec.ts` | Đạt |
| O5 | Thiếu trường bắt buộc → "Nháp", không lên server; sửa đủ thì đồng bộ | E, U | `draft.spec.ts`; `shared/src/recordValidation.test.ts` | Đạt |
| O6 | Hai tab: mỗi op chỉ gửi từ một tab | E | `tabs.spec.ts` | Đạt |
| O7 | Xoá phiếu chưa gửi: Huỷ/Esc giữ phiếu; xác nhận thì không có request nào | E | `delete.spec.ts` | Đạt |
| O8 | Xoá phiếu đã đồng bộ → tombstone, máy khác thấy | E | `delete.spec.ts` | Đạt |

### 3.2 Xung đột

| # | Ca | Mức | Bằng chứng | Kết quả |
|---|---|---|---|---|
| C1 | Hai nơi sửa khác trường → tự gộp | U, E | `shared/src/merge.test.ts`; `conflict.spec.ts` | Đạt |
| C2 | Cùng trường khác giá trị → màn hình xung đột, server có bản gộp | E, U | `conflict.spec.ts`; `client/src/conflictView.test.ts` | Đạt |
| C3 | Cùng trường cùng giá trị → không hỏi | U | `merge.test.ts` | Đạt |
| C4 | Máy xoá, server sửa → hỏi; Áp dụng khoá tới khi trả lời | U, E | `conflictView.test.ts`; `delete-conflict.spec.ts` | Đạt |
| C5 | Máy sửa, server xoá → hỏi khôi phục hay bỏ | U, E | `conflictView.test.ts`; `delete-conflict.spec.ts` | Đạt |
| C6 | Sửa ba lần offline → một op, version +1 | E, U | `conflict.spec.ts`; `client/src/sync/coalesce.test.ts` | Đạt |
| C7 | Phiếu đang xung đột: chỉ đọc, có banner, không tạo op | E | `conflict.spec.ts`; `delete.spec.ts` | Đạt |
| C8 | Server đổi tiếp lúc đang chọn | E | `conflict.spec.ts` (hai ca: khác trường, cùng trường) | Đạt |

### 3.3 Thử lại

| # | Ca | Mức | Bằng chứng | Kết quả |
|---|---|---|---|---|
| R1 | Server trả 500 hai lần → backoff, đúng một bản ghi | E | `offline.spec.ts` | Đạt |
| R2 | Server giữ 15 s → huỷ sau 10 s, thử lại, không trùng | E | `retry.spec.ts` | Đạt |
| R3 | Ghi xong nhưng cắt kết nối → gửi lại cùng key, `Idempotent-Replayed` | I, E | `server/test/idempotency.test.ts`; `retry.spec.ts` | Đạt |
| R4 | Mất mạng giữa lúc tải ảnh → gửi tiếp từ chunk thiếu | E, I | `upload.spec.ts` (cắt trước và sau khi ghi chunk 2); `server/test/attachments.test.ts` | Đạt |
| R5 | `400` → "Lỗi", không thử lại vô hạn | E | `errors.spec.ts` | Đạt |
| R6 | Cùng key khác nội dung → `422 idempotency_key_reused` | I | `server/test/records.test.ts` | Đạt |

### 3.4 Phân quyền

| # | Ca | Mức | Bằng chứng | Kết quả |
|---|---|---|---|---|
| A1 | Không token → `401` | I | `auth.test.ts`, `records.test.ts` | Đạt |
| A2 | Surveyor pull chỉ nhận phiếu mình tạo | I | `records.test.ts` | Đạt |
| A3 | Surveyor lưu form hoặc xuất → `403` | I | `forms.test.ts`, `export.test.ts` | Đạt |
| A4 | ~~Rút giám sát viên cuối cùng~~ | – | Bỏ theo ADR 0003, thay bằng A7 | Bỏ |
| A5 | Supervisor, Owner lưu form `201`; surveyor `403` | I | `forms.test.ts`, `auth.test.ts` | Đạt |
| A6 | Owner ở A, surveyor ở B | I | `members.test.ts` | Đạt |
| A7 | Rút/hạ Owner cuối cùng → `409 last_owner` | I, E | `members.test.ts`; `members.spec.ts` | Đạt |
| A8 | Admin chỉ định Owner; người thường gọi → `403` | I | `admin.test.ts` | Đạt |

### 3.5 Tài khoản, mở tổ chức, danh sách công khai, thành viên (ADR 0003)

| # | Ca | Mức | Bằng chứng | Kết quả |
|---|---|---|---|---|
| U1 | Đăng ký rồi `/me` | I | `accounts.test.ts` | Đạt |
| U2 | Trùng tên khác hoa thường → `409 username_taken` | I | `accounts.test.ts` | Đạt |
| U3 | Sai mật khẩu và sai tên cùng `401 invalid_credentials` | I | `accounts.test.ts` | Đạt |
| U4 | Sai 11 lần trong 15 phút → `429` | I | `accounts.test.ts`, `rateLimit.test.ts` | Đạt |
| U5 | Hai phiên, đăng xuất một máy | I | `accounts.test.ts` | Đạt |
| U6 | DB chỉ chứa hash | I | `accounts.test.ts` | Đạt |
| U7 | Tạo tài khoản trên app, tải lại; offline lần đầu | E | `login.spec.ts` | Đạt |
| MG1 | Migration từ DB có admin là thành viên → báo lỗi, không đổi dữ liệu | I | `db.test.ts` | Đạt |
| MG2 | Migration bình thường lên `user_version = 4` | I | `db.test.ts` | Đạt |
| Q1–Q7 | Gửi, duyệt, từ chối, quyền, giới hạn, trạng thái yêu cầu mở tổ chức; admin không đọc được dữ liệu | I | `projectRequests.test.ts` | Đạt |
| Q8 | Tạo tài khoản → gửi yêu cầu → được duyệt → thấy tổ chức với vai trò Owner | E | `orgs.spec.ts` | Đạt |
| Q9 | Thêm admin vào tổ chức → `409 admin_account` | I | `members.test.ts` | Đạt |
| Q10 | Trang `/admin/` | E | `admin.spec.ts` | Đạt |
| Q11 | Tài khoản admin đăng nhập app khảo sát | E | `account.spec.ts` | Đạt |
| D1 | `GET /directory` chỉ có tổ chức công khai | I | `projectRequests.test.ts` | Đạt |
| D2 | Ai được `PATCH P/settings` | I | `members.test.ts`, `projectRequests.test.ts` | Đạt |
| M1 | Supervisor thêm surveyor; không thêm supervisor | I | `members.test.ts` | Đạt |
| M2 | Owner thêm; tên không có; đã là thành viên | I | `members.test.ts` | Đạt |
| M3 | Người mới được thêm thấy tổ chức, gửi được phiếu | E | `orgs.spec.ts` | Đạt |

### 3.6 Cách ly dự án (ADR 0002)

| # | Ca | Mức | Bằng chứng | Kết quả |
|---|---|---|---|---|
| T1 | Thành viên A gọi API của B → `403 not_member` | I | `isolation.test.ts` | Đạt |
| T2 | `PUT` vào B với id đã có ở A → `404`, A không đổi | I | `isolation.test.ts`, `records.test.ts` | Đạt |
| T3 | Surveyor chỉ nhận phiếu mình; supervisor nhận tất cả | I | `isolation.test.ts`, `records.test.ts` | Đạt |
| T4 | Admin không là thành viên đọc phiếu → `403` | I | `isolation.test.ts`, `admin.test.ts` | Đạt |
| T5 | Mọi route theo dự án với token người ngoài: không route nào `2xx` | I | `isolation.test.ts` (tự liệt kê route) | Đạt |
| T6 | Được thêm vào dự án mới khi đang có dữ liệu dự án khác | E | `projects.spec.ts` | Đạt |
| T7 | Bị rút khi còn phiếu chưa gửi: phiếu còn, banner, Xuất JSON, không gửi request | E | `membership.spec.ts` | Đạt |
| T8 | Bị rút khi không còn gì chưa gửi: CSDL dự án bị xoá | E | `membership.spec.ts` | Đạt |
| T9 | Nâng surveyor → supervisor: cursor về 0, thấy phiếu người khác | E | `membership.spec.ts` | Đạt |
| T10 | Offline, đổi qua lại hai dự án | E | `projects.spec.ts`, `project-switcher.spec.ts` | Đạt |

### 3.7 Ngoài ma trận

E2E còn kiểm các luồng không có mã ca: trình duyệt thiếu API và xin giữ bộ nhớ (`browser-support.spec.ts`), builder và phiên bản form (`builder.spec.ts`, `form-version.spec.ts`, `form-import-export.spec.ts`), trang điền phiếu (`fill.spec.ts`), ảnh và nén (`photo.spec.ts`), tách CSDL theo dự án trên máy (`storage.spec.ts`), cập nhật bản mới của app (`update.spec.ts`), trang Cài đặt và Đăng xuất (`settings.spec.ts`), điều tra viên không xoá được phiếu người khác (`record-owner.spec.ts`), xuất CSV/JSON (`export.spec.ts`), báo lỗi máy chủ ở trang cần online và báo hết phiên khi `401` (`api-errors.spec.ts`), lấy vị trí khi offline rồi đồng bộ (`gps-offline.spec.ts`), điều tra viên thấy form giám sát viên vừa tạo sau khi bấm Đồng bộ ở máy khác (`form-sync.spec.ts`).

## 4. Truy vết user story

Bảng đầy đủ tiêu chí → test → PR ở [requirements.md "Truy vết"](requirements.md#truy-vết). Tóm tắt theo story, đếm lại theo requirements 0.50 (2026-12-24):

| Story | Kết quả mong muốn | Ca chính | Tiêu chí | Còn thiếu |
|---|---|---|---|---|
| US-01 Nhập phiếu offline | K1 | O1, O2, O4 | 14/14 | |
| US-02 Lưu nháp | K1 | O5 | 4/4 | |
| US-03 Ảnh lên đủ | K1 | O3, R4, ảnh ≤ 600 KB, `gps-offline.spec.ts`, `gps-errors.spec.ts` | 8/8 | GPS thật trên điện thoại chỉ kiểm bằng tay (§7, P4); E2E giả vị trí bằng `setGeolocation` |
| US-04 Không trùng khi lỗi | K1 | R1–R6, O6 | 5/5 | |
| US-05 Hai nơi cùng sửa | K2 | C1–C3, C6–C8 | 4/4 | |
| US-06 Xoá an toàn | K1, K2 | O7, O8, C4, C5 | 6/6 | |
| US-07 Tạo, sửa form | K3 | A3, A5, `form-sync.spec.ts` | 12/12 | |
| US-08 Xuất dữ liệu | K3 | A3, export | 6/6 | |
| US-09 Nhiều tổ chức | K4 | T1–T10 | 4/4 | |
| US-10 Tài khoản, mở tổ chức | K4 | U1–U7, Q1, Q2, Q8, `api-errors.spec.ts` (hết phiên) | 6/6 | |
| US-11 Thành viên | K4 | M1–M3, A7, `api-errors.spec.ts` (máy chủ lỗi) | 7/7 | |
| US-12 Admin không xem dữ liệu | K4 | T4, Q3, Q7, Q10, Q11 | 7/7 | |
| US-13 Tự đổi mật khẩu | K4 | U8–U10, `change-password.spec.ts` | 3/3 | |
| US-14 Danh sách phiếu | K2 | `home.spec.ts`, O7, O8, `record-list-paging.spec.ts` | 10/10 | |
| US-15 Lịch sử sửa phiếu | K2 | `record-history.spec.ts` | 4/4 | |
| US-16 Giao diện tối | – (Could, chất lượng §11.3) | `dark-mode.spec.ts` | 3/3 | |

Kịch bản chất lượng (design §11.4): QS1 (R1, R2, R3, O2), QS2 (C1, C2, C4, C5, C8) và QS3 (T1–T5, Q7) đã có test đạt; QS4 (mở offline ≤ 3 s) đạt bằng bộ đo `client/e2e/perf/client.spec.ts` (1,1 s ở CPU ×4, §6), bộ này không chạy trong CI. QS5 (khôi phục bản trước) không có test tự động mà kiểm bằng diễn tập tay trên staging ngày 2026-10-22 (TV1-19, PR #64): quay lại nhánh 2a mất 19 s, quay về `main` 21 s, đạt mục tiêu ≤ 5 phút; nhánh khôi phục CSDL (2b) chưa diễn tập.

## 5. Số liệu CI

Workflow [.github/workflows/ci.yml](../.github/workflows/ci.yml) chạy trên mọi PR và mỗi lần push lên `main`: `npm ci` → `typecheck` → `npm test` → cài Chromium → `test:e2e`; lưu `playwright-report/` khi lỗi. `main` được bảo vệ: chỉ merge qua PR có CI xanh.

Số liệu lấy từ GitHub Actions API (`gh run list --workflow ci.yml`) ngày 2026-12-10; thời gian một lần là hiệu `updatedAt − createdAt` nên gồm cả thời gian chờ chạy. Số liệu chốt, không cập nhật thêm:

| | Số lần |
|---|---|
| Tổng số lần chạy (2026-10-07 → 2026-12-10) | 605 (424 từ PR, 181 từ push lên `main`) |
| Xanh | 446 (267 từ PR, 179 từ push lên `main`) |
| Bị huỷ | 157 (do `concurrency: cancel-in-progress`: push tiếp lên cùng nhánh thì lần cũ bị huỷ, không phải lỗi; 155 từ PR, 2 từ push lên `main`) |
| Đỏ | 2, đều trên nhánh PR: 2026-10-24 `feat/ui-thanh-vien` và 2026-11-07 `feat/nhan-ban-truong`. Log chỉ cho thấy lỗi ở bước E2E; chưa dò nguyên nhân |
| Thời gian một lần xanh | trung vị 4,0 phút, trung bình 4,1 phút, dài nhất 18,3 phút (lần 2026-12-10 sau PR #193: E2E 5,1 phút) |

Thời gian dài dần theo số E2E (118 → 368 ca): trung vị 1,9 phút ở tháng 10 thành 4,0 phút. Chưa tìm nguyên nhân những lần chạy dài nhất (tối đa 18,3 phút).

Chỉ 2 lần đỏ trong 605 lần: mỗi người chạy `typecheck`, `npm test` và E2E liên quan trên máy trước khi push (quy trình "Khi xong một ticket" trong CLAUDE.md, `/self-check`), nên CI đóng vai lưới an toàn cuối thay vì nơi phát hiện lỗi chính. Mặt trái: số liệu CI không cho thấy bao nhiêu lỗi đã được test bắt ở máy dev.

Số test trên `main` ở commit `f5c9b81` (chạy local `npm test` và `playwright test --list` ngày 2026-12-10, CI xanh):

| Workspace | File | Test | Thời gian |
|---|---|---|---|
| `shared` (unit) | 6 | 146 | 0,3 giây (local) |
| `server` (integration, một ít unit) | 31 | 484 | 17,7 giây (local) |
| `client` (unit) | 46 | 547 | 1,3 giây (local) |
| `client/e2e` (E2E) | 55 | 368 | 5,1 phút trên CI (chưa tính build) |

## 6. Hiệu năng

Mục tiêu do nhóm tự đặt theo thiết bị tham chiếu (máy Android tầm trung 3 GB RAM, design §11.1). Mọi số đo lấy từ [perf.md](perf.md), bộ đo `client/e2e/perf/` (`npm run test:perf`, không chạy trong CI): pull, danh sách, đổi dự án của TV2-11 (`pull.spec.ts`, đo 2026-10-25); mở app offline và lưu một phiếu (`client.spec.ts`, PR #151, đo 2026-11-20); đồng bộ qua mạng chậm và dung lượng (`network.spec.ts`, đo 2026-11-24, mỗi lượt 2 lần vì số đo do độ trễ giả lập quyết định, gần như không đổi). Còn lại mỗi lượt chạy 3 lần, ghi **trung vị**. Lượt A: CPU bình thường. Lượt B: giả lập máy yếu (CPU chậm ×4). Cột "Kết quả" so với điều kiện §11.2 ghi: mở app offline so ở lượt B, các chỉ tiêu khác so ở lượt A. Máy đo: laptop i5-13500H, 16 GB, Windows 11, server và trình duyệt cùng máy, không giới hạn mạng.

| Chỉ tiêu | Mục tiêu | Số đo | Nguồn | Kết quả |
|---|---|---|---|---|
| Mở app offline (đã cài) tới khi nhập được (QS4) | ≤ 3 s, CPU throttle 4× | B: **1.128 ms** · A: 310 ms | `client.spec.ts`, [perf.md](perf.md) | Đạt |
| Lưu một phiếu | ≤ 200 ms | A: **33 ms** · B: 91 ms | `client.spec.ts`, [perf.md](perf.md) | Đạt |
| Pull lần đầu 5.000 phiếu (supervisor) | ≤ 30 s | A: **2,3 s** · B: 9,6 s | `pull.spec.ts`, [perf.md](perf.md) | Đạt |
| Danh sách 2.000 phiếu | hiển thị ≤ 1 s, cuộn mượt | Hiển thị A: **211 ms** · B: 880 ms (2026-10-25), 1,4–1,6 s (2026-11-20, trước N33), 447–727 ms (2026-11-22, sau N33: vẽ trang đầu 200 phiếu). Cuộn, p95 khung (ngưỡng ≤ 50 ms): trang đầu A: **17 ms** · B: 33 ms; đủ 2.000 dòng A: **33 ms** · B: 67 ms (2026-11-23) | `pull.spec.ts`, [perf.md](perf.md) | Đạt |
| Đổi dự án đã tải, kể cả offline | ≤ 1 s | Sang dự án 2.000 phiếu, offline: A: **246 ms** · B: 559 ms (2026-10-25), 1,6–1,8 s (2026-11-20, trước N33), 458–463 ms (2026-11-22, sau N33). Dự án ít dữ liệu: < 1 s | `pull.spec.ts`, [perf.md](perf.md); `project-switcher.spec.ts` (khẳng định bằng `timeout: 1000`) | Đạt |
| Kích thước ảnh sau nén | ≤ 600 KB | ≤ 600 KB với ảnh 4 MB | `photo.spec.ts`; unit `fitWithin` | Đạt |
| Đồng bộ 100 phiếu không ảnh | ≤ 90 s, Slow 3G (nới từ 10 s) | A: **71,2 s** sau N35 (2026-12-06; trước đó 207,7 s) · B: 209,3 s (2026-11-24, trước N35, chưa đo lại) | `network.spec.ts`, [perf.md](perf.md) | Đạt ở lượt A (N35 đã trả) |
| Đồng bộ 50 ảnh đã nén | ≤ 3 phút, 3G 1,6 Mbps | A: **168,9 s** (2026-12-06, sau N36; trước đó 197,8 s) · B: 199,2 s (2026-11-24, trước N36, chưa đo lại) | `network.spec.ts`, [perf.md](perf.md) | Đạt ở lượt A (N36 đã trả) |
| Dung lượng mỗi máy | 2.000 phiếu + 500 ảnh (khoảng 250 MB) | 2.000 phiếu đo thật 2,9 MB (IndexedDB 2,4 MB); ảnh 278 KB mỗi ảnh; ngoại suy **khoảng 142 MB** (2026-11-24) | `network.spec.ts`, [perf.md](perf.md) | Đạt |
| Số dự án mỗi người dùng | tối đa 10 | – | Thiết kế, không đo | – |

Đọc số đo thế nào:
- **Có số đo 9/10 chỉ tiêu, cả 9 đạt.** Đồng bộ 100 phiếu qua mạng chậm (mạng giả lập bằng Chrome) trước đây không đạt vì độ trễ, không phải băng thông: app gửi từng phiếu một nên 100 phiếu tốn 100 lần trễ 2 s (208 s). Sau N35 (gửi song song 3 phiếu, đo lại 2026-12-06, lượt A) còn 71,2 s; chỉ tiêu được nới từ 10 s thành 90 s (design 0.5.101), vì đạt 10 s phải gửi theo lô và đổi API. 50 ảnh trước đây tốn khoảng 210 request nối tiếp (198 s); sau N36 còn 169 s, đạt 180 s. Không mất dữ liệu. Lượt B (CPU ×4) chưa đo lại cho cả hai. Đồng bộ qua Internet thật: lần thử O2 trên staging (§7.3), 10 phiếu, mỗi phiếu một ảnh, xong sau 7,5 s.
- **QS4 còn dư nhiều:** 1,1 s so với 3 s, và lượt đo này rơi vào lúc máy đo đang chậm (perf.md ghi chú cuối mục "Mở app offline và lưu phiếu"), nên số thật trên máy này có thể tốt hơn.
- **Máy yếu, nhiều phiếu (N33):** khi chạy lại ngày 2026-11-20 ở CPU ×4, danh sách 2.000 phiếu (1,4–1,6 s) và đổi dự án sang dự án 2.000 phiếu (1,6–1,8 s) vượt 1 s. Từ PR #159 (N33) mỗi nhóm chỉ vẽ 200 phiếu mới nhất kèm nút [Xem thêm phiếu]; đo lại 2026-11-22 cùng máy: 447–727 ms và 458–463 ms, đều dưới 1 s.
- **Cuộn mượt (2026-11-23):** §11.2 nay có ngưỡng đo được, p95 khoảng cách khung ≤ 50 ms (design 0.5.95). Đạt ở lượt A cả trang đầu lẫn khi bung đủ 2.000 dòng. Ở CPU ×4, trang đầu vẫn mượt (p95 33 ms), bung đủ 2.000 dòng (phải bấm [Xem thêm phiếu] 9 lần) thì p95 67 ms, 5–10% khung quá 50 ms. Bộ đo cuộn bằng script trên luồng chính, nên trên điện thoại (cuộn bằng compositor) thường mượt hơn; chưa thử máy thật (§7).
- **Máy đo dao động mạnh:** cùng máy, cùng code, chạy cách nhau một giờ có thể chênh gấp ba (perf.md). Lần đỏ của bộ đo pull sáng 2026-11-20 là do máy chậm lúc đo, không phải code chậm đi. Muốn so hai bản code phải chạy xen kẽ cùng lúc; số ở hai ngày khác nhau chỉ để biết cỡ.
- **Giới hạn:** server và trình duyệt cùng máy, không qua mạng thật. Pull 5.000 phiếu là 2,28 MB JSON chưa nén, qua 3G 1,6 Mbps tốn thêm khoảng 11 s (vẫn trong 30 s). Thiết bị tham chiếu còn chậm hơn lượt B ở IndexedDB và bộ nhớ, nên số trên điện thoại thật có thể tệ hơn (§7).
- Truy vấn pull đi theo index, không quét bảng: kiểm tự động trong `server/test/queryPlan.test.ts`.

## 7. Thử trên điện thoại thật

Đã thử trên một điện thoại Android thật (M1) và máy tính (M3) ngày 2026-12-11, theo các ca S1–S6 của [device-test-plan.md](device-test-plan.md) (bảng ghi chi tiết ở mục 8 của file đó); trước đó có M4 (laptop, Playwright giả lập, §7.3). Thử trên staging `https://se2026-t21.koreacentral.cloudapp.azure.com` sau lần deploy cuối trước đóng băng. E2E chỉ chạy Chromium trên máy tính, nên phần này là bằng chứng duy nhất cho camera, GPS, cài PWA và Safari iOS.

### 7.1 Thiết bị

| Mã | Máy | Hệ điều hành | Trình duyệt | Người thử | Ngày |
|---|---|---|---|---|---|
| M1 | Xiaomi 11T | Android 14 (HyperOS 1.0.17) | Chrome 159 | Dương | 2026-12-11 |
| M2 | Không thử bản cuối: không có iPhone (N13, Dương chốt 2026-12-10). Trước đó Đại cài app và mở lại khi mất mạng được trên iPhone (TV1-01, 2026-10-12) | iOS | Safari | | |
| M3 | Máy tính (vai Owner, tài khoản `thu.gs1211`) | Windows 11 | Chrome | Dương | 2026-12-11 |
| M4 | Laptop, Playwright điều khiển (thay điện thoại khi chưa có máy; GPS và ảnh giả lập) | Windows 11 | Chromium headless (Playwright 1.63) | Dương (phiên A) | 2026-11-20 |

### 7.2 Kịch bản

Đăng nhập bằng tài khoản thật trên staging (không có `seed:demo`). Kết quả ghi: Đạt / Không đạt (kèm mô tả, ảnh chụp màn hình) / Chưa thử / Không áp dụng.

| # | Kịch bản | Kỳ vọng | M1 | M2 |
|---|---|---|---|---|
| P1 | Mở app, cài lên màn hình chính (Android: "Cài đặt ứng dụng"; iOS: Chia sẻ → "Thêm vào màn hình chính") | Có biểu tượng, mở ra không có thanh địa chỉ | Đạt (S1) | Chưa thử |
| P2 | Bật chế độ máy bay, mở app từ biểu tượng | Mở được, thấy danh sách phiếu và form | Đạt (S4) | Chưa thử |
| P3 | Vẫn offline, tạo 3 phiếu (một phiếu thiếu trường bắt buộc) | 2 phiếu "Chờ đồng bộ", 1 phiếu "Nháp" | Đạt (S4) | Chưa thử |
| P4 | Offline, bấm lấy GPS ở trường vị trí | Có toạ độ (GPS không cần mạng); từ chối quyền thì báo rõ, vẫn lưu được phiếu | Đạt một phần (S3): có toạ độ ±32 m khi có mạng; chưa thử lấy GPS lúc offline, chưa ghi câu báo khi từ chối quyền | Chưa thử |
| P5 | Offline, chụp 2 ảnh bằng camera | Ảnh hiện trong phiếu; dung lượng hiển thị ≤ 600 KB mỗi ảnh | Đạt (S5): phiếu offline 2 ảnh, mỗi ảnh 16–47 KB | Chưa thử |
| P6 | Tắt chế độ máy bay | Nhãn qua "Đang tải ảnh (2)" rồi "Đã đồng bộ"; máy tính (M3) thấy phiếu và mở được ảnh | Đạt (S5): M3 thấy phiếu, mở được ảnh | Chưa thử |
| P7 | Tạo phiếu offline, vuốt tắt app, bật mạng, mở lại app | Phiếu tự đồng bộ | Đạt (S5) | Chưa thử |
| P8 | Điện thoại offline sửa trường X; M3 sửa cùng trường X khác giá trị; điện thoại bật mạng | Màn hình xung đột hiện tên người sửa, không chọn sẵn; chọn xong M3 thấy bản gộp | Đạt (S6): M3 thấy xung đột, chọn rồi lưu, lịch sử giữ cả hai bản | Chưa thử |
| P9 | Tài khoản ở hai tổ chức: tải cả hai, offline đổi qua lại | Đổi gần như tức thì, không lẫn form và phiếu | Chưa thử | Chưa thử |
| P10 | Đang tải ảnh thì bật chế độ máy bay, vài giây sau tắt | Ảnh lên đủ, không phải tải lại từ đầu | Đạt (S5, 4 lần): ảnh lên đủ, không trùng; không quan sát được có tải lại từ đầu hay không | Chưa thử |
| P11 | Deploy bản mới khi app đang mở | Hiện thông báo có bản mới; tải lại không mất phiếu chưa gửi | Chưa thử | Chưa thử |
| P12 | M3: Xuất CSV, mở bằng Excel | Tiếng Việt đúng, phiếu form v1 và v2 cùng file, ảnh là đường dẫn mở được | Chưa thử (M3) | – |
| P13 | Đọc chữ và bấm nút ngoài trời nắng, một tay | Đọc được nhãn trạng thái, bấm trúng nút (gợi ý cho N8) | Chưa thử | Chưa thử |

Riêng iOS: ghi thêm phiên bản Safari, có cần "Thêm vào màn hình chính" để giữ dữ liệu không (design §13), và việc chỉ đồng bộ khi app đang mở (không có Background Sync).

### 7.3 Kết quả

**M4, 2026-11-20 03:33 UTC, staging ở `main` f427c6c, qua HTTPS (tiêu chí thành công 2 ở [design.md §1](design.md#1-mục-tiêu-và-phạm-vi) và ca O2 chạy trên staging thật):** tài khoản thử `thu.offline`, tổ chức riêng "Thử offline O2", form ba trường (tên chủ hộ, ảnh, vị trí). Đăng nhập, chờ service worker kiểm soát trang, đóng tab, tắt mạng, mở tab mới: app lên từ service worker, hiện "Ngoại tuyến". Tạo 10 phiếu, mỗi phiếu một ảnh JPEG 2000×1500 (app nén trước khi lưu) và một toạ độ giả lập khác nhau; cả 10 "Chờ đồng bộ". Bật mạng: 10 phiếu "Đã đồng bộ" sau **7,5 s**. Hỏi API: đúng 10 phiếu, 10 id khác nhau, mỗi phiếu có toạ độ và một ảnh tải về được (tổng 2.723 KB); nhật ký `survey-api` không có lỗi. **Đạt.** Tương ứng P2, P3 (không có phiếu nháp), P6 trên M4; P4, P5 chỉ giả lập (`context.setGeolocation`, `setInputFiles`), chưa phải GPS và camera thật. Bằng chứng (ảnh chụp, trace Playwright, script) lưu ở máy Dương, không commit.

**M1 + M3, 2026-12-11, staging ở `main` 5c4f228:** cùng tổ chức "Thử offline O2" và form ba trường như M4, điện thoại đăng nhập tài khoản điều tra viên `thu.dt1211`, máy tính đăng nhập Owner `thu.gs1211`. Chạy S1–S6 của [device-test-plan.md](device-test-plan.md), cả sáu ca **Đạt**. Cài PWA bằng menu Chrome, mở từ icon không có thanh địa chỉ (P1). Chế độ máy bay: 3 phiếu (2 "Chờ đồng bộ", 1 "Nháp"); sau khi vuốt tắt app, mở lại và khoá máy 10 phút vẫn đủ phiếu và ảnh, không phải đăng nhập lại (P2, P3). Máy ảnh thật cho ảnh đúng chiều, nén còn 16–47 KB; GPS thật ±32 m (P4, P5). Có mạng lại khi app mở hoặc đóng, và khi cắt mạng ngay sau lúc bấm Đồng bộ (làm 4 lần): CSDL staging (truy vấn chỉ đọc) có đúng 7 phiếu của điện thoại, mỗi phiếu một bản, số ảnh trong phiếu bằng số ảnh trên server, phiếu nháp không lên (P6, P7, P10). Hai máy offline cùng sửa một trường: máy tính thấy màn hình xung đột, chọn giá trị rồi lưu; lịch sử phiếu giữ bản điện thoại (v2) và bản đã chọn (v3) (P8). Ảnh chụp màn hình lưu ở máy Dương, không commit.

Chưa thử trên M1: P9 (tài khoản thử chỉ ở một tổ chức), P11, P12, P13; GPS lúc offline và câu báo khi từ chối quyền (P4); phần xoá-sửa của S6; S7 và các ca offline nhiều ngày D1–D5. Chỉ có một điện thoại, máy tính đóng vai máy thứ hai. M2: không thử bản cuối, không có iPhone (N13).

## 8. Lỗi đã biết và phần chưa kiểm

### 8.1 Lỗi và nợ còn tồn

Tại thời điểm viết, không có lỗi mở nào làm hỏng ca trong ma trận. Những chỗ người dùng có thể thấy sai, vận hành còn hở hoặc code lệch spec ở nhánh chưa có ca kiểm, lấy từ [tech-debt.md](tech-debt.md) (2026-12-10):

| # | Vấn đề | Ảnh hưởng tới người dùng hoặc kiểm chứng | Ưu tiên | Người giữ |
|---|---|---|---|---|
| N13 | Bản cuối chưa thử trên iPhone thật (VoiceOver, safe-area, kéo thả trên Safari) | Trùng phần M2 ở §7; không trả trong đồ án vì không có iPhone (Dương chốt 2026-12-10) | Vừa | Dương |
| N38 | CORS mở cho mọi origin | Người dùng không thấy; rủi ro thấp vì token gửi qua header, không dùng cookie | Thấp | Hoàng |
| N39 | Pull chưa trả `hasMore` | Tốn thêm một request mỗi lần pull, không thiếu dữ liệu | Thấp | Hoàng |

Đây là ba nợ còn mở (tech-debt.md, 2026-12-24). N38, N39 tìm thấy khi rà tài liệu 2026-12-24, code đã như vậy từ đầu.

Đã trả từ bản 0.2: N28 bộ xử lý lỗi cuối trả `500 internal_error` (bản 0.4.1); N2 sao lưu hằng ngày (TV3-13 PR #66, bật trên staging PR #67); N8 rà khả năng tiếp cận (TV3-15 PR #104), các chỗ chưa đạt N16–N22 đã sửa ở PR #106–#111; N10–N12, N14, N23, N25, N26 và phần 1 của N27; từ 2026-11-20: N15, N29, N30, N33 (bản 0.4.2 trở đi) và N1, N9, N35, N36 (2026-12-05 → 12-06, PR #168, #171, #172, #173); N6, N24, N37, N27, N31, N32 (2026-12-08 → 12-10, PR #181, #184, #185, #187, #189, #190); xem "Đã trả" trong tech-debt.md. Trước đó: N3, N5, N7. Còn hở về vận hành: chưa có cảnh báo từ ngoài khi server hoặc VM ngừng (tech-debt N1); nhóm quyết không bật dịch vụ kiểm từ ngoài (Dương chốt 2026-12-11, [deploy.md](deploy.md) "Việc chưa làm").

### 8.2 Phần chưa có kiểm thử tự động

| Phần | Vì sao | Bù bằng |
|---|---|---|
| Safari iOS, Firefox | E2E chỉ chạy Chromium (design §11.1: Firefox, Safari macOS best-effort) | Chưa bù được: chỉ có lần cài và mở offline trên iPhone ở TV1-01 (N13) |
| Camera, GPS thật | Trình duyệt headless không có; E2E dùng file ảnh tạo sẵn | P4, P5 |
| Nhiều người dùng cùng lúc, tải cao | Ngoài phạm vi đồ án; server SQLite một tiến trình | Pull 5.000 phiếu ở TV2-11 (một người dùng, §6) |
| Hiệu năng: đồng bộ qua mạng chậm | Đã đo bằng `network.spec.ts` (§6) nhưng chỉ ở lượt A (mạng giả lập bằng Chrome, server cùng máy); lượt B chưa đo lại sau N35, N36 | O2 trên staging qua mạng thật (§7.3), không giới hạn băng thông |
| Hiệu năng nói chung | Bộ đo `client/e2e/perf/` không chạy trong CI (máy CI dao động, đo lâu) | Chạy tay `npm run test:perf` trước khi chốt (§6) |
| Khả năng tiếp cận (tương phản, cỡ nút) | Chưa có công cụ kiểm tự động toàn trang | Rà tay theo design §11.3 (TV3-15); E2E có ca riêng cho đích bấm 44px, giữ con trỏ (N16–N22); tương phản bảng màu sáng và tối kiểm bằng unit `theme.test.ts`; E2E chọn ô theo nhãn nên các ô có E2E đều có nhãn; P13 |
| Quay lại bản trước trên staging | Làm tay theo `deploy.md`, không tự động được trong CI | Diễn tập nhánh 2a ngày 2026-10-22 (QS5); nhánh 2b (khôi phục CSDL) chưa diễn tập |

## 9. Việc còn lại để chốt báo cáo

- [x] Điền §6 từ `docs/perf.md` khi TV2-11 xong (Hoàng đo, Đại điền) (bản 0.4).
- [x] Đo QS4 (mở app offline ≤ 3 s, CPU ×4) và lưu một phiếu: PR #151, điền §6 ở bản 0.4. Ba chỉ tiêu còn lại đo 2026-11-24 (§6, bản 0.4.5): dung lượng đạt, hai chỉ tiêu đồng bộ qua mạng chậm không đạt (N35, N36).
- [x] Thử trên điện thoại Android thật, điền §7 (Dương thử 2026-12-11 thay Đại, bản 0.4.12): P1–P3, P5–P8, P10 đạt, P4 đạt một phần; P9, P11–P13 chưa thử. iPhone (M2) không thử bản cuối: không có máy (N13).
- [x] Đưa ca của TV3-14 (GPS, điều tra viên thấy form) vào §3, §4 khi ticket đó xong (bản 0.3).
- [x] Sau đóng băng tính năng: chạy lại toàn bộ test trên commit cuối, cập nhật số ở §1, §3, §5 (bản 0.4.10 theo `f5c9b81` ngày 2026-12-10; có commit code sau đó thì chạy lại).
- [x] Cập nhật §8 theo tech-debt và lỗi tìm được khi thử tay (bản 0.4 đã cập nhật theo tech-debt 2026-11-20; buổi thử Android 2026-12-11 không tìm thấy lỗi mới, bản 0.4.12).

## Lịch sử

| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| 0.1 | 2026-10-22 | Bản nháp: phương pháp, ma trận 64 ca với bằng chứng, truy vết story, số liệu CI, khung hiệu năng và kịch bản thử trên điện thoại thật |
| 0.2 | 2026-10-22 | Chạy lại trên `5db0c36` (sau PR #64): số test, số CI; thêm `api-errors.spec.ts` (US-10, US-11 thêm tiêu chí); QS5 đạt theo diễn tập TV1-19; N3, N5, N7 đã trả; nợ và phần chưa kiểm trỏ tới ticket mới (TV2-18, TV2-19, TV3-13..15). §6, §7 vẫn chờ |
| 0.3 | 2026-10-24 | TV3-14: thêm `gps-offline.spec.ts` (US-03) và `form-sync.spec.ts` (US-07) vào §3.7, §4, bỏ hai dòng ở §8.2; US-03 thêm tiêu chí lấy vị trí khi offline (requirements 0.4) và tính cả tiêu chí lỗi GPS của TV1-12 b1. Số test ở §1, §5 vẫn là của `5db0c36`, chạy lại trước đóng băng |
| 0.3.1 | 2026-11-20 | §7: thêm thiết bị M4 (laptop, Playwright tới staging qua HTTPS) và kết quả: 10 phiếu offline có ảnh và GPS giả lập đồng bộ đủ, không trùng (Dương, phiên A). Chưa đổi phần khác |
| 0.4 | 2026-11-20 | §6 điền từ `perf.md`: pull 5.000 phiếu, danh sách 2.000 phiếu, đổi dự án (TV2-11, đo 2026-10-25), mở app offline QS4 và lưu một phiếu (PR #151, đo 2026-11-20), cả 6 đạt; ở CPU ×4 danh sách và đổi dự án 2.000 phiếu vượt 1 s (N33). Ba chỉ tiêu không ticket nào nhận ghi "Chưa đo". §1, §4: QS1–QS5 đạt. §2.3 thêm thử đột biến (PR #153). §8.1 theo tech-debt 2026-11-20 (N9, N28–N30, N33…; N2, N8 đã trả). §8.2, §9 theo đó. Số test ở §1, §5 vẫn là của `5db0c36` |
| 0.4.1 | 2026-11-20 | §8.1: N28 đã trả (bộ xử lý lỗi cuối ở server), bỏ khỏi bảng nợ |
| 0.4.2 | 2026-11-23 | §1, §6: số đo danh sách và đổi dự án 2.000 phiếu sau N33 (PR #159, perf.md); cuộn mượt có số đo (p95 khung, `pull.spec.ts`, design 0.5.95), dòng danh sách chuyển "Đạt" |
| 0.4.3 | 2026-11-23 | §1, §4: đếm lại tiêu chí theo requirements 0.38, thêm US-13, US-14, US-15 (15/15 story có test, mọi tiêu chí có test) |
| 0.4.4 | 2026-11-24 | §1, §4: thêm US-16 Giao diện tối theo requirements 0.39 (16/16 story có test, mọi tiêu chí có test) |
| 0.4.5 | 2026-11-24 | §1, §6, §9: đo ba chỉ tiêu §11.2 còn lại bằng `network.spec.ts` (perf.md "Mạng chậm và dung lượng"): dung lượng đạt, đồng bộ 100 phiếu Slow 3G và 50 ảnh 3G không đạt (tech-debt N35, N36) |
| 0.4.6 | 2026-12-06 | §1, §6: N36 trả xong, đo lại 50 ảnh 3G ở lượt A: 168,9 s, đạt ≤ 180 s (trước 197,8 s); chỉ còn 100 phiếu Slow 3G (N35) không đạt. Lượt B chưa đo lại |
| 0.4.7 | 2026-12-06 | §1, §6: N35 trả xong (gửi song song 3 phiếu), đo lại 100 phiếu Slow 3G ở lượt A: 71,2 s (trước 207,7 s); chỉ tiêu nới từ ≤ 10 s thành ≤ 90 s theo design 0.5.101, đạt. Lượt B chưa đo lại |
| 0.4.8 | 2026-12-06 | Prompt 9: §1, §3, §5 chạy lại số theo `main` ở `7c134b2` (CI xanh): 1.130 unit và integration, 352 E2E trong 53 file (trước đó 682 và 118 ở `5db0c36`); số liệu CI tới 2026-12-06 (543 lần chạy, 2 đỏ trên nhánh PR); §8.1, §8.2 bỏ các nợ đã trả (N1, N9, N15, N29, N30, N33), §8.2 dòng hiệu năng theo §6; chưa kiểm thêm gì mới, vẫn chưa thử điện thoại thật (§7) |
| 0.4.9 | 2026-12-07 | Số test theo `main` ở `62c3522` (sau xuất GeoJSON #177 và xuất theo khoảng ngày #178): 1.154 unit và integration, 361 E2E trong 54 file; chỉ cập nhật số, không chạy thêm gì mới, vẫn chưa thử điện thoại thật (§7). `user-guide.md` §2.4 thêm Xuất GeoJSON và hai ô ngày (chụp lại ảnh `14-xuat.png` có ba lựa chọn và hai ô ngày) |
| 0.4.10 | 2026-12-10 | Dương cập nhật thay Đại (TV3-11). §1, §3, §5 chạy lại số theo `main` ở `f5c9b81` (CI xanh): 1.177 unit và integration, 368 E2E trong 55 file; số liệu CI tới 2026-12-10 (605 lần chạy, vẫn 2 đỏ trên nhánh PR); §5 đo thời gian unit (local); §8.1 bỏ N24, N27, N31, N32 đã trả, chỉ còn N13; §9 tick mục chạy lại trên commit cuối. Không kiểm thêm gì mới, vẫn chưa thử điện thoại thật (§7) |
| 0.4.11 | 2026-12-11 | Dương chốt: M2 (iPhone) không thử vì nhóm không có máy, N13 không trả trong đồ án (§7.1, §7.3, §8.1, §8.2, §9); không bật dịch vụ cảnh báo từ ngoài (§8.1). Không đổi số test |
| 0.4.12 | 2026-12-11 | §7: Dương thử trên Android thật (M1 Xiaomi 11T) và máy tính (M3) theo S1–S6 của device-test-plan, staging `5c4f228`: P1–P3, P5–P8, P10 đạt, P4 đạt một phần, P9, P11–P13 chưa thử; không có lỗi mới (§9). Không đổi số test |
| 0.4.13 | 2026-12-16 | §1 dòng "Điện thoại thật" và đoạn mở đầu sửa cho khớp §7, §9 (trước đó §1 còn ghi "chưa thử"). Không đổi số test hay kết quả |
| 0.4.14 | 2026-12-24 | Rà tài liệu: §8.1 thêm N38, N39; §7 ghi "Chưa thử" thay ⏳, nói rõ lần thử iPhone ở TV1-01; số tiêu chí theo requirements 0.50. Không đổi số test (CI `b1203b5` vẫn 146/484/547/368) |
