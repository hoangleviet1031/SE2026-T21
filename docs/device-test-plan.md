# Kế hoạch kiểm thử trên điện thoại thật và offline nhiều ngày

- **Phiên bản:** 0.3 (2026-12-24)
- **Người viết:** Dương (TV1, Product)
- **Trạng thái:** đã chạy S1–S6 trên một máy Android (A1) và máy tính (P1) ngày 2026-12-11, kết quả ở mục 8. Chưa chạy: S7, D1–D5, phần xoá-sửa của S6. Không có iPhone cho đợt này (N13), không có máy Android thứ hai.
- **Liên quan:** [design.md §11.1, §13](design.md) (thiết bị hỗ trợ, rủi ro iOS), [tech-debt.md](tech-debt.md) N13 (chưa thử iPhone), [user-test.md](user-test.md) (thử với người ngoài nhóm), [test-report.md](test-report.md) (test tự động), [deploy.md](deploy.md) (staging).

Test tự động (Playwright trên Chromium giả lập) chứng minh logic đúng. Chúng **không** chứng minh được: Safari/iOS giữ dữ liệu, camera và GPS thật, safe-area, VoiceOver, hệ điều hành đóng tab nền, offline nhiều ngày. Đó là phần của file này. design §1 gọi đây là giả định rủi ro nhất ("điện thoại giữ được dữ liệu trong trình duyệt nhiều ngày khi offline").

## 1. Bằng chứng đã có (đừng làm lại, đừng nâng cấp thành "đã kiểm")

| Điều đã có | Nguồn | Chưa chứng minh |
|---|---|---|
| Android thật (Hoàng) và iPhone thật (Đại) cài, mở từ icon, chế độ máy bay vẫn mở, báo "Cần kết nối mạng…" khi chưa đăng nhập; icon PNG và chế độ app riêng trên iPhone đạt (2026-10-12, 2026-10-16) | worklog, `duong-luu-tru` TV1-01, TV1-07 | Lưu phiếu offline, ảnh, GPS, đồng bộ lại |
| Dương thử staging trên Android thật 2026-10-25 (bản 2885598): tạo phiếu, nhãn "Đã đồng bộ" | tiến độ 2026-10-25 | Offline, ảnh, GPS, nhiều ngày; chỉ một thiết bị |
| Giả lập Pixel 5 (Chromium, chạm thật qua CDP): kéo tay nắm, cuộn, CPU chậm 4× | tech-debt N13 | Safari, ngón tay thật |
| E2E offline O1–O8, xung đột C1–C8, retry R1–R6, ảnh, GPS (giả lập quyền), lưu trữ | `client/e2e/`, test-report | Thiết bị thật |

Test E2E hiện có phủ phần logic của các nội dung bên dưới; ca thiết bị thật **bổ sung**, không thay: `offline.spec.ts`, `offline-install.spec.ts`, `draft.spec.ts`, `photo.spec.ts`, `gps-offline.spec.ts`, `gps-errors.spec.ts`, `storage.spec.ts`, `conflict.spec.ts`, `retry.spec.ts`, `upload.spec.ts`, `typing-buffer.spec.ts`, `settings.spec.ts`, `wipe-data.spec.ts`, `perf/network.spec.ts`. Mỗi ca dưới đây ghi test tự động tương ứng để người thử biết chỗ nào chỉ máy thật mới kiểm được.

## 2. Phạm vi và nguyên tắc

- **Trong phạm vi:** hành vi **đã có trong spec** (design §4–§5, §11, §13). Không thêm tính năng. Lỗi tìm được: sửa bằng PR nếu thuộc MVP, không thì ghi tech-debt.
- **Dữ liệu và tài khoản riêng:** một tổ chức thử và tài khoản thử, dữ liệu bịa. Không dùng `demo-yte`, `demo-nongnghiep`, không dùng tài khoản thật của ai. Tạo tổ chức/thành viên trên staging là đổi dữ liệu staging: **dừng hỏi Dương trước**.
- **Không xoá hay làm hỏng staging/production:** ca xoá dữ liệu trình duyệt (D4) chỉ làm trên **thiết bị thử và tài khoản thử**, sau khi xuất JSON; không bao giờ trên máy có phiếu thật.
- **Không tự tuyên bố đã thử.** Chỉ ghi "Đạt" khi người thử thấy tận mắt trên thiết bị ghi ở cột Thiết bị, kèm ngày giờ, bản app (commit staging) và ảnh chụp màn hình khi có. Ca chưa chạy ghi "Chưa thử".
- Mỗi ca ghi **bản app**: `/api/health` hoặc trang Cài đặt cho biết commit; ghi lại để biết kết quả thuộc bản nào.

