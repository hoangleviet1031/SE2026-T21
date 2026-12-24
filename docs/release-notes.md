# Ghi chú phát hành

Những gì đã lên staging (https://se2026-t21.koreacentral.cloudapp.azure.com), gom theo đợt. Mỗi PR merge vào `main` có CI xanh thì tự lên staging sau khoảng 2 phút (từ 2026-11-18, [deploy.md](deploy.md) "Tự deploy"), nên nhóm không đánh số phiên bản ứng dụng: bản đang chạy là commit `main` mới nhất đã qua CI, ghi ở `~/.local/state/survey-deploy/deployed-sha` trên máy staging. Chi tiết hành vi ở [design.md](design.md), cách dùng ở [user-guide.md](user-guide.md), số test ở [test-report.md](test-report.md).

Người giữ: Dương (vai Product & Release, [team-plan.md](team-plan.md)). Thêm một dòng vào đợt mới nhất khi merge PR đổi thứ người dùng thấy hoặc đổi cách vận hành.

## Bản hiện tại

- **Ghi tới commit:** `0894885` (2026-12-10, PR #194), design 0.5.116. Bản chốt nộp cuối kỳ; từ commit này tới nay không đổi code.
- **Nợ kỹ thuật còn mở** ([tech-debt.md](tech-debt.md)): N13, bản cuối chưa thử trên iPhone thật vì không có máy; N38, CORS mở cho mọi origin; N39, pull chưa trả `hasMore`. N38 và N39 mức Thấp, không ảnh hưởng dữ liệu.
- **Đã thử trên điện thoại Android thật** (2026-12-11, Xiaomi 11T, Chrome 159, staging `5c4f228`): ca S1–S6 của [device-test-plan.md](device-test-plan.md) đều đạt, không có lỗi mới ([test-report.md](test-report.md) §7). Chưa thử: S7, các ca offline nhiều ngày D1–D5.
- **Nhóm quyết không làm trong đồ án** (Dương chốt 2026-12-11): thử với người dùng thật ([user-test.md](user-test.md)); dịch vụ cảnh báo từ ngoài khi server chết ([deploy.md](deploy.md) "Việc chưa làm").

## Giới hạn đã biết

- Ngoài phạm vi MVP (design §1 "Ngoài phạm vi"): không SSO, không email (quên mật khẩu, mời qua email), không logic điều kiện hay nhóm lặp trong form, không báo cáo/biểu đồ, không cộng tác thời gian thực, không app native, một máy một tài khoản.
- Dữ liệu trên máy (IndexedDB) không mã hoá; Đăng xuất và Xoá dữ liệu trên máy bị chặn khi còn dữ liệu chưa gửi (design §9, §4.2, §4.7).
- Đồng bộ 100 phiếu không ảnh qua Slow 3G giả lập mất 71,2 s (chỉ tiêu nới từ 10 s lên ≤ 90 s, [perf.md](perf.md)); chưa đo trên mạng thật.
- Lịch sử sửa, Thành viên, Dự án, Xuất, lưu form, Đổi mật khẩu cần mạng; các màn còn lại dùng offline.

## Các đợt

### Đợt 5 – trả nợ và vận hành (2026-12-05 → 2026-12-10)

- Gửi song song tối đa 3 phiếu: 100 phiếu Slow 3G từ 207,7 s xuống 71,2 s (N35, #173). Ảnh mới bỏ bước hỏi chunk đã có (N36, #172).
- Lỗi vòng đồng bộ được phân loại và báo cho người dùng thay vì chỉ ghi console (N30, #167).
- Trang chủ nhiều biểu mẫu có "Xem tất cả", ô tìm tên phiếu, lọc theo biểu mẫu (#175, #176); giám sát viên lọc phiếu theo người tạo (N6, #181).
- Xuất GeoJSON và xuất theo khoảng ngày (Could, ngoài MVP; #177, #178).
- Trang quản trị: Mở khoá và Xoá tài khoản đã khoá (#186, #188).
- Sửa: địa chỉ cũ của phiếu đã xoá báo đã xoá (N24, #184); tên người đã rời dự án ghi "(đã rời dự án)" (N37, #185); nút Dọn ảnh dọn cả ảnh chưa gửi mồ côi (N27, #187).
- Server: giới hạn thân JSON hạ từ 2 MB xuống 512 KB (N31, #189); lưu ảnh bằng I/O bất đồng bộ, ghép chunk qua file tạm (N32, #190); lịch dọn bắt lỗi từng tác vụ, không làm sập server (N29, #166).
- Vận hành: sao lưu mã hoá ra Azure Blob ngoài máy ảo, đã diễn tập khôi phục (N9, #168, #171); kéo bản sao lưu về máy khác 2 tuần một lần (#182).
- Tài liệu: kịch bản thử người dùng thật (#169), kế hoạch thử điện thoại thật (#170), hướng dẫn sử dụng cập nhật (#179, #191); ghi chú phát hành, rà tài liệu cuối kỳ, báo cáo kiểm thử chạy lại theo commit cuối (#192–#194).

### Đợt 4 – tự deploy và đo đạc (2026-11-14 → 2026-11-24)

- Staging tự deploy commit `main` có CI xanh (#146).
- Cài đặt: Dọn ảnh đã tải lên (#141), Xoá dữ liệu trên máy (#142), giao diện tối và chọn Theo máy / Sáng / Tối (#143, #144, #149).
- Danh sách phiếu vẽ theo trang, nút Xem thêm (N33, #159); Lưu khi phiếu đổi ở nền thì gộp theo trường, không ghi đè (N34, #157).
- Lỗi lạ phía server trả JSON `internal_error` thay vì HTML (N28, #155); form phải có ít nhất một trường không ẩn (N15, #165).
- Đo §11.2: mở app offline, lưu phiếu, 2.000 phiếu cuộn mượt, đồng bộ qua mạng chậm (#151, #160, #164); thử đột biến lõi 25/25 (#153); kiểm ranh giới kiến trúc bằng test (#158).

### Đợt 3 – tính năng thêm, mức Could (2026-10-26 → 2026-11-13)

- Menu điều hướng (#97), tự đổi mật khẩu (#98, #99).
- Màn điền phiếu: tự lưu chữ đang gõ (#114, #115), nhân bản phiếu (#126), gợi ý giá trị đã nhập (#137), Lịch sử sửa (#139), xem ảnh do máy khác chụp (#122).
- Builder: nhân bản trường (#129), tóm tắt thay đổi khi lưu bản mới (#131), tự lưu phần đang sửa (#136, #138), mẫu form có sẵn (#140).
- Thành viên: thêm nhiều người một lần (#121); nút Sao chép, Chia sẻ tên đăng nhập (#120).
- Cài đặt: Dữ liệu trên máy (#130), cảnh báo bộ nhớ gần đầy (#133).
- Khả năng tiếp cận theo bản rà TV3-15 (#104, #106–#112, #116, #117).

### Đợt 2 – đủ MVP và giao diện (2026-10-16 → 2026-10-25)

- Xung đột theo trường, xoá vs sửa (#34, #41, #47); xoá phiếu (#35, #42); xuất CSV, JSON (#48).
- Tài khoản tự tạo, tổ chức, yêu cầu mở tổ chức, trang quản trị (#36, #49–#51, #53–#56, #88).
- Thành viên (#38, #39); tên người tạo/sửa (#44, #45); ảnh tải theo chunk, hàng đợi upload (#30, #31, #37).
- Giao diện theo bản thiết kế cho mọi màn (#70–#80); kéo thả trường trong builder (#77).
- Vận hành: sao lưu hằng ngày (#66, #67), diễn tập quay lại bản trước (#64).

### Đợt 1 – khung offline (2026-10-08 → 2026-10-15)

- Staging Azure + Caddy, `deploy.sh` (#12).
- Form builder, form có phiên bản (#19, #24); validate phiếu, nháp (#7, #17).
- Outbox, backoff, idempotency, đồng bộ nhiều dự án (#11, #13–#16).
- Service worker, dải "Có phiên bản mới", kiểm tra trình duyệt, `storage.persist()` (#27, #28); Cài đặt và Đăng xuất (#20).

## Lịch sử thay đổi

| Bản | Ngày | Thay đổi |
|---|---|---|
| 0.1 | 2026-12-10 | Bản đầu: gom các PR #1–#191 theo đợt, giới hạn đã biết |
| 0.2 | 2026-12-10 | Ghi tới commit 4bf661c (PR #192) |
| 0.3 | 2026-12-11 | Bản chốt cuối kỳ: ghi tới commit 0894885 (PR #194), việc nhóm quyết không làm |
| 0.4 | 2026-12-11 | Thay dòng "Chưa làm" bằng kết quả thử trên Android thật (S1–S6 đạt) |
| 0.5 | 2026-12-24 | Nợ còn mở thêm N38, N39 (thấy khi rà tài liệu, không đổi code) |
