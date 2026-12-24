# Worklog – Dương (TV1)

Quy ước ở [README.md](README.md).

## Việc mở

| Việc | Chặn bởi | Ghi chú |
|---|---|---|

## Nhật ký

| Ngày | Ticket | Loại | Việc đã làm | Ref | Trạng thái |
|---|---|---|---|---|---|
| 2026-12-24 | — | docs | Rà toàn bộ tài liệu, sửa chỗ lệch với code và chỗ đã cũ (design 0.5.117: CORS, `hasMore`, Azure; test-report 0.4.14; README, deploy.md, release-notes, device-test-plan); thêm nợ N38, N39; chụp lại ảnh user-guide bằng bản hiện tại. Không đổi code | PR #198 | chờ merge |
| 2026-12-24 | — | test | PR #196 (kết quả thử Android thật) đã merge | PR #196 | xong |
| 2026-12-11 | — | test | Thử trên Android thật (Xiaomi 11T) và máy tính theo S1–S6 device-test-plan, cả sáu ca đạt; ghi kết quả vào device-test-plan 0.2, test-report 0.4.12 §7, release-notes | PR #196 | chờ merge |
| 2026-12-11 | — | docs | PR #195 (chốt bản cuối) đã merge, tự deploy staging đạt; tag `v1.0` ở 5c4f228 | PR #195 | xong |
| 2026-12-11 | — | docs | Chốt bản cuối: N13 không trả (không có iPhone), không thử người dùng thật, không bật cảnh báo từ ngoài (design 0.5.116, test-report 0.4.11, user-test 0.3, deploy.md, tech-debt); release-notes 0.3 ghi tới commit cuối | PR #195 | chờ merge |
| 2026-12-11 | TV3-11 | docs | PR #194 (test-report theo commit cuối) đã merge (0894885) | PR #194 | xong |
| 2026-12-10 | TV3-11 | docs | test-report 0.4.10 (làm thay Đại): chạy lại số theo `f5c9b81` (1.177 unit và integration, 368 E2E), số liệu CI tới 10/12, §8.1 chỉ còn N13; chưa thử điện thoại thật | PR #194 | chờ merge |
| 2026-12-10 | — | docs | PR #193 (rà docs cuối kỳ) đã merge (f5c9b81) | PR #193 | xong |
| 2026-12-10 | — | docs | Rà docs cuối kỳ: `CLAUDE.md` chú thích `npm test` có cả client; release-notes ghi tới 4bf661c; kiểm 91 file test được nhắc trong requirements/test-report/design đều có, link `.md` trong docs không gãy | PR #193 | chờ merge |
| 2026-12-10 | — | docs | PR #192 (ghi chú phát hành) đã merge (4bf661c) | PR #192 | xong |
| 2026-12-10 | — | docs | Ghi chú phát hành `docs/release-notes.md` 0.1: gom PR #1–#191 theo 5 đợt, bản hiện tại, giới hạn đã biết (vai Release) | PR #192 | chờ merge |
| 2026-12-10 | — | docs | user-guide: thêm tính năng mới (Xem tất cả biểu mẫu, tìm/lọc phiếu, gợi ý giá trị, Lịch sử sửa, khối Cài đặt: cảnh báo bộ nhớ, Dọn ảnh, Dữ liệu trên máy, Giao diện, Xoá dữ liệu trên máy; builder: mẫu có sẵn, nhân bản trường, tóm tắt khi lưu, tự lưu bản đang sửa) | PR #191 | chờ merge |
| 2026-12-10 | — | fix | PR #190 (N32 lưu ảnh bất đồng bộ) đã merge (9fcf733) | PR #190 | xong |
| 2026-12-10 | — | fix | Nợ N32: lưu ảnh bằng I/O bất đồng bộ, ghép chunk ra file tạm vừa ghép vừa băm, hàng đợi theo ảnh cho PUT chunk/complete, lịch dọn qua `UploadStore`; design 0.5.115, tech-debt | PR #190 | chờ review |
| 2026-12-10 | — | fix | PR #189 (N31 giới hạn thân JSON 512 KB) đã merge (388ab62) | PR #189 | xong |
| 2026-12-10 | — | fix | Nợ N31: giới hạn thân JSON 2 MB → 512 KB (Dương chốt cách hạ giới hạn); design 0.5.114, tech-debt | PR #189 | chờ review |
| 2026-12-10 | — | feat | PR #188 (xoá tài khoản A3) đã merge (e7c3682) | PR #188 | xong |
| 2026-12-10 | — | feat | Xoá tài khoản ở A3 (Could, ngoài MVP): `DELETE /admin/users/:id`, chỉ tài khoản đã khoá, không tổ chức, không dữ liệu; mã mới `user_not_disabled`, `user_has_projects`, `user_has_data`; nút [Xoá]; design 0.5.113, ui 0.2.74, requirements 0.50, user-guide | PR #188 | chờ review |
| 2026-12-10 | — | fix | PR #187 (N27 dọn ảnh chưa gửi mồ côi) đã merge (7703ffc) | PR #187 | xong |
| 2026-12-09 | — | fix | Nợ N27: nút "Dọn ảnh đã tải lên" dọn thêm ảnh chưa gửi mồ côi (quá một giờ, không còn ai tham chiếu), hộp xác nhận ghi riêng số ảnh chưa gửi; design 0.5.112, ui 0.2.73, requirements 0.49 | PR #187 | chờ review |
| 2026-12-09 | — | feat | PR #186 (mở khoá tài khoản A3) đã merge (8541427) | PR #186 | xong |
| 2026-12-09 | — | feat | Mở khoá tài khoản ở A3 (Could, ngoài MVP): `POST /admin/users/:id/enable`, nút [Mở khoá]; design 0.5.111, ui 0.2.72, requirements 0.48, user-guide | PR #186 | chờ review |
| 2026-12-09 | — | fix | PR #185 (N37 "(đã rời dự án)") đã merge (2d3cb8c) | PR #185 | xong |
| 2026-12-09 | — | fix | Nợ N37: "(đã rời dự án)" sau tên người tạo ở danh sách phiếu, theo danh sách màn Thành viên lưu ở `meta` `memberIds`; design 0.5.110, ui 0.2.71, requirements 0.47 | PR #185 | chờ review |
| 2026-12-08 | — | fix | PR #184 (N24 địa chỉ cũ của phiếu đã xoá) đã merge (6eb8fd4) | PR #184 | xong |
| 2026-12-08 | — | docs | PR #183 (rà tài liệu với code) đã merge (46bf839) | PR #183 | xong |
| 2026-12-08 | — | fix | Nợ N24: địa chỉ cũ của phiếu đã rời máy báo đã xoá thay vì form trống; design 0.5.109, ui 0.2.70, requirements 0.46 | PR #184 | chờ review |
| 2026-12-08 | — | docs | Rà tài liệu với code: lịch sử requirements, "(đã rời dự án)" thành nợ N37, ghi chú TV1-13; design 0.5.108 | PR #183 | chờ review |
| 2026-12-08 | — | docs | PR #182 (kéo sao lưu 2 tuần một lần) đã merge (49c9968) | PR #182 | xong |
| 2026-12-08 | — | docs | Bản kéo sao lưu về máy khác đổi sang 2 tuần một lần (deploy.md, design 0.5.107) | PR #182 | chờ review |
| 2026-12-08 | TV2-18 | feat | PR #181 (lọc phiếu theo người tạo) đã merge (f2a0c5d) | PR #181 | xong |
| 2026-12-08 | TV2-18 | feat | Nhận thay Hoàng (tech-debt N6): tên người tạo trên dòng phiếu và ô lọc "Người tạo" cho giám sát viên/Owner; tạo kiểu cho hàng lọc; design 0.5.106, ui 0.2.69, requirements 0.44 | PR #181 | chờ merge |
| 2026-12-07 | — | docs | PR #180 (chụp lại ảnh menu Xuất) đã merge (9fe0596) | PR #180 | xong |
| 2026-12-07 | — | feat | PR #177 (xuất GeoJSON) đã merge (c275ae6) | PR #177 | xong |
| 2026-12-07 | — | docs | Chụp lại `docs/images/user-guide/14-xuat.png` (menu Xuất có ba lựa chọn và hai ô ngày, 360×740 ×2, dữ liệu demo); PR #179 đã merge | PR #180 | chờ review |
| 2026-12-07 | — | docs | Rà tài liệu sau xuất GeoJSON/khoảng ngày: `user-guide.md` §2.4 thêm Xuất GeoJSON và hai ô ngày; `test-report.md` 0.4.9 số test theo `62c3522` (1.154 unit và integration, 361 E2E trong 54 file); mọi file test được requirements/design/test-report trỏ tới đều còn tồn tại | PR #179 | chờ review |
| 2026-12-07 | — | feat | Xuất theo khoảng ngày (Could, ngoài MVP, Dương duyệt 2026-12-07): `from`/`to` ISO lọc theo `updatedAt` ở `GET P/export/:formId` (cả 3 định dạng), `exportRange.ts` đổi ngày giờ máy thành thời điểm UTC, hai ô ngày ở [Xuất ▾]; design 0.5.105, ui 0.2.68, requirements 0.43; unit + integration + E2E | PR #178 | chờ review |
| 2026-12-07 | — | feat | Xuất GeoJSON (Could, ngoài MVP, Dương duyệt 2026-12-07): `format=geojson` ở `GET P/export/:formId`, hàm thuần `exportGeoJson.ts`, lựa chọn "Xuất GeoJSON" ở [Xuất ▾]; design 0.5.104, ui 0.2.67, requirements 0.42; unit + integration + E2E | PR #177 | chờ review |
| 2026-12-06 | — | feat | Trang chủ nhiều biểu mẫu (Could, ngoài MVP): từ 3 biểu mẫu chỉ 2 thẻ gần dùng nhất + "Xem tất cả (N) →" mở trang `#/forms` (dòng gọn, ô tìm không dấu, "⋯" Sửa form/Xuất); ui.md 0.2.65, design 0.5.102 | nhánh `feat/trang-tat-ca-bieu-mau`, PR #175 | chờ merge |
| 2026-12-06 | — | feat | PR #175 đã merge (5d5f2d3), tự deploy đạt | PR #175 | xong |
| 2026-12-06 | — | feat | Danh sách phiếu từ 3 biểu mẫu có ô tìm tên (không dấu) và ô lọc theo biểu mẫu (Could, ngoài MVP, Dương duyệt nháp); ui.md 0.2.66, design 0.5.103, requirements 0.41 | nhánh `feat/loc-phieu-theo-bieu-mau`, PR #176 | chờ merge |
| 2026-12-06 | — | docs | Prompt 9: test-report 0.4.8 chạy lại số theo `7c134b2` (1.130 unit/integration, 352 E2E, CI 543 lần), bỏ nợ đã trả khỏi §8; trạng thái TV2-12, TV2-17, TV2-19, N28 theo PR đã merge; sửa bảng "Đã trả" của tech-debt (dòng phân cách nằm sai chỗ) | PR #174 | xong |
| 2026-12-06 | — | perf | N35: `pushAll` gửi song song tối đa 3 phiếu (`pool.ts`, `forEachLimit`), op trong một phiếu vẫn tuần tự; 100 phiếu Slow 3G 207,7 s → 71,2 s; chỉ tiêu §11.2 nới ≤ 90 s (design 0.5.101), bỏ `test.fail` ở bộ đo; unit `pool.test.ts` | PR #173 | chờ merge |
| 2026-12-06 | — | perf | N36: ảnh mới hoàn toàn bỏ bước hỏi chunk đã có (`isNeverSent`, `attachments.ts`); 50 ảnh 3G 197,8 s → 168,9 s, bỏ `test.fail` ở bộ đo; unit `attachmentRules`, E2E `upload.spec.ts` | PR #172 | xong |
| 2026-12-05 | — | docs | PR #171 đã merge | PR #171 | xong |
| 2026-12-05 | — | docs | N1 và N9: kiểm log staging (chỉ đọc), thêm lệnh thống kê theo ngày, sửa câu lỗi thời, ghi kết quả cài và diễn tập khôi phục N9, dặn không `source` file env; tech-debt N1, N9 chuyển Đã trả | nhánh `docs/n1-n9-staging` | chờ review |
| 2026-12-05 | — | feat | N9: sao lưu ngoài máy ảo lên Azure Blob (mã hoá AES-256-GCM, kiểm SHA-256, không xoá trên Azure); đã cài trên staging, diễn tập khôi phục đạt | PR #168, 844ef27 | xong |
| 2026-12-05 | — | docs | Prompt 5: kế hoạch kiểm thử điện thoại thật và offline nhiều ngày (`device-test-plan.md`: 7 ca ngắn, 5 ca D1–D5, mẫu ghi); chưa chạy ca nào, chưa tuyên bố đã thử thiết bị thật | nhánh `docs/device-test-plan` | chờ review |
| 2026-12-05 | — | docs | Prompt 4: checklist 8 bước cho người quan sát buổi thử người dùng thật (`user-test-checklist.md`), kèm mẫu ghi lỗi UX; chưa thử với ai | nhánh `docs/user-test-checklist` | chờ review |
| 2026-12-05 | — | fix | N30: lỗi `5xx` ở `/me`, forms, pull không nuốt và không chặn tổ chức khác; cờ `syncFailure` + câu báo ở trang chủ; `requestSync` thay `void syncNow()`/`console.warn`; design 0.5.99 §8, tech-debt N30 Đã trả | nhánh `fix/n30-loi-dong-bo` | chờ review |
| 2026-12-05 | — | fix | N29: lịch dọn key idempotency và chunk ảnh bắt lỗi riêng từng tác vụ, ghi log JSON rồi chạy tiếp (`server/src/cleanup.ts`); tech-debt N29 Đã trả | PR #166 | chờ review |
| 2026-12-05 | — | feat | N9: sao lưu ngoài máy ảo (`backup-offsite.mjs`, `restore-offsite.mjs`, mã hoá AES-256-GCM, Azure Blob qua REST); test với Blob giả; deploy.md có hướng dẫn cài và khôi phục; chưa cài trên staging, chưa dùng Azure thật | nhánh feat/n9-backup-ngoai-vm | chờ merge |
| 2026-11-24 | — | fix | N15: form phải có ít nhất một trường không ẩn (`validateFormSchema` ở shared, nên builder, nhập form, server cùng chặn); design 0.5.98 §4.1, ui 0.2.64, requirements 0.40 US-07, tech-debt N15 Đã trả | PR #165 | chờ merge |
| 2026-11-24 | — | test | PR #164 đã merge | PR #164 | xong |
| 2026-11-24 | — | test | Đo ba chỉ tiêu §11.2 còn lại (`client/e2e/perf/network.spec.ts`): 100 phiếu Slow 3G 207,7 s và 50 ảnh 3G 197,8 s không đạt (tech-debt N35, N36, đánh dấu `test.fail`), dung lượng 2.000 phiếu + 500 ảnh khoảng 142 MB đạt; perf.md mục mới, design 0.5.97, test-report 0.4.5 | PR #164 | chờ merge |
| 2026-11-24 | — | docs | PR #163 đã merge | PR #163 | xong |
| 2026-11-24 | — | docs | Thêm story US-16 "Giao diện tối" (Could): requirements 0.39 (3 tiêu chí, truy vết tới `dark-mode.spec.ts`, `theme.test.ts`, `themeChoice.test.ts`), test-report 0.4.4 §1, §4 (16/16 story) | PR #163 | chờ merge |
| 2026-11-24 | — | docs | PR #162 đã merge | PR #162 | xong |
| 2026-11-23 | TV1-12 | docs | Rà truy vết (Product): requirements 0.38 thêm tiêu chí cho dòng truy vết đã có test mà story chưa ghi (US-01 N34, US-02 #156 và Đã đồng bộ → Nháp, US-04 pull không ghi đè, US-11 tải lại danh sách lỗi), xếp/tách dòng cho khớp từng tiêu chí, thêm số PR thiếu; test-report 0.4.3 §1, §4 đếm lại (15/15 story); đóng TV1-12 ✅ (N13 còn là nợ) | PR #162 | chờ review |
| 2026-11-23 | — | docs | PR #161 đã merge | PR #161 | xong |
| 2026-11-23 | — | docs | Kịch bản thử với người dùng thật `docs/user-test.md` 0.1 (việc 11, phần chuẩn bị): mục tiêu Q1–Q4 theo giả định design §1, 8 nhiệm vụ gắn story, phiếu ghi, cách dùng kết quả; design 0.5.96 §1 trỏ tới | PR #161 | chờ review |
| 2026-11-23 | — | test | PR #160 đã merge | PR #160 | xong |
| 2026-11-23 | — | test | Đo §11.2 "danh sách 2.000 phiếu cuộn mượt": ca mới trong `perf/pull.spec.ts` đo khoảng cách khung khi cuộn trang đầu 200 dòng và khi bung đủ 2.000 dòng, ngưỡng p95 ≤ 50 ms (design 0.5.95); perf.md mục "Cuộn danh sách"; test-report 0.4.2 §1, §6 thêm số đo sau N33 và cuộn | PR #160 | chờ review |
| 2026-11-22 | — | fix | PR #159 đã merge | PR #159 | xong |
| 2026-11-22 | — | fix | Tech-debt N33: trang chủ mỗi nhóm form vẽ 200 phiếu mới nhất, nút [Xem thêm phiếu] thêm 200, số trong tiêu đề nhóm vẫn đếm đủ, đổi bộ lọc/dự án về trang đầu (`pageGroups` ở `recordList.ts`, `HomePage.tsx`); E2E `record-list-paging.spec.ts` (đỏ khi bỏ fix), unit `pageGroups`; bộ đo `perf/pull.spec.ts` đo tới trang đầu + thêm số "Xem thêm"; CPU ×4: mở lại trang chủ 1.099 → 447–727 ms, đổi dự án 1.652 → ~460 ms; design 0.5.94, ui 0.2.63, requirements 0.37, perf.md, N33 Đã trả | PR #159 | chờ merge |
| 2026-11-22 | — | test | PR #158 đã merge | PR #158 | xong |
| 2026-11-22 | — | test | Kiểm ranh giới kiến trúc design §3.2 bằng unit test (Lecture 04 "fitness checks"): `client/src/importRules.ts` (đọc import, luật thuần) + `architecture.test.ts` đọc mã nguồn thật: `shared/` thuần (không gói ngoài, không I/O, không đọc giờ), client không với sang server/shared bằng đường dẫn tương đối, mạng chỉ qua `sync/api.ts`/`admin/adminApi.ts`, bất biến 7 (UI chỉ màn `ONLINE_UI` dùng module cần mạng, kể cả qua module trung gian), admin không dùng `db/`/`sync/`; mỗi luật có ca vi phạm giả để chứng minh bắt được; thử chèn import api vào FillPage thì đỏ. Ghi đủ ngoại lệ bất biến 7 (Đăng nhập, Đổi mật khẩu, Đăng xuất) ở `CLAUDE.md`, `client/CLAUDE.md`; design 0.5.93 | PR #158 | chờ merge |
| 2026-11-22 | — | fix | PR #157 đã merge | PR #157 | xong |
| 2026-11-21 | — | fix | Tech-debt N34: màn 4 bấm Lưu khi phiếu đã đổi ở nền từ lúc mở form thì gộp theo trường (`mergeOnSave`), trường cả hai cùng sửa thì chưa lưu, giữ bản mới, dải `typing-kept` "Chưa lưu. …"; 2 ca E2E `typing-buffer.spec.ts` (đỏ trước khi sửa), 5 unit; design 0.5.92 §4.1, ui.md 0.2.62, requirements 0.36, N34 Đã trả | PR #157 | chờ review |
| 2026-11-21 | — | fix | PR #156 đã merge | PR #156 | xong |
| 2026-11-21 | — | fix | Phiếu nháp còn op hợp lệ cũ (Chờ đồng bộ sửa thành chưa hợp lệ) gặp 409 thì dữ liệu nháp bị gửi lên server, gặp 4xx thì thành Lỗi rồi có thể mất nháp: `engine.ts` gộp vào nháp trên máy, giữ `draft`, giải xung đột chưa hợp lệ về `draft`; 3 ca E2E `draft.spec.ts` (đỏ trước khi sửa); design 0.5.91 §5.1, §5.3; requirements 0.35; tech-debt N34 (form đang mở ghi đè bản gộp nền) | PR #156 | chờ review |
| 2026-11-20 | — | docs | Việc cải thiện 6 (phần giả lập): `test-report.md` 0.3.1 §7 ghi kết quả thử O2 trên staging qua HTTPS bằng Playwright (10 phiếu offline có ảnh, GPS, đồng bộ đủ, không trùng); `tech-debt.md` thêm N33 danh sách 2.000 phiếu vượt 1 s ở CPU ×4 | PR #154 | chờ review |
| 2026-11-20 | — | test | PR #153 đã merge | PR #153 | xong |
| 2026-11-20 | — | test | Việc cải thiện 9: thử đột biến tay phần lõi (`scripts/mutation.mjs`, 25 đột biến ở merge, backoff, lỗi upload ảnh); lần đầu bắt 17/25, thêm 8 ca unit (merge.test, attachmentRules.test) bắt 25/25; `docs/mutation.md`, design 0.5.89 §10 | PR #153 | chờ review |
| 2026-11-20 | — | docs | PR #152 đã merge | PR #152 | xong |
| 2026-11-20 | — | docs | perf.md sửa ghi chú ở #151: lần bộ đo pull đỏ trên `main` là do máy chậm lúc đo, không phải code chậm đi (đo lại cùng `main` khi máy nhanh: đạt); ghi số đo xen kẽ CPU ×4, thử `memo` danh sách không cải thiện nên bỏ | PR #152 | chờ review |
| 2026-11-20 | — | test | PR #151 đã merge | PR #151 | xong |
| 2026-11-20 | — | test | Việc cải thiện 7: bộ đo `client/e2e/perf/client.spec.ts` cho hai chỉ tiêu §11.2 phía máy: mở app đã cài khi offline tới khi nhập được (QS4) 310 ms, CPU ×4 1,1 s; lưu một phiếu 33 ms, CPU ×4 91 ms; đều đạt. perf.md mục mới, design 0.5.88 (§1, §11.2, §11.4) | PR #151 | chờ review |
| 2026-11-19 | — | test | Việc cải thiện 10: ma trận chuyển trạng thái phiếu theo design §5.1 (mọi mũi tên + đường cấm, trỏ test có sẵn) và 4 ca E2E mới `record-states.spec.ts` (đã đồng bộ → nháp → nháp → chờ; pull nhận bản mới; pull không ghi đè phiếu Chờ đồng bộ, Lỗi); thử bỏ điều kiện `hasOps` ở pull thì 2 ca đỏ; design 0.5.87, requirements 0.34 | PR #150 | chờ review |
| 2026-11-19 | — | feat | Màn 8 khối "Giao diện" chọn Theo máy / Sáng / Tối, nhớ trên máy (`localStorage`), trang quản trị theo cùng lựa chọn; khối tối đổi từ `@media` sang `:root[data-theme="dark"]`, script đặt `data-theme` trước khi vẽ; unit `themeChoice.test.ts`, E2E `dark-mode.spec.ts` 2 ca; design 0.5.86, ui.md 0.2.61 (Could, cắt được) | PR #149 | chờ review |
| 2026-11-18 | — | fix | Tech-debt N26: "Biểu mẫu mới" chuyển sang `#/builder` không tham số, form mã `new` sửa được ở `#/builder/new`; khoá tự lưu `builder-new` giữ nguyên; E2E builder.spec, builder-draft.spec mỗi file 1 ca, unit navMenu | PR #148 | chờ review |
| 2026-11-18 | — | docs | deploy.md "Cài timer": lần deploy tay đầu sau #146 chưa tạo `deployed-sha` (bash chạy bản `deploy.sh` cũ), auto-deploy lấy HEAD | PR #147 | chờ review |
| 2026-11-18 | — | feat | CD: timer trên staging tự deploy commit `main` có CI xanh (`auto-deploy.sh`, unit systemd); `deploy.sh` có khoá chung và tham số sha; design 0.5.84 | PR #146 | chờ review |
| 2026-11-17 | — | docs | PR #145 đã merge | PR #145 | xong |
| 2026-11-17 | — | docs | Ghi N28–N32 vào sổ nợ kỹ thuật: lỗi server không theo §7.1, lịch dọn không bắt lỗi, đồng bộ nuốt lỗi, phiếu lớn ghi chậm, ảnh I/O đồng bộ | PR #145 | chờ review |
| 2026-11-16 | — | feat | PR #144 đã merge | PR #144 | xong |
| 2026-11-16 | — | feat | Giao diện tối phần 2: máy đặt chế độ tối thì app và trang quản trị dùng bảng màu tối (khối `@media (prefers-color-scheme: dark)`, `color-scheme`, hai thẻ `theme-color`); `theme.test.ts` kiểm cả bảng tối và đủ token; E2E `dark-mode.spec.ts`; design 0.5.83, ui.md 0.2.59 (Could, cắt được) | PR #144 | chờ review |
| 2026-11-16 | — | refactor | PR #143 đã merge | PR #143 | xong |
| 2026-11-16 | — | refactor | Giao diện tối phần 1: mọi màu cứng ngoài `:root` (styles.css, admin.css, Icon.tsx) thành token, giao diện sáng không đổi; `contrast.ts` + `theme.test.ts` kiểm cặp chữ/nền ≥ 4,5:1 và không còn màu hex ngoài `:root` (Could, cắt được, chưa bật tối) | PR #143 | chờ review |
| 2026-11-16 | — | feat | PR #142 đã merge | PR #142 | xong |
| 2026-11-16 | — | feat | Màn 8: nút [Xoá dữ liệu trên máy] xoá CSDL mọi tổ chức và cache runtime, vẫn đăng nhập, có mạng thì tải lại; khoá khi còn dữ liệu chưa gửi như Đăng xuất (design §9, tech-debt N27 phần 1) | PR #142 | chờ review |
| 2026-11-14 | — | feat | PR #141 đã merge | PR #141 | xong |
| 2026-11-14 | — | feat | Màn 8: nút [Dọn ảnh đã tải lên] xoá ảnh server đã có khỏi máy, ảnh chưa gửi giữ nguyên, mở lại phiếu thì tự tải về (tech-debt N23, Must) | PR #141 | chờ review |
| 2026-11-13 | — | feat | PR #140 đã merge | PR #140 | xong |
| 2026-11-13 | — | feat | Màn 5: khối "Bắt đầu từ mẫu" ở Biểu mẫu mới, ba mẫu có sẵn (hộ gia đình, y tế, cây trồng), đã sửa thì hỏi trước khi thay (Could) | PR #140 | chờ review |
| 2026-11-13 | — | feat | PR #139 đã merge | PR #139 | xong |
| 2026-11-13 | — | feat | Màn 4: nút [Lịch sử sửa] xem phiếu đã sửa những lần nào, ai sửa, lúc nào, trường nào đổi (Could; ngoại lệ cần mạng của bất biến 7) | PR #139 | chờ review |
| 2026-11-12 | — | fix | PR #138 đã merge | PR #138 | xong |
| 2026-11-12 | — | fix | Builder đang mở mà vòng đồng bộ tải bản form mới: đưa phần đang sửa lên bản mới, trường mới thêm vào cuối, có dải báo; chưa sửa thì nạp bản mới (tech-debt N25) | PR #138 | chờ review |
| 2026-11-12 | — | feat | PR #137 đã merge | PR #137 | xong |
| 2026-11-12 | — | feat | Màn 4: ô chữ gợi ý giá trị đã nhập ở phiếu khác cùng form bằng `<datalist>` (Could) | PR #137 | chờ review |
| 2026-11-12 | — | feat | PR #136 đã merge | PR #136 | xong |
| 2026-11-12 | — | feat | Builder tự lưu phần đang sửa, mở lại hỏi Khôi phục/Bỏ, form lên bản mới thì thêm trường mới vào cuối (Could); tech-debt N25, N26 | PR #136 | chờ review |
| 2026-11-11 | — | feat | PR #133 đã merge | PR #133 | xong |
| 2026-11-11 | — | feat | Màn 8: cảnh báo dung lượng gần đầy (Could, ngoài MVP): từ 80% hạn mức `storage.estimate()` thì khối Dung lượng có câu ⚠ gợi ý Đồng bộ và dọn máy, không có hạn mức thì không cảnh báo; chỉ sửa client; E2E settings.spec (1 ca), unit storageNearlyFull; design 0.5.75, ui 0.2.51, requirements 0.25 | PR #133 | chờ review |
| 2026-11-10 | — | docs | PR #132 đã merge | PR #132 | xong |
| 2026-11-10 | — | docs | README khớp code: bỏ ghi chú 501/TODO ở Cấu trúc, liệt kê đúng route và docs, thêm link ADR 0003, requirements, deploy, tech-debt; E2E trỏ tới bảng truy vết | PR #132 | chờ review |
| 2026-11-10 | — | feat | PR #131 đã merge | PR #131 | xong |
| 2026-11-10 | — | feat | Màn 5: sửa form đã có thì hộp hỏi lại tóm tắt khác bản đang dùng trước khi lưu (Could, ngoài MVP); unit formChanges, E2E builder.spec 2 ca; design 0.5.74, ui 0.2.50, requirements 0.24 | PR #131 | chờ review |
| 2026-11-08 | — | feat | PR #130 đã merge | PR #130 | xong |
| 2026-11-08 | — | feat | Màn 8: khối Dữ liệu trên máy (Could, ngoài MVP): số biểu mẫu và thay đổi chờ gửi của tổ chức đang chọn, chỉ đọc IndexedDB; sketch logout-blocked theo chữ thật; chỉ sửa client; E2E settings.spec (1 ca), unit deviceStatus; design 0.5.73, ui 0.2.49, requirements 0.23 | PR #130 | chờ review |
| 2026-11-07 | — | feat | PR #129 đã merge | PR #129 | xong |
| 2026-11-07 | — | feat | Màn 5: Nhân bản trường (Could, ngoài MVP): trường mới chưa lưu ngay dưới, giữ nhãn, mã gợi ý lại, bỏ ẩn, con trỏ vào ô Nhãn; chỉ sửa client; E2E builder.spec (2 ca), unit duplicateField; design 0.5.72, ui 0.2.48, requirements 0.22 | PR #129 | chờ review |
| 2026-11-05 | — | feat | PR #126 đã merge | PR #126 | xong |
| 2026-11-05 | — | feat | Màn 4: Nhân bản phiếu (Could, ngoài MVP): bản sao là bộ đệm của id mới, chưa có phiếu và op tới khi Lưu; chỉ sửa client; E2E record-copy.spec, unit recordCopy.test; design 0.5.71, ui 0.2.47, requirements 0.21 | PR #126 | chờ review |
| 2026-11-04 | — | fix | PR #125 đã merge | PR #125 | xong |
| 2026-11-04 | — | fix | Màn 4: mở lại phiếu đã xoá thì form khoá, Lưu không còn bỏ xoá, Back không về lại phiếu; E2E O10; design 0.5.70, ui 0.2.46, requirements 0.20, N24 | PR #125 | chờ review |
| 2026-11-04 | — | fix | PR #124 đã merge | PR #124 | xong |
| 2026-11-04 | — | fix | Màn 6: đã có danh sách mà tải lại lỗi thì giữ form, chữ đang nhập, danh sách cũ, câu lỗi kèm [Thử lại] ngay trên danh sách; chỉ sửa client; E2E members.spec; design 0.5.69, ui 0.2.45, requirements 0.19 | PR #124 | chờ review |
| 2026-11-03 | — | feat | PR #122 đã merge | PR #122 | xong |
| 2026-11-03 | — | feat | Mở phiếu máy khác tạo thì tải ảnh về xem: ghi `done`, không tạo op, câu báo khi không tải được, × chỉ có khi đã có ảnh | PR #122 | chờ review |
| 2026-11-03 | — | feat | PR #121 đã merge | PR #121 | xong |
| 2026-11-03 | — | feat | Thêm nhiều thành viên một lần ở màn 6 (Could, ngoài MVP): dán danh sách, kết quả từng tên, dừng khi lỗi chung, tên thử lại được nằm lại trong ô, hỏi lại khi thêm nhiều Owner; chỉ sửa client; E2E members.spec, unit members.test; design 0.5.67, ui 0.2.43, requirements 0.17 | PR #121 | chờ review |
| 2026-11-03 | — | feat | PR #120 đã merge | PR #120 | xong |
| 2026-11-02 | — | feat | Nút [Sao chép], [Chia sẻ] dưới tên đăng nhập ở màn hình 8, 9; vai trò ở hàng tổ chức đang chọn (Could, ngoài MVP) | PR #120 | chờ review |
| 2026-11-02 | — | fix | PR #117 đã merge | PR #117 | xong |
| 2026-11-01 | — | fix | Màn hình 5 và trang quản trị cho trình đọc màn hình: nút ▲▼ ở builder có tên kèm nhãn trường; ô tên đầu dòng ở A1, A2, A3 là header dòng, nhìn không đổi | PR #117 | chờ review |
| 2026-11-01 | — | fix | PR #116 đã merge | PR #116 | xong |
| 2026-11-01 | — | fix | Màn hình 1 cho bàn phím và trình đọc màn hình: hai tab theo mẫu tab WAI-ARIA (←/→/Home/End, khung tabpanel), câu lỗi gắn ô bị lỗi (aria-invalid, aria-describedby); giao diện không đổi | PR #116 | chờ review |
| 2026-11-01 | — | feat | PR #115 đã merge | PR #115 | xong |
| 2026-10-30 | — | feat | Tự lưu chữ đang gõ phần 2 (Could): dải "Phiếu đang nhập dở, chưa lưu" ở trang chủ dẫn về phiếu mới gõ dở | PR #115 | chờ review |
| 2026-10-30 | — | feat | PR #114 đã merge | PR #114 | xong |
| 2026-10-30 | — | feat | Tự lưu chữ đang gõ ở màn hình 4, phần 1 (Could): bộ đệm meta `typing:<id>`, mở lại hỏi Khôi phục/Bỏ, gộp theo trường khi phiếu bị đổi, không tạo op; hộp Tải lại đổi chữ | PR #114 | chờ review |
| 2026-10-30 | — | docs | PR #113 đã merge | PR #113 | xong |
| 2026-10-30 | — | docs | Trạng thái TV1-12 trong plan: nối N10, N11, N16–N22, [Tải lại] kèm PR; còn N13 | PR #113 | chờ review |
| 2026-10-30 | — | fix | PR #112 đã merge | PR #112 | xong |
| 2026-10-30 | — | fix | Nút [Tải lại] ở dải "Có phiên bản mới" cao 44px thay 40px (phát hiện ở #110) | PR #112 | chờ review |
| 2026-10-30 | — | fix | PR #111 đã merge | PR #111 | xong |
| 2026-10-30 | — | fix | Ngăn kéo menu mở thì phần trang phía sau có inert (TalkBack không vuốt ra được), rộng lên ≥ 1024px thì ngăn kéo đóng (N22) | PR #111 | chờ review |
| 2026-10-30 | — | fix | PR #110 đã merge | PR #110 | xong |
| 2026-10-30 | — | fix | Đích bấm ≥ 44px: Quay lại, Tổ chức khác…, Xử lý cao 44px; tên app, Cần xử lý xung đột nới vùng bấm, nhìn không đổi; ▲▼ giữ 34px (N21) | PR #110 | chờ review |
| 2026-10-30 | — | fix | PR #109 đã merge | PR #109 | xong |
| 2026-10-30 | — | fix | Mục menu đang ở có vạch trái và chữ đậm, không chỉ nền vàng (N20); ghi nợ N22 (TalkBack ra sau nền mờ, Tab bị giữ khi kéo rộng) | PR #109 | chờ review |
| 2026-10-30 | — | fix | PR #108 đã merge | PR #108 | xong |
| 2026-10-29 | — | fix | Ngăn kéo menu giữ con trỏ: Tab, Shift+Tab chỉ quay vòng trong ngăn kéo khi đang mở (N19) | PR #108 | chờ review |
| 2026-10-29 | — | fix | PR #107 đã merge | PR #107 | xong |
| 2026-10-29 | — | fix | Ô nhập đang có con trỏ viền đen + quầng vàng, ô báo lỗi giữ viền đỏ (N16); ô "+ Chụp ảnh" có vòng focus (N17); ui.md 0.2.34 ghi luật | PR #107 | chờ review |
| 2026-10-29 | — | fix | PR #106 đã merge | PR #106 | xong |
| 2026-10-29 | — | fix | Hộp xác nhận: Huỷ hoặc Esc thì con trỏ về lại nút đã mở hộp, không rơi về đầu trang (tech-debt N18); E2E Xoá phiếu, A2 Khoá | PR #106 | chờ review |
| 2026-10-29 | — | fix | PR #105 đã merge | PR #105 | xong |
| 2026-10-29 | — | fix | Trang chủ nhóm phiếu theo form có số phiếu, tiêu đề phiếu theo §4.8 ("Phiếu chưa có tên"), giờ sửa cuối (N10, N11); requirements 0.10 thêm US-14 | PR #105 | chờ review |
| 2026-10-29 | — | docs | PR #103 đã merge | PR #103 | xong |
| 2026-10-28 | — | docs | requirements 0.9 vá truy vết: tiêu chí + dòng truy vết cho xuất/nhập form (US-07), xuất JSON (US-08), Đăng xuất bị chặn, hỏi trước khi tải lại, persist, trình duyệt không hỗ trợ (US-01); US-13 ghi #99 | PR #103 | chờ review |
| 2026-10-28 | — | test | PR #102 đã merge | PR #102 | xong |
| 2026-10-28 | — | test | E2E settings.spec ca "đang hỏi Đăng xuất thì tab khác lưu phiếu": đổ cache runtime trước, cuối ca kiểm cache me và forms còn nguyên khi bị chặn trong khoá (góp ý review #28); không đổi code | PR #102 | chờ review |
| 2026-10-28 | N14 | fix | PR #101 đã merge | PR #101 | xong |
| 2026-10-27 | N14 | fix | A3 Tài khoản: bấm [Tìm] lúc danh sách lần đầu còn đang tải không còn bị kết quả cũ đè (đánh số lần tải); E2E admin.spec ca N14; tech-debt N14 → Đã trả; requirements 0.8 | PR #101 | chờ review |
| 2026-10-27 | — | docs | PR #100 đã merge | PR #100 | xong |
| 2026-10-27 | — | docs | Sửa dấu trạng thái còn sót của TV1 trong plan: menu điều hướng (#97), A1–A3 tải lần đầu lỗi (#90) ⏳ → ✅ | PR #100 | chờ review |
| 2026-10-27 | — | docs | PR #90, #94, #95, #96, #97, #98, #99, #6, #7 và nhánh `docs/worklog-process` (PR #5) đã merge | PR #5, #6, #7, #90, #94–#99 | xong |
| 2026-10-26 | — | feat | Tự đổi mật khẩu phần 2 (giao diện, Could, không ticket): khối Đổi mật khẩu màn 8 (nút [Đổi mật khẩu…] mở 3 ô, Huỷ xoá chữ, offline khoá nút, đổi xong dòng xanh); `changePassword` ở api.ts, `changePasswordForm.ts` + unit; E2E change-password.spec 3 ca; ui 0.2.31, design 0.5.52, requirements 0.7 | PR #99 | chờ review |
| 2026-10-26 | — | feat | Tự đổi mật khẩu phần 1 (API, Could, không ticket): `POST /api/auth/change-password` (400 → 429 chung bộ đếm đăng nhập → 403 `wrong_password` → 204, thu hồi phiên khác), `parseChangePasswordRequest` + unit; U8–U10 `accounts.test.ts`; design 0.5.51, requirements US-13 | PR #98 | chờ review |
| 2026-10-26 | TV1-12 | feat | Menu điều hướng: ☰ + ngăn kéo trên điện thoại, thanh bên ≥1024px ở màn 2, 6, 8, 9 (Phiếu, Tổ chức, Thành viên, Cài đặt); bỏ [Cài đặt] header và khối Thành viên cuối trang chủ; header rộng hết màn; `navMenu.ts` + unit, E2E nav-menu.spec 5 ca; ui 0.2.30, N13 | PR #97 | chờ review |
| 2026-10-25 | N15 | docs | tech-debt N15: builder cho lưu biểu mẫu không có trường nào (spec không nói, code cho lưu; phát hiện khi thử staging 2885598), mức Vừa, chưa sửa | PR #96 | chờ review |
| 2026-10-25 | N12 | fix | Màn 4 nhãn trạng thái đầu trang (displayState, mọi trạng thái); phiếu Lỗi có câu lỗi + [Thử lại] + [Xuất JSON phiếu này] trên trang, khối lỗi tách `RecordErrorBox` dùng chung trang chủ; E2E fill-status.spec 3 ca; ui 0.2.29; tech-debt N12 → Đã trả | PR #95 | chờ review |
| 2026-10-25 | TV1-12 | fix | Tiêu đề trang màn 5, 6, 8, 9 cùng kiểu màn 2, 4 (22px, đậm 800; audit C10, chỉ CSS); E2E headings.spec mới; ui 0.2.28 | PR #94 | chờ review |
| 2026-10-25 | TV1-12 | fix | Màn 8 Cài đặt sau audit UI (impeccable): câu lỗi lúc Đăng xuất (vừa có dữ liệu chưa gửi) có ⚠ (C13); nút Đăng xuất khoá gắn dòng lý do bằng aria-describedby (C4, Could); E2E settings.spec +1 ca (2 tab) + assert; ui 0.2.27 | PR #93 | xong |
| 2026-10-25 | TV1-12 | fix | A2 sau critique UI (impeccable, K5): nút "Đổi Owner…" thành "Thêm Owner…" vì Owner cũ vẫn giữ quyền (chữ Dương duyệt 2026-10-24); E2E admin.spec đổi tên nút; design 0.5.50, ui 0.2.26 | PR #92 | xong |
| 2026-10-25 | TV1-12 | fix | Nền trang trắng (Dương chốt): `--paper` `#ffffff`, token ô chìm `--sunken` `#f5f3ef` cho gợi ý, mã khoá, toạ độ, bản gốc khi xung đột, menu Xuất, tiêu đề bảng quản trị; `theme-color` + manifest `theme_color` `#ffffff` thay `#0f766e` (audit C11); E2E builder.spec 1 ca; ui 0.2.25 | PR #91 | xong |
| 2026-10-25 | TV1-16 | fix | Trang quản trị A1, A2, A3 tải lần đầu lỗi (lỗi có mã, máy chủ lỗi, mất mạng) không còn kẹt "Đang tải…", chỉ còn dòng lỗi; E2E admin.spec 4 ca; tech-debt N14 (thứ tự kết quả khi Tìm lúc A3 đang tải); ui 0.2.24; sửa dấu ⏳ còn sót (#84, #88) | PR #90 | chờ review |
| 2026-10-25 | TV1-12 | fix | Màn 5 Builder sau audit/critique UI (impeccable): chọn hoặc thêm trường thì cuộn tới khối Thuộc tính, focus giữ ở nút, ▲▼/kéo thả không cuộn (critique K2); ← Quay lại khi không đủ quyền hoặc không tìm thấy biểu mẫu (audit C9); bỏ trống mã báo "Nhập mã biểu mẫu", ô Mã viền đỏ + aria-invalid, câu khi chưa có trường (critique K3); unit builder.test, E2E builder.spec; ui 0.2.23 | PR #89 | xong |
| 2026-10-25 | TV1-16 | feat | A3 Tài khoản (Could): tìm theo tên đăng nhập, Khoá (hỏi lại, nút đỏ), Cấp lại mật khẩu (hỏi lại, mật khẩu tạm hiện một lần ở hàng dưới dòng), Thu hồi phiên; `self_action` báo lỗi; E2E admin.spec 2 ca + sửa ca thanh trên; design 0.5.49, ui 0.2.22 | PR #88 | xong |
| 2026-10-25 | TV1-12 | fix | Màn 9 Tổ chức sau audit/critique UI (impeccable): gửi yêu cầu xong có dòng "Đã gửi yêu cầu" dưới nút (vùng status ẩn luôn có sẵn), khối "Yêu cầu của bạn" lên trên form (critique K1); "← Quay lại" đầu trang thay link cuối trang (K4); [Huỷ] đọc ra "Huỷ yêu cầu <tên>" (C5, Could); E2E orgs.spec; ui 0.2.21 | PR #87 | xong |
| 2026-10-24 | TV1-12 | fix | Màn 6 Thành viên sau audit/critique UI (impeccable): ô "Đổi vai trò…" chỉ để chọn, nút [Đổi] mới gửi (trước đó bấm mũi tên trên ô đang đóng là đổi vai trò luôn); "← Quay lại" đầu trang, có cả khi không đủ quyền; ⚠ ở câu lỗi; E2E members.spec (2 ca mới), api-errors.spec; ui 0.2.20 | PR #85 | xong |
| 2026-10-24 | TV1-04 | fix | Đổi thẳng địa chỉ giữa hai builder (vd. #/builder/form-a → #/builder/new) dựng builder từ form của địa chỉ cũ: A → new lưu thành version mới của A (POST id form-a, server v1 → v2), A → B hiện nội dung A dưới tiêu đề B. `useLiveQuery` trả kèm mã form đã đọc, lệch địa chỉ thì coi như đang tải; E2E builder.spec 1 ca (A → B, A → new, new → A, lưu form mới thì A vẫn v1), đỏ trên code cũ | PR #84 | xong |
| 2026-10-24 | TV1-16 | test | Sửa E2E chập chờn `admin.spec.ts` (CI đỏ ở #72, #78 ca "Phiên admin bị thu hồi giữa chừng"): `openAdmin` trả về khi 2 GET yêu cầu đang chờ còn dở, thu hồi phiên → 401 → về form đăng nhập → link Tổ chức mất. Nay chờ link "Yêu cầu (n)", hết "Đang tải…" và hết request `/api/admin/` đang dở (Set). Tái hiện trễ 1,5 s: cũ đỏ 2/2, mới xanh 2/2; ca thu hồi ×50 xanh; admin.spec ×4 × 3 lượt 108/108 | PR #82 | xong |
| 2026-10-24 | TV1-12 | fix | Sau thử máy #80: dải "Đang xem trước…" ở builder báo cho trình đọc màn hình qua vùng `role="status"` ẩn luôn có sẵn (trước đó chèn cùng chữ, có máy không đọc, góp ý #73), dải vàng bỏ role; E2E builder.spec; tech-debt N13 chưa thử iPhone thật (kèm kết quả giả lập Pixel 5); ui 0.2.19 | PR #81 | xong |
| 2026-10-24 | TV1-12 | feat | b2 giao diện theo thiết kế (p1–p8, sửa ▲▼, kiểm cuối) vào main: đặt số design 0.5.46, ui 0.2.18 thay nhãn "b2"; chưa thử máy thật, thử trên staging sau merge (Dương chốt C) | PR #80 (`feat/tv1-12-b2-giao-dien` → main) | xong |
| 2026-10-24 | TV1-12 | fix | b2 kiểm cuối: Đăng nhập hết phiên + mất mạng chỉ hiện dải "Cần kết nối mạng", có mạng lại thì báo hết phiên lại (góp ý #75); trang quản trị A1/A2 thao tác xong mà focus rơi về body thì về dòng kết quả (`useNoticeFocus`, góp ý #76); E2E api-errors.spec (1 ca), admin.spec (Duyệt, Xác nhận từ chối, Mở, Thêm làm Owner) | PR #79 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | fix | b2: ▲▼ ở dòng kề dòng đang chọn làm ô Thuộc tính trỏ sang trường khác (có từ trước) → hàm thuần `selectionAfterMove` + unit 4 ca; E2E builder.spec ▲ ở dòng kề; E2E tự cuộn p8 chờ hai khung hình rồi mới so scrollY (góp ý A #77) | PR #78 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | feat | b2 p8 kéo thả trường trong builder: tay nắm ⠿ 44×44 (chỉ tay nắm `touch-action: none`), Pointer Events không thư viện (`useFieldDrag`), dòng kéo có bóng, dòng khác trượt nhường chỗ, ô kẻ sọc chỗ thả, thả thì chọn dòng vừa kéo, bấm tại chỗ không làm gì, Esc/pointercancel huỷ, tự cuộn gần mép, giảm chuyển động không trượt; hàm thuần `moveFieldTo`, `dropIndex`, `shiftFor`, `slotTop` + unit; design §2 bỏ khỏi Won't, §4.1, §13; E2E builder.spec (3 ca) | PR #77 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | feat | b2 p7 trang quản trị: thẻ đăng nhập giữa màn hình, mất mạng/phiên hết nền vàng (kind `warn`), thanh trên dạng viên, dòng kết quả xanh/đỏ (`admin-notice`), bảng trong khối, ghi chú rỗng "—", A1 rỗng có biểu tượng; ô từ chối và Đổi Owner ở hàng mở rộng ngay dưới dòng (`request-expand-<id>`, `project-expand-<id>`, focus vào ô và về lại [Từ chối…]), trạng thái có biểu tượng, "Chưa có Owner" nghiêng nhạt; E2E admin.spec (đổi chỗ tìm 2 ca cũ, focus, aria-expanded, màu lỗi, 1 ca mất mạng) | PR #76 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | feat | b2 p6 đăng nhập + cài đặt: tab dạng công tắc, nút gửi rộng hết hàng, lỗi người dùng chữ đỏ, mất mạng (cả khi rớt lúc bấm, kind `offline`) và hết phiên nền vàng, khối bị chặn có viền, kết quả xuất lỗi chữ đỏ (cờ riêng, không so chữ); Cài đặt bốn khối, tên đăng nhập phông đều, thanh dung lượng `aria-hidden` (`usagePercent`), "Đã cài" dòng tích xanh, [Đăng xuất] rộng hết hàng + dòng vàng ngay dưới; E2E login.spec (1 ca), settings.spec (thanh, nút khoá) | PR #75 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | feat | b2 p5 thành viên + tổ chức: khối thêm người, dòng thành viên vòng chữ cái + nhãn vai trò màu, bỏ " · " (Đổi 5), [Thử lại] ngoài vùng alert; Tổ chức khối chào vàng, tên đăng nhập to, ẩn khối công khai khi chưa tải được, yêu cầu hai dòng có biểu tượng trạng thái (`requestStatusKind`); E2E members.spec, orgs.spec (2 ca), api-errors (Thử lại, khối công khai) | PR #74 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | feat | b2 p4 builder: ba khối (thông tin, trường, thuộc tính), dòng trường đang chọn vạch trái + nền vàng, ▲▼ 34×44 (góp ý #70), nhãn "Loại trường" nhìn thấy, Bắt buộc/Ẩn ô lớn, [Xoá trường] viền đỏ, gợi ý khung nét đứt; hàng [Xem trước] [Lưu bản mới] dính đáy; bật xem trước tự cuộn tới khung + dải "Đang xem trước…" (`role=status`), khung lỗi ngay trên hàng nút và tự cuộn tới khi lưu lỗi; E2E builder.spec (360 px, Xem trước) | PR #73 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-24 | TV1-12 | feat | b2 p3 điền phiếu + xung đột: đầu trang cùng màu thẻ form (`formTone`, `latestForms` thuần), hàng nút dính đáy, dấu * đỏ, ô lỗi viền đỏ, ô chọn nhiều lớn, ảnh lưới 3 cột nút × 36 px, GPS, dải chỉ đọc có [Xử lý], ẩn × và ô chụp khi chỉ đọc; xung đột ô lựa chọn lớn, bỏ câu "đã được gộp" khi 0 trường hoặc xoá vs sửa (`autoMergedNote`); [Xuất ▾] mất mạng thì đóng hẳn (góp ý #71); trường chọn nhiều là nhóm, không bọc nhãn (sửa lỗi nhãn lồng); E2E fill.spec (360 px, ô chọn nhiều, nhóm chọn nhiều), conflict.spec ca có ảnh không có nút bỏ ảnh, photo.spec (× 36 px), conflict.spec (2 ca), delete-conflict, export.spec | PR #72 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-23 | TV1-12 | feat | b2 p2 trang chủ: thẻ biểu mẫu 5 màu, nút [Xuất ▾] mở Xuất CSV / Xuất JSON (Esc, bấm ra ngoài đóng; đọc kèm tên form), ẩn bộ lọc khi chưa có phiếu, bộ lọc viên thuốc, dòng phiếu có biểu tượng trạng thái và bấm được cả hàng, khối Thành viên; E2E home.spec (3 ca), sửa E2E Xuất theo menu | PR #71 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-23 | TV1-12 | feat | b2 p1 nền giao diện: token màu theo bản thiết kế, kiểu nút/ô nhập/banner/hộp xác nhận, biểu tượng SVG tự vẽ, header có logo, bộ chọn tổ chức có ô chữ cái, dải cập nhật nền tối, trang trình duyệt không hỗ trợ; nút đang gửi chỉ vòng xoay (chữ phụ cho trình đọc màn hình, trừ Lấy vị trí); nút mở hộp xác nhận viền đỏ; E2E 360px, busy-note; E2E bộ chọn kiểm tên đọc ra + aria-current | PR #70 (vào nhánh gom `feat/tv1-12-b2-giao-dien`) | xong (vào nhánh gom) |
| 2026-10-23 | TV1-12 | feat | b1 trạng thái và chữ còn thiếu: trang chủ rỗng, "← Quay lại" ở Builder/Cài đặt, "Đang tải…" ở Tổ chức, báo lỗi GPS + chờ 30 s + "Đang lấy vị trí…" (trường GPS là nhóm), chữ phụ lúc đang gửi (`BusyNote`); E2E `gps-errors.spec.ts`, `ui-states.spec.ts`, ca đang gửi ở `api-errors.spec.ts`, unit `gps.test.ts`; tech-debt N10–N12; design 0.5.45, ui 0.2.17, requirements 0.3 | PR #69 | xong |
| 2026-10-22 | TV1-12 | fix | a3 lỗi lẻ: Xuất gặp mã lỗi không xử lý (vd. `404`) báo "Máy chủ đang lỗi, thử lại sau" thay vì "Xuất thất bại (mã N)" (design §8); E2E `api-errors.spec.ts` ca 404, `account.spec.ts` kiểm `export-note` "Đã tải 1 file." và ca không còn phiếu; ui.md 0.2.16 màn hình 1 bỏ câu "màn hình 9 chưa có" | PR #68 | xong |
| 2026-10-22 | TV1-19 | ops | Phần 3: bật sao lưu hằng ngày trên staging theo `deploy.md`: `UPLOAD_DIR` ra `~/survey-data/uploads` (0 ảnh, sửa unit bằng `sed`), timer `survey-backup` 03:00 giờ VN, chạy thử đạt (0.1 MB), kéo bản đầu về máy; `deploy.md` ghi kết quả + cách `sed`; N2 → Đã trả | PR #67 | xong |
| 2026-10-22 | TV1-19 | ops | Phần 2: diễn tập quay lại bản trước trên staging (8d93233 → f5dba4f → 8d93233), 19 s / 21 s; QS5 có số đo, `deploy.md` 2a thêm vòng chờ health và `git switch main`; N3 → Đã trả; design 0.5.43 | PR #64 | xong |
| 2026-10-22 | TV1-19 | docs | Phần 1: gỡ dòng IP tĩnh khỏi bảng máy trong `deploy.md` (giữ `azureuser`, tên miền) | PR #63 | xong |
| 2026-10-22 | TV1-12 | feat | a2: Thành viên, Tổ chức, builder lưu form, Xuất báo "Máy chủ đang lỗi, thử lại sau" khi 5xx (`ServerError`, `apiFailureText`); 401 về Đăng nhập kèm "Phiên đăng nhập hết hạn, đăng nhập lại" (N5); bỏ nhãn 🆕/🕘 ui.md (N4); server từ chối thêm tài khoản bị khoá (404); E2E `api-errors.spec.ts`; design 0.5.42, ui 0.2.15, requirements 0.2 | PR #62 | xong |
| 2026-10-22 | — | docs | Chia việc chưa ai nhận theo MVP: ticket TV1-19, TV2-18, TV2-19, TV3-13…TV3-16 (dòng Mức MoSCoW); TV1-12 chuyển tài liệu người dùng sang TV3-16, rà khả năng tiếp cận sang TV3-15; tech-debt trỏ ticket; design 0.5.41 §1; team-plan lộ trình tuần 8, thứ tự cắt | PR #61 | xong |
| 2026-10-22 | — | docs | Chỉnh tài liệu theo slide Lecture 01–05: design 0.5.37–0.5.39 (ghi lại chỗ cũ, vấn đề/giả định/MoSCoW, mâu thuẫn, kịch bản chất lượng, 3 góc nhìn kiến trúc, sở hữu dữ liệu); thêm requirements.md, tech-debt.md; deploy rollback; quy trình team-plan | PR #59 | xong |
| 2026-10-19 | TV1-12 | fix | Phần a1: mọi `window.confirm` → hộp trong app `ConfirmDialog` (Đăng xuất, đổi vai trò/rút, Tải lại, Xoá khỏi máy) + E2E đổi theo, ca Esc; hộp Xoá phiếu đóng khi phiếu thành xung đột (E2E); chữ "…và Owner…"; Xuất JSON khi bị từ chối báo kết quả; docs chữ cũ | PR #58 | xong |
| 2026-10-19 | TV1-07 | feat | Cài đặt hiện tên đăng nhập thay mã người dùng (ADR 0003); `accountUsername` dùng chung với màn hình Tổ chức (máy cũ chưa có username → userId) + unit; E2E `settings.spec.ts` đổi testid, thêm ca user cũ | PR #57 | xong |
| 2026-10-19 | TV1-16 | feat | Phần 2: A1 duyệt/từ chối (lý do bắt buộc), A2 khoá/mở + Đổi Owner, "Yêu cầu (n)"; lỗi API admin (401/403 về đăng nhập, 5xx, mất mạng); denylist SW khớp `/admin`; E2E Q10 đủ; deploy.md Caddyfile có khối `/admin/*` | PR #56 | xong |
| 2026-10-19 | TV1-16 | feat | Phần 1: khung trang quản trị `/admin/` (Vite hai trang, đăng nhập admin bằng `sessionStorage`, tài khoản thường bị từ chối, Đăng xuất; precache và manifest không có trang admin); E2E Q10 một phần | PR #55 | xong |
| 2026-10-19 | TV1-15 | feat | Màn hình Tổ chức (danh bạ, mở tổ chức mới, yêu cầu của mình, Huỷ), trang chủ khi chưa thuộc tổ chức nào, "Tổ chức khác…" ở bộ chọn; E2E Q8, M3 | PR #54 | xong |
| 2026-10-19 | TV1-14 | feat | Màn hình Đăng nhập / Tạo tài khoản thay màn hình nhập mã; kiểm form ở `loginForm.ts` + unit; Xuất JSON khi bị từ chối đổi tài khoản; E2E U7, Q11 qua màn hình mới | PR #53 | xong |
| 2026-10-19 | — | test | E2E T10 chờ cả form của hai dự án về máy rồi mới offline (vòng đồng bộ tải phiếu trước form), hết chập chờn khi chạy cả bộ | PR #52 | xong |
| 2026-10-17 | — | fix | Vòng đồng bộ: `syncNow()` gọi lúc đang chạy thì chạy thêm đúng một vòng (`coalesce.ts` + unit), bỏ `syncAfterChange`; sửa E2E O8 kẹt "Chờ đồng bộ" (trước 5/30 hỏng, sau 30/30) | PR #46, design §5.3 | xong |
| 2026-10-17 | TV1-17 | feat | Phần 2: phiếu trên máy lưu `createdBy`, `createdByName` theo server; màn hình xung đột hiện tên người sửa; surveyor không thấy "Xoá phiếu" ở phiếu người khác tạo (`canDeleteRecord` + unit); E2E `record-owner.spec.ts`, `conflict.spec` kiểm tên | PR #45, design §5.7, §6.2 | xong |
| 2026-10-17 | TV1-17 | feat | Phần 1: `ServerRecord` thêm `createdBy`, `createdByName`, `updatedByName`, lịch sử thêm `updatedByName`; server ghép tên từ `users` lúc đọc (pull, PUT, 409, history); integration `recordNames.test.ts`; thêm mục ticket TV1-17 | PR #44, design §6.2 | xong |
| 2026-10-17 | TV1-11 | test | E2E O2 (mở app đã cài khi offline từ đầu, 10 phiếu), O4 (đóng tab khi còn op) trong `offline-install.spec.ts`; T6 (được thêm vào dự án mới), T10 (offline đổi qua lại hai dự án) trong `projects.spec.ts`; không sửa code app | PR #43, design §10.1 | xong |
| 2026-10-17 | TV1-13 | feat | Hộp xác nhận xoá phiếu trong app (`ConfirmDialog`, `<dialog>` + Esc = Huỷ) thay `window.confirm`, giữ câu chữ §5.7; E2E O7 bấm nút trong hộp thoại (thêm Esc), `conflict.spec` đổi cách bấm xoá | PR #42 | xong |
| 2026-10-17 | TV1-08 | feat | Phần 2: màn hình Thành viên (thêm, đổi vai trò, rút, tên và công khai tổ chức cho Owner), thêm `GET P/settings`, Owner thấy Sửa form; E2E members.spec | PR #39 | xong |
| 2026-10-17 | TV1-08 | feat | Phần 1: API `P/members` (thêm bằng tên đăng nhập, đổi vai trò, rút, `last_owner`, `admin_account`) và `PATCH P/settings`; test M1, M2, A6, A7, Q9, D2 | PR #38 | xong |
| 2026-10-16 | TV1-10 | feat | Phần 2: Xuất/Nhập form JSON trong builder (nhập nạp vào builder thành form mới), form mới trùng mã báo "Mã biểu mẫu đã có trong dự án", `parseSaveFormRequest` chuyển sang shared; unit `formFile.test.ts`, `builder.test.ts`; E2E `form-import-export.spec.ts` | PR #33, design §4.1, §8 | xong |
| 2026-10-16 | TV1-10 | feat | Phần 1: trường ẩn không hiện ở phiếu mới, có giá trị thì hiện chỉ đọc; vòng đồng bộ tải bản form phiếu đang dùng mà máy chưa có, trang điền phiếu báo "Cần kết nối để mở phiếu này"; trường ẩn sai định dạng mở cho sửa; unit `formDisplay.test.ts`, E2E `form-version.spec.ts` | PR #32, design §4.1, §5.3, §8 | xong |
| 2026-10-14 | TV1-07 | feat | Phần 2b bổ sung: Đăng xuất xoá cache runtime `me`, `forms` của SW, giữ precache; tên cache dùng chung `swCaches.ts`; E2E trong `settings.spec.ts` | PR #28, design §4.7 | xong |
| 2026-10-14 | TV1-07 | feat | Phần 2b: màn hình "Trình duyệt không được hỗ trợ" khi thiếu API bắt buộc, `storage.persist()` sau khi lưu phiếu, hướng dẫn cài ở Cài đặt; unit + E2E | PR #28, design §4.2, §11.1 | xong |
| 2026-10-14 | TV1-07 | feat | Phần 2a: SW `prompt` + dải "Có phiên bản mới" (hỏi khi đang nhập phiếu), icon PNG/`apple-touch-icon`, runtime cache theo dự án, `/admin/` không qua SW; E2E `update.spec.ts` | PR #27, design §4.3 | xong |
| 2026-10-13 | TV1-04 | fix | Gọn UI sau khi thử staging: màu link, header 360px, builder bấm cả dòng/▲▼/gợi ý, "← Quay lại" ở trang điền phiếu, câu hướng dẫn Cài đặt theo ngữ cảnh; E2E `fill.spec.ts` | PR #26 | xong |
| 2026-10-13 | TV1-03 | fix | Mã form được có dấu `-`: form mẫu `household-survey` trước đây không lưu được bản mới từ builder; mã trường giữ luật cũ; test shared + server | PR #25 | xong |
| 2026-10-13 | TV1-04 | feat | Form builder `#/builder/<id>`, `#/builder/new`: 7 loại trường, lên/xuống, mã gợi ý từ nhãn, ẩn/xoá trường mới, xem trước, lưu bản mới qua `saveForm`; E2E `builder.spec.ts` | PR #24 | xong |
| 2026-10-13 | TV1-06 | feat | Bộ chọn dự án (vai trò, số đếm, "Đã rời", đổi offline ≤ 1 s), bỏ mặc định `demo-yte`, màn hình chưa có dự án, banner bị rút có Xuất JSON/Xoá khỏi máy; E2E `project-switcher.spec.ts`, T7 đủ | PR #23 | xong |
| 2026-10-12 | TV1-03 | feat | `validateFormSchema` trong `shared/` (id trường/form, option, so với bản trước) + 20 unit test; `POST P/forms` chỉ giám sát viên, version tự tăng trong transaction, `invalid_body`/`invalid_form`; 15 integration test gồm A3; thêm `SaveFormRequest`, design 0.4.14 | PR #19 | xong |
| 2026-10-12 | TV1-07 | feat | Phần 1: trang Cài đặt `#/settings` (tên, `userId`, dung lượng), Đăng xuất chỉ khi mọi dự án không còn dữ liệu chưa gửi, chạy trong Web Lock đồng bộ; lưu `me.user` vào `field-survey-account`; phác ui.md màn hình 8; E2E `settings.spec.ts`, unit `formatBytes` | PR #20 | xong |
| 2026-10-12 | TV1-05 | feat | Phiếu thiếu/sai lưu thành nháp, không tạo op, lỗi hiện dưới từng trường; engine giữ nháp sau push và pull không ghi đè nháp; E2E O5 | PR #17 | xong |
| 2026-10-12 | TV1-02 | fix | Nút trên iPhone trống chữ (Safari dùng màu chữ mặc định trùng nền trắng): đặt `color: inherit` cho `button` | PR #18 | xong |
| 2026-10-12 | TV1-01 | test | Cả 3 người cài app staging (Dương, Hoàng Android; Đại iPhone), tắt mạng mở lại vẫn chạy; iOS: icon chữ cái (thiếu PNG), nút "Tiếp tục" trống chữ | `feat/tv1-01-staging` | xong |
| 2026-10-12 | TV1-01 | feat | Staging HTTPS trên Azure + Caddy chạy `main`; `docs/deploy.md`, `scripts/deploy.sh` (sao lưu CSDL trước khi khởi động lại, kiểm `__test` 404). AI soạn tài liệu theo uỷ quyền của Dương | PR #12 | xong |
| 2026-10-11 | TV2-01, TV2-02, TV2-03 | review | Review nhánh lõi @7c5417a: typecheck, 109 test, 5 E2E xanh; SQL đều lọc `project_id`, `projectId` chỉ từ đường dẫn; 3 góp ý nhỏ (idempotency, `form_version`, `formId`) | `feat/tv2-multi-tenancy-core` | xong |
| 2026-10-10 | TV1-05 | feat | `validateRecord` trong `shared/` theo bảng §4.1 (7 loại trường, sai kiểu, ngày không tồn tại) + 45 unit test; thêm `FieldDef.hidden` | PR #7 | chờ review |
| 2026-10-10 | TV1-02 | feat | Màn hình nhập mã (stub): `auth.ts` get/set/clearToken trên bảng `meta`, chặn app khi chưa có mã, báo cần mạng khi offline; E2E `login.spec.ts`, `e2e/helpers.ts` `login()` | PR #6 | chờ review |
| 2026-10-10 | — | docs | Thêm ticket xoá phiếu TV2-13, TV1-13 và ca O7, O8; đưa bước ghi worklog vào CLAUDE.md, vibe-coding, mẫu PR | nhánh `docs/worklog-process` | chờ review |
| 2026-10-10 | — | docs | Chuyển P1, P2, P3, P5, P6, P8 sang "Đã chốt"; bỏ nhãn chờ chốt; design lên 0.4.1 | 702a666, PR #3 | xong |
| 2026-10-10 | — | quyết định | Nhóm chốt P1, P2, P3, P5, P6, P8 theo đề xuất | design §14 | xong |
| 2026-10-09 | — | docs | design lên 0.4: lấp chỗ hở spec (§3, §4.1, §4.7, §4.8, §5.7, §6.2, §7, §10.1); thêm `docs/ui.md`; thống nhất tên nhánh | bf2b577, PR #3 | xong |
| 2026-10-09 | — | quyết định | Chốt P4 (luật validate phiếu) và P7 (danh sách phiếu nhóm theo form, có bộ lọc) | design §14 | xong |