## 3. Thiết bị

Đợt này không có iPhone (N13); lần thử duy nhất trên iPhone là Đại cài app và mở lại khi mất mạng ở TV1-01 (2026-10-12). Cần mượn; chưa mượn được thì cột iPhone giữ "Chưa thử" và **không suy ra từ Android**.

| Mã | Thiết bị | Hệ điều hành / trình duyệt | Vai trò | Có sẵn? |
|---|---|---|---|---|
| A1 | Android tầm trung, ưu tiên 3 GB RAM (thiết bị tham chiếu design §11.1) | Chrome ≥ 120, cài PWA | Thiết bị chính | Dương, Hoàng (điền khi chọn máy) |
| A2 | Android thứ hai (cho ca hai thiết bị) | Chrome ≥ 120 | Máy thứ hai | Điền |
| I1 | iPhone | Safari ≥ 16.4, **đã Thêm vào Màn hình chính** | Thiết bị iOS chính; ghi cả bản iOS | Không có; cần mượn |
| I2 | iPhone, **chỉ mở trong tab Safari, không cài** | Safari | Ca đối chứng rủi ro 7 ngày (D5) | Cùng máy I1, hồ sơ riêng, hoặc máy khác |
| P1 | Máy tính (giám sát viên) | Chrome/Edge ≥ 120 | Sửa phiếu từ máy khác, xem kết quả đồng bộ | Dương |

Mỗi thiết bị ghi trước khi thử: hãng/kiểu, phiên bản hệ điều hành, phiên bản trình duyệt, dung lượng trống, chế độ tiết kiệm pin, ngôn ngữ, đã cho phép máy ảnh và vị trí chưa.

## 4. Chuẩn bị (người điều phối)

- [ ] Staging đang chạy `main` (`/api/health` 200; [deploy.md](deploy.md)). Ghi commit.
- [ ] Tổ chức thử, tài khoản thử: một **điều tra viên** cho mỗi thiết bị điện thoại, một **giám sát viên** trên P1. (Đổi dữ liệu staging: hỏi Dương.)
- [ ] Biểu mẫu thử có đủ loại trường: văn bản, số, ngày (bắt buộc), chọn một, nhiều lựa chọn, **ảnh**, **vị trí**.
- [ ] Hạn mức đăng ký: tối đa 5 tài khoản mới mỗi IP trong 60 phút.
- [ ] Mỗi thiết bị đã cài app theo [user-guide.md §1.1](user-guide.md#11-cài-ứng-dụng-lên-điện-thoại) và đăng nhập khi có mạng.
- [ ] Bảng ghi (mục 8) in hoặc mở sẵn. Chuẩn bị sẵn nơi lưu ảnh chụp màn hình.
- [ ] Nhớ giờ bắt đầu nhóm ca dài ngày (mục 6): ngày 0 là giờ tắt mạng.

## 5. Ca kiểm thử ngắn (một buổi, có mặt người thử)

Cột "Máy": A = Android, I = iPhone đã cài, I2 = iPhone không cài. Chữ nút lấy từ [user-guide.md](user-guide.md) và [ui.md](ui.md); sai chữ thì ghi vào "Quan sát" chứ không đoán.

### S1. Cài đặt PWA

| | |
|---|---|
| **Máy** | A1, I1 (và I2 để so) |
| **Thao tác** | Mở địa chỉ staging có mạng. Android: menu ⋮ → "Cài đặt ứng dụng"/"Thêm vào màn hình chính". iPhone: Safari → Chia sẻ → "Thêm vào màn hình chính". Mở từ icon. Vào **Cài đặt** xem mục "Cài lên màn hình chính". |
| **Mong đợi** | Icon của app đúng (nền xanh, ba vạch, chấm vàng; không phải chữ cái đầu mặc định), app mở **không có thanh địa chỉ** (standalone). Trang Cài đặt ghi "Đã cài lên màn hình chính." Tab Safari thường (I2) hiện hướng dẫn cài. |
| **Quan sát** | Tên dưới icon ("Khảo sát thực địa" hay bị cắt), icon bị bo/viền lạ, thanh trạng thái hệ thống chồng lên nội dung, hướng dẫn trong app có đúng với máy này. |
| **Đạt** | Mở từ icon ở chế độ riêng, trang Cài đặt nhận ra đã cài. **Không đạt** nếu còn thanh địa chỉ, hoặc trang Cài đặt báo sai. |
| **Có test tự động** | `offline-install.spec.ts`, `settings.spec.ts` (giả lập); icon/standalone chỉ máy thật |

### S2. Safe-area và responsive

| | |
|---|---|
| **Máy** | A1, I1 (iPhone có tai thỏ/Dynamic Island và thanh home), nếu có thêm máy màn hình nhỏ ≤ 360 px |
| **Thao tác** | Xoay dọc rồi ngang. Mở trang chủ, trang điền phiếu dài, ngăn kéo menu, hộp xác nhận xoá. Cuộn tới đáy trang điền phiếu. Mở bàn phím ở ô cuối. |
| **Mong đợi** | Hàng nút dính đáy (`.actionbar`) không bị thanh home đè; đáy ngăn kéo cách thanh home (`env(safe-area-inset-bottom)`); nội dung không nằm dưới tai thỏ; ô đang gõ không bị bàn phím che; không cuộn ngang. Nút ≥ 44 px bấm được bằng ngón cái. |
| **Quan sát** | Nút bị cắt hoặc bị thanh home che, khoảng trắng lạ ở đáy, nhảy bố cục khi bàn phím mở/đóng, chữ tràn, `viewport` bị zoom khi chạm ô nhập (iOS zoom khi chữ < 16 px). Chụp ảnh từng màn. |
| **Đạt** | Mọi nút và ô nhập thấy được và bấm được ở cả hai hướng. **Không đạt** nếu có nút bị che hoặc phải cuộn ngang. |
| **Có test tự động** | `ui-states.spec.ts` (360 px, giả lập); safe-area và bàn phím chỉ máy thật (**N13**) |

### S3. Camera và GPS

| | |
|---|---|
| **Máy** | A1, I1 |
| **Thao tác** | Mở phiếu mới, bấm "+ Chụp ảnh" (lần đầu: hệ điều hành hỏi quyền máy ảnh), chụp 1 ảnh, rồi chọn ảnh có sẵn. Bấm "Lấy vị trí" (lần đầu hỏi quyền vị trí), thử ngoài trời và trong nhà. Thử **từ chối quyền** rồi bấm lại. |
| **Mong đợi** | Mở máy ảnh sau (`capture="environment"`), ảnh hiện xem trước, ảnh được nén. "Đang lấy vị trí…" rồi hiện toạ độ và độ chính xác; quá 30 giây thì báo hết thời gian; từ chối quyền thì có câu báo nói cách mở lại quyền, không treo vô hạn. |
| **Quan sát** | iOS ở chế độ standalone hỏi quyền lại mỗi lần mở app; ảnh xoay sai chiều (EXIF); ảnh lớn gây app tải lại; GPS sai vị trí; nút "Lấy vị trí" bấm hai lần. |
| **Đạt** | Chụp được ảnh đúng chiều, có toạ độ hoặc câu báo lỗi rõ. **Không đạt** nếu app treo, mất dữ liệu đã gõ, hoặc ảnh sai chiều. |
| **Có test tự động** | `photo.spec.ts`, `gps-errors.spec.ts`, `gps-offline.spec.ts` (giả quyền, ảnh giả); camera và độ chính xác GPS thật chỉ máy thật |

### S4. Lưu phiếu offline ngắn, đóng/mở lại

| | |
|---|---|
| **Máy** | A1, I1 |
| **Thao tác** | Có mạng đăng nhập, mở biểu mẫu để app có form trên máy. Bật chế độ máy bay (kiểm cả biểu tượng Wi-Fi/dữ liệu tắt). Tạo 3 phiếu: 1 đủ ảnh + vị trí, 1 thiếu trường bắt buộc (phải thành **Nháp**), 1 đủ. Vuốt đóng app (kill), mở lại từ icon, vẫn máy bay. Khoá máy 10 phút, mở lại. |
| **Mong đợi** | Cả 3 phiếu còn, nhãn đúng ("Chờ đồng bộ" và "Nháp"), ảnh còn. Phiếu nháp không có op (không gửi). Trang chủ hiện số phiếu chưa gửi. Mở app khi offline không hiện lỗi trắng trang. |
| **Quan sát** | Mất chữ đang gõ lúc app bị hệ điều hành đóng giữa chừng (bộ đệm gõ, `typing-buffer`); phiếu mất sau kill; app phải đăng nhập lại; trang trắng khi mở offline lần đầu sau khi cập nhật. |
| **Đạt** | Cả 3 phiếu và ảnh còn nguyên sau kill và khoá máy. **Không đạt** nếu mất bất kỳ phiếu hoặc ảnh nào (**mức Chặn**, vi phạm bất biến 1). |
| **Có test tự động** | `offline.spec.ts`, `draft.spec.ts`, `typing-buffer.spec.ts` (đóng trang trong Chromium, không phải kill hệ điều hành) |

### S5. Đồng bộ khi có lại mạng

| | |
|---|---|
| **Máy** | A1, I1 |
| **Thao tác** | Tiếp S4: tắt máy bay, **để app mở** ở trang chủ. Quan sát nhãn. Làm lại một lần nữa với app **đóng**, mở lại sau khi có mạng (iOS không có Background Sync, §13). Rồi cắt mạng giữa lúc đang gửi ảnh (bật máy bay ngay sau khi bấm Đồng bộ). |
| **Mong đợi** | Phiếu chuyển "Chờ đồng bộ" → "Đã đồng bộ" (kèm tải ảnh), nháp **không** bị gửi. Trên P1 giám sát viên thấy đủ phiếu và ảnh. Cắt mạng giữa chừng: không báo "Đã đồng bộ" khi chưa xong, ảnh tiếp tục tải khi có mạng lại, không có phiếu trùng. iPhone: chỉ đồng bộ khi mở app, nhãn nói rõ. |
| **Quan sát** | Nhãn kẹt "Đang đồng bộ"; phiếu nhân đôi trên P1; ảnh thiếu; câu báo lỗi đồng bộ (N30) có hiện đúng; nút thử lại. |
| **Đạt** | Server có đúng 2 phiếu (phiếu nháp ở lại máy), mỗi phiếu một bản, ảnh khớp (mở ảnh trên P1). **Không đạt** nếu thiếu, trùng, hoặc nhãn "Đã đồng bộ" sai sự thật. |
| **Có test tự động** | `offline.spec.ts`, `retry.spec.ts`, `upload.spec.ts`, `sync-errors.spec.ts`, `perf/network.spec.ts` (mạng chậm giả lập) |

### S6. Hai thiết bị cùng sửa một phiếu (xung đột)

| | |
|---|---|
| **Máy** | A1 + A2 (hoặc A1 + I1; ghi rõ) |
| **Thao tác** | Phiếu P đã "Đã đồng bộ" trên cả hai máy. Cả hai bật máy bay. Máy 1 sửa trường "Số thành viên" thành 4, máy 2 sửa **cùng trường** thành 6 và "Nguồn nước" khác. Máy 1 có mạng, đồng bộ xong; rồi máy 2 có mạng, đồng bộ. Lặp lại một lần với máy 2 **xoá** phiếu trong khi máy 1 sửa. |
| **Mong đợi** | Máy 2 thấy màn hình xung đột, trường khác nhau hiện cả hai giá trị, trường sửa khác nhau tự gộp; **app không tự chọn hộ** (bất biến 1). Người dùng chọn giá trị, lưu, phiếu thành "Đã đồng bộ"; máy 1 sau khi đồng bộ thấy giá trị cuối. Xoá vs sửa: hỏi giữ hay xoá. |
| **Quan sát** | Hiểu được ai sửa gì; dữ liệu của máy nào bị ghi đè lặng lẽ; xung đột lặp lại sau khi giải quyết; phiếu `conflict` bị khoá đúng. |
| **Đạt** | Không mất sửa đổi nào mà người dùng không chọn bỏ; giá trị cuối trên cả hai máy và P1 giống nhau. |
| **Có test tự động** | `conflict.spec.ts`, `delete-conflict.spec.ts`, `shared` unit `threeWayMerge` (hai context trình duyệt, không phải hai máy) |

### S7. Giao diện tối và trợ năng (làm kèm, nếu có thời gian)

Dark mode theo hệ thống ([requirements.md](requirements.md) US-16), chữ lớn theo cài đặt hệ điều hành (Dynamic Type/cỡ chữ Android), **VoiceOver** đọc dải "Đang xem trước…" ở builder (nợ N13) và TalkBack. Ghi cái nào chạy được, cái nào không. Đây là phần của N13; rà trợ năng chính thức là TV3-15, không thay thế.

## 6. Ca offline nhiều ngày (D1–D5)

Mục đích: kiểm giả định rủi ro nhất. Nên làm với **một Android (A1) và một iPhone đã cài (I1)**, thêm **I2 không cài** làm ca đối chứng. Đây là ca **chạy theo lịch**, không phải một buổi.

Thiết lập chung (ngày 0): thiết bị đã cài, đăng nhập, mở biểu mẫu khi có mạng. Tạo **N = 5 phiếu** (1 nháp, 1 có 2 ảnh + vị trí, 3 thường) và ghi vào bảng ghi: tên chủ hộ bịa, số ảnh, giờ. **Xuất JSON** toàn bộ phiếu chưa đồng bộ làm bản đối chiếu lưu ở máy khác. Bật chế độ máy bay (hoặc tắt Wi-Fi và dữ liệu) và **ghi giờ**. Không gỡ app, không xoá dữ liệu, không "tối ưu" pin.

| Ca | Mô tả | Thao tác trong những ngày offline | Kiểm | Mong đợi | Đạt / không đạt |
|---|---|---|---|---|---|
| **D1** | Offline 24 giờ | Dùng bình thường: mở app mỗi vài giờ, thêm 1 phiếu, sửa 1 phiếu | Sau 24 giờ: đầu trang có cảnh báo phiếu tồn lâu (design §5.2, §8) không; phiếu còn đủ | Cảnh báo hiện từ 24 giờ, đúng chữ; không phiếu nào mất | Đạt nếu đủ N và cảnh báo hiện. Mất 1 phiếu = **Chặn** |
| **D2** | Offline 2–3 ngày, **có mở app mỗi ngày** | Mở app mỗi ngày 1–2 lần, không đụng gì | Ngày 2–3: đủ phiếu và ảnh; ảnh còn mở được; dung lượng ở Cài đặt không báo mất; thử sửa 1 phiếu | Dữ liệu còn nguyên; app vẫn mở offline được | Đạt nếu 100% phiếu, ảnh khớp bản xuất JSON |
| **D3** | Offline 2–3 ngày, **không mở app** (đóng hẳn, kill) | Không mở app suốt 2–3 ngày, vẫn máy bay. Để máy khoá, dùng bình thường các app khác | Ngày 3: mở lại từ icon, vẫn offline: phiếu, ảnh còn không; rồi bật mạng, đồng bộ | Dữ liệu còn nguyên; đồng bộ xong "Đã đồng bộ", server có đủ | Đạt nếu khớp. Với iPhone ghi riêng, đây là ca có rủi ro cao nhất |
| **D4** | **Khôi phục sau mất dữ liệu cục bộ** (chỉ trên máy thử, tài khoản thử, sau khi **đã đồng bộ** hoặc đã **xuất JSON**) | Cố ý xoá dữ liệu trang (Android: Cài đặt → Ứng dụng → Chrome/app → Xoá dữ liệu; iPhone: Cài đặt → Safari → Nâng cao → Dữ liệu trang web). Mở lại, đăng nhập, đồng bộ | Phiếu **đã lên server** về lại máy; phiếu chưa gửi (nếu cố ý để lại) **mất và được cảnh báo** như spec nói; bản xuất JSON còn để đối chiếu | Phiếu đã đồng bộ về đủ; ảnh tải về khi mở phiếu | Đạt nếu phiếu đã đồng bộ về đủ. Không dùng ca này để "chứng minh" bảo vệ dữ liệu chưa gửi (spec nhận là mất, §13) |
| **D5** | **iPhone không cài (I2), 7 ngày không mở** | Chỉ mở trong tab Safari, tạo 2 phiếu offline, không mở lại trang 7+ ngày | Ngày 8: mở lại: phiếu còn không | **Chưa có tiên đoán chắc**; ghi nguyên văn. Kết quả "mất" xác nhận rủi ro §13 và lý do bắt buộc cài; "còn" thì ghi iOS/phiên bản, không kết luận chung | Chỉ ghi quan sát, **không có tiêu chí đạt**; nó kiểm rủi ro đã biết chứ không kiểm tính năng |

Ghi thêm cho D1–D3: có dùng pin/tiết kiệm pin không, hệ điều hành có khởi động lại không, có cập nhật hệ điều hành, và **`storage.persist()` được cấp hay không** (iOS < 17 không có; Cài đặt có hiện dung lượng, không hiện persist, nên ghi "không rõ" nếu không đo được; **không** thêm UI để kiểm, ngoài phạm vi).

**Lịch gợi ý (chỉ tính nếu có thiết bị):** ngày 0 thiết lập; ngày 1 D1; ngày 3 D2/D3 xong, đồng bộ; ngày 7–8 D5. Chạy D2 và D3 **song song trên hai máy khác nhau** (hoặc D2 trên A1, D3 trên I1) để tiết kiệm ngày. Mốc thi 28/12/2026 là hạn chót: bắt đầu muộn nhất khoảng 19/12 để D3 kịp; D5 (7 ngày) chỉ kịp nếu bắt đầu trước ~19/12.

## 7. Rủi ro khi thử và cách giữ an toàn

- **Mất dữ liệu thật:** chỉ dùng tài khoản và máy thử. Luôn xuất JSON trước ca D3, D4, D5.
- **Staging:** mọi phiếu thử ở tổ chức thử; xong thì báo Dương quyết định có xoá không (không tự xoá).
- **Nhiễu:** đừng cập nhật app giữa ca (deploy tự động mỗi 2 phút khi `main` đổi, [deploy.md](deploy.md)); nếu staging deploy giữa D1–D5, ghi commit trước và sau. Dải "Có phiên bản mới" không bấm "Cập nhật" trong ca dài ngày trừ khi ca yêu cầu, để không đổi biến số.
- **Hạn mức đăng ký** 5 tài khoản/IP/giờ khi chuẩn bị.
- **Ca iPhone:** chưa có thiết bị thì **không** ghi kết quả; N13 vẫn mở.

## 8. Cách ghi nhận kết quả và lỗi

Mỗi ca một dòng; sao chép bảng cho từng thiết bị. Ca chưa chạy ghi "Chưa thử".

**Buổi 2026-12-11** (người thử: Dương; staging, tổ chức thử "Thử offline O2", form `thu_o2` gồm Tên chủ hộ bắt buộc, Ảnh nhà, Vị trí; điện thoại đăng nhập `thu.dt1211` vai điều tra viên, máy tính P1 Windows 11 + Chrome đăng nhập `thu.gs1211` vai Owner). Không có máy Android thứ hai nên S6 dùng P1 làm máy thứ hai. Số phiếu, ảnh và lịch sử sửa kiểm lại bằng truy vấn chỉ đọc CSDL staging. Ảnh chụp màn hình lưu ở máy Dương, không commit.

| Ca | Thiết bị (mã, kiểu, OS, trình duyệt) | Bản app (commit) | Ngày giờ bắt đầu → kết thúc | Kết quả (Đạt / Không đạt / Chưa thử) | Quan sát (nguyên văn nếu người thử nói) | Mức (Chặn / Khó chịu / Nhỏ) | Bằng chứng (ảnh, ghi chú, file xuất JSON) |
|---|---|---|---|---|---|---|---|
| S1 | A1 Xiaomi 11T, Android 14 (HyperOS 1.0.17), Chrome 159 | `5c4f228` | 2026-12-11 tối | Đạt | Cài bằng menu Chrome; tên dưới icon "Khảo sát" không bị cắt; mở từ icon không có thanh địa chỉ; Cài đặt ghi "Đã cài lên màn hình chính." | | Ảnh icon, ảnh trang Cài đặt |
| S2 | A1 Xiaomi 11T, Android 14 (HyperOS 1.0.17), Chrome 159 | `5c4f228` | 2026-12-11 tối | Đạt | Dọc, ngang, bàn phím mở ở ô Tên chủ hộ, menu: "không có chỗ nào bị che, không cuộn ngang" | | Người thử báo, không chụp ảnh |
| S3 | A1 Xiaomi 11T, Android 14 (HyperOS 1.0.17), Chrome 159 | `5c4f228` | 2026-12-11 tối | Đạt | Máy ảnh chụp được, ảnh đúng chiều, có toạ độ (±32 m, có mạng), chữ đang gõ không mất. Phần từ chối quyền vị trí: chưa ghi được câu báo | | Phiếu 6be0c119 trên server: toạ độ + 1 ảnh JPEG 46 KB |
| S4 | A1 Xiaomi 11T, Android 14 (HyperOS 1.0.17), Chrome 159 | `5c4f228` | 2026-12-11 tối | Đạt | Chế độ máy bay: 3 phiếu (2 Chờ đồng bộ, 1 Nháp); sau khi vuốt tắt app, mở lại từ icon và khoá máy 10 phút vẫn đủ 3 phiếu, ảnh còn, không phải đăng nhập lại | | Người thử báo |
| S5 | A1 Xiaomi 11T, Android 14 (HyperOS 1.0.17), Chrome 159 + P1 | `5c4f228` | 2026-12-11 tối | Đạt | App mở khi có mạng lại: 2 phiếu lên, nháp ở lại máy; P1 thấy phiếu và ảnh. App đóng khi có mạng lại ("Thử 5a"): lên khi mở app. Cắt mạng ngay sau khi bấm Đồng bộ (làm 4 lần, 4 phiếu "Thử s5b"): đều lên "Đã đồng bộ" | | Server: 7 phiếu của `thu.dt1211`, mỗi phiếu một bản, số ảnh trong phiếu = số ảnh trên server (16–47 KB mỗi ảnh) |
| S6 | A1 Xiaomi 11T, Android 14 (HyperOS 1.0.17), Chrome 159 + P1 (thay A2) | `5c4f228` | 2026-12-11 22:29 → 22:30 | Đạt | Hai máy offline cùng sửa Tên chủ hộ; điện thoại đồng bộ trước, P1 thấy xung đột, chọn giá trị rồi lưu. Phần một máy xoá, máy kia sửa: chưa thử | | Lịch sử phiếu 38c3787a: v1 "Thử s4" → v2 bản điện thoại → v3 bản P1 chọn |
| S7 | | | | Chưa thử | | | |
| D1–D5 | | | | Chưa thử | | | |

Mức lỗi dùng như [user-test.md §6](user-test.md#6-phiếu-ghi-mỗi-nhiệm-vụ-một-dòng): **Chặn** (mất dữ liệu, hoặc không dùng tiếp được), **Khó chịu**, **Nhỏ**.

**Khi gặp lỗi:**
1. Chụp màn hình toàn bộ (giữ thanh trạng thái), ghi giờ và việc vừa làm.
2. Nếu có thể, mở **Cài đặt** ghi bản app và dung lượng.
3. **Mất dữ liệu hoặc nhãn "Đã đồng bộ" sai**: dừng ca, không bấm thêm, xuất JSON nếu còn, báo Dương ngay.
4. Câu "Trình duyệt không được hỗ trợ" kèm tên API: chụp và ghi vào dòng.
5. Sau buổi: mỗi lỗi Chặn/Khó chịu → PR sửa (nếu trong MVP, design §1) hoặc dòng mới ở [tech-debt.md](tech-debt.md), kèm mã ca. Kết quả iPhone cập nhật N13; kết quả D1–D5 cập nhật design §1 "Giả định rủi ro nhất" và test-report §1.

## 9. Việc người điều phối cần chốt trước khi chạy

1. Thiết bị nào thật sự có (A1, A2, I1, I2)? Chưa có iPhone thì bỏ các dòng I và giữ N13.
2. Ngày bắt đầu ca dài ngày (xem lịch gợi ý ở mục 6).
3. Cho phép đổi dữ liệu staging (tổ chức thử, tài khoản thử).

## Lịch sử

| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| 0.1 | 2026-12-05 | Bản đầu: thiết bị, 7 ca ngắn (S1–S7), 5 ca offline nhiều ngày (D1–D5), mẫu ghi. Chưa chạy ca nào |
| 0.2 | 2026-12-11 | Chạy S1–S6 trên A1 (Xiaomi 11T) và P1, đều đạt (mục 8). S1 mong đợi icon sửa theo icon thật (trước ghi chữ "K"). Chưa chạy S7, D1–D5 |
| 0.3 | 2026-12-24 | §3 nói rõ lần thử iPhone ở TV1-01, thiết bị I1 hiện không có. Không chạy thêm ca nào |
