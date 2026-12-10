# Phác thảo giao diện

- **Phiên bản:** 0.2.74 (2026-12-10): A3 tài khoản đã khoá có thêm nút [Xoá] viền đỏ, hỏi lại nút đỏ; không xoá được thì báo lý do (Could, ngoài MVP; design §4.9, §7). 0.2.73 (2026-12-09): màn hình 8 nút [Dọn ảnh đã tải lên] dọn thêm ảnh chưa gửi đã bỏ khỏi phiếu hoặc của phiếu đã xoá (quá một giờ), hộp xác nhận ghi riêng số ảnh chưa gửi (nợ N27; design §4.2, §5.6). 0.2.72 (2026-12-09): A3 tài khoản đã khoá có nút [Mở khoá] (Could, ngoài MVP; design §4.9, §7). 0.2.71 (2026-12-09): màn hình 2 ghi "Người tạo: <tên> (đã rời dự án)" khi người tạo không còn trong danh sách thành viên đã tải ở màn hình 6 (nợ N37; design §6.2). 0.2.70 (2026-12-08): màn hình 4 mở địa chỉ cũ của phiếu đã rời máy báo "Phiếu này đã bị xoá khỏi máy." thay vì form trống (nợ N24; design §5.7). 0.2.69 (2026-12-08): màn hình 2 giám sát viên và Owner thấy "Người tạo: <tên>" trên dòng phiếu và ô "Người tạo: Tất cả" (Could, TV2-18; design §4.8). 0.2.68 (2026-12-07): màn hình 2 menu [Xuất ▾] có hai ô "Từ ngày", "Đến ngày" lọc theo ngày sửa cuối, báo "Ngày bắt đầu phải trước hoặc bằng ngày kết thúc" khi đảo ngày (Could, ngoài MVP, Dương duyệt 2026-12-07; design §4.6). 0.2.67 (2026-12-07): màn hình 2 nút [Xuất ▾] thêm lựa chọn [Xuất GeoJSON] (Could, ngoài MVP, Dương duyệt 2026-12-07; design §4.6). 0.2.66 (2026-12-06): màn hình 2 từ 3 biểu mẫu có ô "Tìm tên…" và ô "Biểu mẫu: Tất cả" trên bộ lọc trạng thái (Could, ngoài MVP, Dương duyệt nháp 2026-12-06; design §4.8). 0.2.65 (2026-12-06): màn hình 2 từ 3 biểu mẫu chỉ hiện 2 thẻ + "Xem tất cả (N) →", thêm màn hình 2b "Tất cả biểu mẫu" `#/forms` (Could, ngoài MVP, Dương duyệt 2026-12-06; design §4.8). 0.2.64 (2026-11-24): màn hình 5 bấm [Lưu bản mới] khi form chưa có trường nào thì khung lỗi báo "⚠ Biểu mẫu chưa có trường nào", ẩn hết trường thì "⚠ Biểu mẫu cần ít nhất một trường không ẩn", không gửi (tech-debt N15, design §4.1). 0.2.63 (2026-11-22): màn hình 2 nhóm phiếu nhiều hơn 200 chỉ hiện 200 phiếu mới nhất, cuối nhóm có nút [Xem thêm phiếu] (rộng hết danh sách, trình đọc màn hình đọc kèm tiêu đề nhóm), bấm hiện thêm 200; số trong tiêu đề nhóm vẫn đếm đủ (tech-debt N33, Dương duyệt chữ 2026-11-22). 0.2.62 (2026-11-21): màn hình 4 bấm Lưu mà phiếu vừa bị sửa ở nơi khác và có trường cả hai cùng sửa thì chưa lưu, dải `typing-kept` mở đầu "Chưa lưu. Phiếu vừa được sửa ở nơi khác, trường sau giữ bản mới. Nhập lại nếu cần rồi bấm Lưu:" (tech-debt N34, Dương duyệt câu chữ 2026-11-21). 0.2.61 (2026-11-19): màn hình 8 có khối "Giao diện" chọn Theo máy / Sáng / Tối, đổi ngay, nhớ trên máy; trang quản trị theo cùng lựa chọn (Could, cắt được, Dương duyệt 2026-11-19, A chốt câu chữ thay Dương). 0.2.60 (2026-11-18): màn hình 5 "Biểu mẫu mới" chuyển sang `#/builder` (không tham số), `#/builder/new` là sửa form mã `new`; không có form đó thì "Không tìm thấy biểu mẫu." như mã không có khác; không có chữ mới (tech-debt N26, A duyệt thay Dương 2026-11-18). 0.2.59 (2026-11-16): giao diện tối theo hệ điều hành, bảng màu tối ở mục "Hệ thống thiết kế"; ngưỡng tương phản ghi đúng 4,5:1 có test (Could, cắt được, Dương duyệt 2026-11-16, A chốt bảng màu thay Dương). 0.2.58 (2026-11-16): màn hình 8 khối cuối có nút [Xoá dữ liệu trên máy] trên [Đăng xuất], kèm hộp xác nhận và dòng kết quả; vẫn đăng nhập; dòng lý do khi khoá dùng chung với Đăng xuất, đuôi câu đổi thành "Đồng bộ xong mới xoá dữ liệu hoặc đăng xuất được." (design §4.2, §9; tech-debt N27 phần 1, A chốt câu chữ thay Dương 2026-11-16). 0.2.57 (2026-11-14): màn hình 8 khối Dung lượng có nút [Dọn ảnh đã tải lên] kèm hộp xác nhận và dòng kết quả; câu cảnh báo gần đầy trỏ tới nút này; trình duyệt không có `storage.estimate` vẫn có khối (tech-debt N23, Must, A chốt câu chữ thay Dương 2026-11-14). 0.2.56 (2026-11-13): màn hình 5 "Biểu mẫu mới" có khối "Bắt đầu từ mẫu" (ô chọn + [Dùng mẫu]) trên khối Tiêu đề; builder đã có gì thì hỏi trước khi thay (Could, cắt được, Dương duyệt 2026-11-13, A chốt câu chữ thay Dương). 0.2.55 (2026-11-13): màn hình 4 có nút [Lịch sử sửa] ở phiếu đã lên server, khối mở ngay dưới nút: ai sửa, lúc nào, trường nào đổi; cần mạng (Could, cắt được, Dương duyệt 2026-11-13, A chốt câu chữ thay Dương). 0.2.54 (2026-11-12): màn hình 5 đang sửa mà form lên bản mới thì có dải báo kèm [Đóng] (câu như dải sau khi khôi phục, bỏ "Đã khôi phục."); chưa sửa gì thì nạp bản mới, không báo (tech-debt N25, A chốt câu chữ thay Dương). 0.2.53 (2026-11-12): màn hình 4 ô chữ gợi ý giá trị đã nhập ở phiếu khác cùng form bằng `<datalist>` của trình duyệt, không có chữ mới (Could, cắt được, Dương duyệt 2026-11-12). 0.2.52 (2026-11-12): màn hình 5 tự lưu phần đang sửa; mở lại builder có dải "Có phần đang sửa chưa lưu (…)" [Khôi phục] [Bỏ], form đã lên bản mới thì sau khi khôi phục có dải báo kèm [Đóng]; "← Quay lại" giữ phần đang sửa (Could, cắt được, Dương duyệt 2026-11-12, A chốt câu chữ thay Dương). 0.2.51 (2026-11-11): màn hình 8 đã dùng từ 80% hạn mức bộ nhớ thì khối Dung lượng có dòng "⚠ Bộ nhớ gần đầy …" nền vàng (Could, cắt được, A chốt câu chữ thay Dương 2026-11-11). 0.2.50 (2026-11-10): màn hình 5 sửa form đã có rồi bấm [Lưu bản mới] thì hộp hỏi lại nêu bản mới khác bản đang dùng thế nào, [Huỷ] [Lưu] (Could, cắt được, A chốt câu chữ thay Dương 2026-11-10). 0.2.49 (2026-11-08): màn hình 8 có khối "Dữ liệu trên máy" (số biểu mẫu, thay đổi chờ gửi của tổ chức đang chọn; Could, cắt được); sketch dòng logout-blocked sửa theo chữ thật "Còn dữ liệu chưa gửi ở dự án …". 0.2.48 (2026-11-07): màn hình 5 có nút [Nhân bản trường] ở khối Thuộc tính, con trỏ vào ô Nhãn của bản sao (Could, cắt được). 0.2.47 (2026-11-05): màn hình 4 có nút [Nhân bản phiếu] và dải bản sao (Could, cắt được). 0.2.46 (2026-11-04): màn hình 4 mở lại phiếu đã xoá thì form khoá, dải "Phiếu này đã bị xoá nên không sửa được nữa.", không có [Lưu], [Xoá phiếu] (sửa lỗi, không ticket). 0.2.45 (2026-11-04): màn hình 6 đã có danh sách mà tải lại lỗi thì giữ form, phần đang nhập và danh sách cũ, câu lỗi kèm [Thử lại] nằm ngay trên danh sách (sửa lỗi, không ticket). 0.2.44 (2026-11-03): màn hình 4 ô ảnh chưa có trên máy tự tải về, có câu báo khi không tải được, chỉ có × khi đã có ảnh (Must, Dương duyệt). 0.2.43 (2026-11-03): màn hình 6 ô thêm người nhận cả danh sách, có bảng kết quả từng tên, hỏi lại khi thêm nhiều Owner (Could, phiên review AI chốt câu chữ thay Dương theo uỷ quyền 2026-11-02). 0.2.42 (2026-11-02): màn hình 8, 9 có [Sao chép] [Chia sẻ] dưới tên đăng nhập; màn hình 2 hàng tổ chức đang chọn hiện vai trò ở dòng thứ hai (Could, phiên review AI chốt câu chữ thay Dương theo uỷ quyền 2026-11-02). 0.2.41 (2026-11-01): màn hình 5 nút ▲▼ có tên kèm nhãn trường cho trình đọc màn hình; A1–A3 ô tên đầu dòng là header dòng, nhìn không đổi (TV1-12, A duyệt thay Dương 2026-11-01). 0.2.40 (2026-11-01): màn hình 1 hai tab theo mẫu tab của WAI-ARIA (phím ←/→/Home/End, chỉ tab đang chọn trong thứ tự Tab) và câu lỗi gắn với ô cho trình đọc màn hình, giao diện không đổi (TV1-12, A duyệt thay Dương 2026-11-01). 0.2.39 (2026-10-30): màn hình 2 có dải "Phiếu đang nhập dở, chưa lưu" dẫn về phiếu mới gõ dở (Could, Dương chốt 2026-10-30). 0.2.38 (2026-10-30): màn hình 4 tự giữ chữ đang gõ, mở lại phiếu hỏi [Khôi phục] / [Bỏ]; dải cập nhật đổi câu hỏi khi đang ở màn hình 4 (Could, Dương chốt 2026-10-30). 0.2.37 (2026-10-30): ngăn kéo menu mở thì phần trang phía sau có `inert`, màn hình rộng lên ≥ 1024px thì ngăn kéo đóng (tech-debt N22, Dương chốt 2026-10-30). 0.2.36 (2026-10-30): mục menu đang ở có thêm vạch trái đậm và chữ đậm, không chỉ nền vàng (tech-debt N20, Dương chốt 2026-10-30). 0.2.35 (2026-10-29): ngăn kéo menu giữ con trỏ có code, bỏ câu "chưa giữ" và cách rời trang "Tab ra nội dung phía sau rồi bấm" (tech-debt N19, Dương chốt 2026-10-29). 0.2.34 (2026-10-29): ô nhập đang có con trỏ viền đen + quầng vàng, ô đang báo lỗi giữ viền đỏ; ô "+ Chụp ảnh" có vòng đen quanh cả ô như ô đánh dấu (tech-debt N16, N17, Dương chốt 2026-10-29). 0.2.33 (2026-10-29): màn hình 2 chia phiếu theo form trong mục "Phiếu đã nhập", nhóm cuối "Biểu mẫu chưa có trên máy", tiêu đề phiếu theo design §4.8 và giờ sửa cuối (tech-debt N10, N11; dạng giờ và chữ nhóm cuối Dương duyệt 2026-10-29). 0.2.32 (2026-10-29): ngăn kéo menu giữ con trỏ khi mở (TV3-15 rà khả năng tiếp cận, design §11.3, §14; chưa có code, tech-debt N19). 0.2.31 (2026-10-26): màn hình 8 thêm khối Đổi mật khẩu, ba ô chỉ mở khi bấm [Đổi mật khẩu…] (design §4.7, Dương chốt 2026-10-26). 0.2.30 (2026-10-26): menu điều hướng (☰ trên điện thoại, thanh bên trên máy tính) ở màn hình 2, 6, 8, 9 thay nút [Cài đặt] trên header và khối Thành viên cuối trang chủ; header rộng hết màn ở mọi màn hình (TV1-12, Dương chốt 2026-10-26). 0.2.29 (2026-10-25): màn hình 4 có nhãn trạng thái đầu trang, phiếu Lỗi có câu lỗi, [Thử lại], [Xuất JSON phiếu này] ngay trên trang (tech-debt N12). 0.2.28 (2026-10-25): tiêu đề trang màn hình 5, 6, 8, 9 cùng kiểu với màn hình 2, 4 (TV1-12, sau audit UI). 0.2.27 (2026-10-25): màn hình 8 câu lỗi lúc Đăng xuất có ⚠, nút Đăng xuất khoá đọc kèm lý do (TV1-12, sau audit UI). 0.2.26 (2026-10-25): trang quản trị A2 nút "Đổi Owner…" đổi thành "Thêm Owner…" vì Owner cũ vẫn giữ quyền (TV1-12, sau critique UI). 0.2.25 (2026-10-25): nền trang trắng thay nền giấy, ô chìm có màu riêng, `theme-color` trắng (TV1-12, Dương chốt; gộp audit C11). 0.2.24 (2026-10-25): trang quản trị A1, A2, A3 tải danh sách lần đầu lỗi thì chỉ còn dòng lỗi, không kẹt "Đang tải…" (TV1-16). 0.2.23 (2026-10-25): màn hình 5 chọn hoặc thêm trường thì cuộn tới khối Thuộc tính, câu khi chưa có trường, bỏ trống mã báo "Nhập mã biểu mẫu" và ô Mã viền đỏ, "← Quay lại" khi không mở được builder (TV1-12, sau audit/critique UI). 0.2.22 (2026-10-25): trang quản trị A3 Tài khoản có code (TV1-16): bảng như A1/A2, ô tìm + [Tìm], Khoá và Cấp lại mật khẩu hỏi lại, mật khẩu tạm ở hàng ngay dưới dòng. 0.2.21 (2026-10-25): màn hình 9 gửi yêu cầu xong có dòng "Đã gửi yêu cầu" dưới nút, khối "Yêu cầu của bạn" lên trên form, "← Quay lại" ở đầu trang thay "← Về danh sách phiếu" ở cuối, [Huỷ] đọc ra kèm tên tổ chức (TV1-12, sau audit/critique UI). 0.2.20 (2026-10-24): màn hình 6 ô "Đổi vai trò…" chỉ để chọn, bấm [Đổi] mới gửi; "← Quay lại" ở đầu trang thay "← Về danh sách phiếu" ở cuối, có cả khi không đủ quyền; câu lỗi có ⚠ (TV1-12, sau audit/critique UI). 0.2.19 (2026-10-24): màn hình 5 báo "Đang xem trước…" cho trình đọc màn hình qua vùng status ẩn luôn có sẵn (TV1-12, sau thử máy #80). 0.2.18 (2026-10-24): mục "Hệ thống thiết kế"; header có logo và biểu tượng; nút đang gửi chỉ có vòng xoay, chữ phụ chỉ cho trình đọc màn hình (trừ Lấy vị trí); nút trong trang mở hộp xác nhận có viền đỏ; dải cập nhật nền tối (TV1-12 b2 p1); màn hình 2 thẻ biểu mẫu, nút [Xuất ▾], ẩn bộ lọc khi chưa có phiếu, cả dòng phiếu bấm được (TV1-12 b2 p2); màn hình 3 thẻ trường và ô lựa chọn lớn, màn hình 4 đầu trang cùng màu thẻ form, hàng nút dính đáy, ô chọn nhiều, ảnh, GPS theo thiết kế (TV1-12 b2 p3); màn hình 5 ba khối, ▲▼ hẹp, hàng nút dính đáy, dải "Đang xem trước…" (TV1-12 b2 p4); màn hình 6, 9 theo thiết kế, tên và vai trò / trạng thái hai dòng bỏ " · " (TV1-12 b2 p5); màn hình 1 tab dạng công tắc, mất mạng và hết phiên nền vàng, khối bị chặn; màn hình 8 bốn khối, thanh dung lượng, dòng "Đã cài" có dấu tích (TV1-12 b2 p6); trang quản trị A0–A2 theo thiết kế, ô từ chối và ô Đổi Owner ở hàng ngay dưới dòng, ghi chú rỗng hiện "—" (TV1-12 b2 p7); màn hình 5 kéo thả bằng tay nắm ⠿ (TV1-12 b2 p8), ▲ ▼ giữ đúng dòng đang chọn (TV1-12 b2); màn hình 1 hết phiên mà mất mạng chỉ hiện một dải, A1/A2 con trỏ về dòng kết quả sau thao tác (TV1-12 b2). 0.2.17 (2026-10-23): trạng thái "đang gửi" dùng chung; màn hình 2 câu rỗng, màn hình 4 câu lỗi GPS, màn hình 5 và 8 có "← Quay lại", màn hình 9 "Đang tải…" (TV1-12 b1). 0.2.16 (2026-10-22): màn hình 1 bỏ câu cũ "màn hình 9 chưa có", ghi cách code đang làm khi chưa thuộc tổ chức nào (TV1-12 a3). 0.2.15 (2026-10-22): bỏ nhãn 🆕/🕘 của phần đã có code (màn hình 5, 7, trang quản trị A1–A2; tech-debt N4); màn hình 1 báo hết phiên khi bị `401`, màn hình 6 câu lỗi máy chủ và nút Thử lại (TV1-12 a2). 0.2.14 (2026-10-19): mọi hộp hỏi xác nhận là hộp trong app, Xuất JSON khi bị từ chối đổi tài khoản báo kết quả (TV1-12 a1). 0.2.13 (2026-10-19): màn hình 9 Tổ chức có code, mục "Tổ chức khác…" ở màn hình 2 (TV1-15). 0.2.12 (2026-10-19): màn hình 1 Đăng nhập / Tạo tài khoản có code, bỏ bản nhập mã (TV1-14). 0.2.11 (2026-10-17): màn hình 3 hiện tên người sửa, màn hình 4 ẩn [Xoá phiếu] với surveyor ở phiếu người khác tạo (TV1-17). 0.2.10 (2026-10-17): màn hình 4 ghi hộp xác nhận xoá phiếu trong app (TV1-13). 0.2.9 (2026-10-17): màn hình 6 Thành viên có code (TV1-08 phần 2), ghi cách code đang làm; nút Thành viên ở màn hình 2 hiện cho cả owner. 0.2.8 (2026-10-16): màn hình 5 ghi chỗ đặt và cách chạy [Xuất form] [Nhập form] (TV1-10 phần 2). 0.2.7 (2026-10-16): màn hình 4 ghi cách hiện trường ẩn và khi máy thiếu bản form của phiếu (TV1-10 phần 1). 0.2.6 (2026-10-14): màn hình 8 thêm mục "Cài lên màn hình chính", Đăng xuất xoá cả cache SW; thêm màn hình "Trình duyệt không được hỗ trợ" (TV1-07 phần 2b). 0.2.5 (2026-10-14): dải "Có phiên bản mới" dùng chung mọi màn hình (TV1-07 phần 2a). 0.2.4 (2026-10-13): gọn giao diện sau khi thử staging (header 360px, nút quay lại màn hình 4, câu hướng dẫn màn hình 8, builder). 0.2.3 (2026-10-13): màn hình 5 ghi cách code đang làm (TV1-04). 0.2.2 (2026-10-13): màn hình 2 ghi chỗ đặt bộ chọn dự án và màn hình chưa có dự án (TV1-06). 0.2.1 (2026-10-12): phác màn hình 8 Cài đặt (TV1-07 phần 1). 0.2 (2026-10-12): theo [ADR 0003](adr/0003-accounts-and-owner-role.md). Nhãn 🆕/🕘 cùng nghĩa với design.md (🆕 bản mới chưa có code, 🕘 bản đang chạy). Nhóm sửa theo thảo luận UI; chỗ nào khác với [design.md](design.md) thì design.md đúng.
- **Ràng buộc chung:** một cột, chạy tốt ở bề ngang 360px (client/CLAUDE.md; header giữ mỗi phần tử một dòng, tên app tự rút gọn bằng "…"); chữ tiếng Việt đúng nhãn trong design; phần tử test dùng `data-testid` kebab-case. Trang quản trị (A1–A3) là ngoại lệ: bố cục cho máy tính.
- **Hệ thống thiết kế** (TV1-12 b2, theo bản thiết kế Dương duyệt 2026-10-23): token màu, bo góc, phông ở `:root` trong `client/src/styles.css`, trang quản trị dùng chung. Nền trang trắng `#ffffff` (Dương chốt 2026-10-25, thay nền giấy `#fbfaf7`), khối trắng tách nền nhờ viền `#e6e3dd`; ô chìm `#f5f3ef` (khung gợi ý, mã khoá, toạ độ GPS, bản gốc khi xung đột, dòng menu Xuất khi rê chuột, tiêu đề bảng quản trị); `theme-color` trắng theo header (chế độ tối `#211f1c`, xem dưới); manifest `theme_color`, `background_color` trắng. Chữ `#262522`, chữ phụ `#625f58` (6,4:1 trên trắng, 5,75:1 trên ô chìm), nút chính `#34322e`, vàng nhấn `#fde59a` (logo, mục đang chọn), đỏ `#c0261a` chỉ cho lỗi và mất dữ liệu; mọi cặp chữ trên nền ≥ 4,5:1 (thấp nhất 4,85:1, dòng kết quả ở trang quản trị), kiểm ở `client/src/theme.test.ts`. Phông máy, không tải phông. **Chế độ tối** (Could, Dương duyệt 2026-11-16): mặc định theo máy, máy đặt chế độ tối thì app và trang quản trị tự đổi; từ 2026-11-19 chọn tay được Sáng hoặc Tối ở màn hình 8 (khối "Giao diện"). Bố cục, chữ như bản sáng, chỉ đổi token màu (khối `:root[data-theme="dark"]` trong `styles.css`; `data-theme` đặt bằng script nhỏ trong `index.html` trước khi vẽ trang nên không nháy, `client/src/theme.ts` áp lại khi đổi). Nền `#181715`, header, khối, ô nhập `#211f1c`, ô chìm `#2a2825`, chữ `#edebe6`, chữ phụ `#b3afa7`; nút chính đảo thành nền sáng `#edebe6` chữ tối `#1d1c1a`, nút đỏ `#ff8f80` chữ tối; vàng nhấn giữ sáng `#f2d675`, chữ trên vàng tối; thẻ biểu mẫu nền tối cùng tông, nút trong thẻ sáng chữ tối. Mọi cặp chữ trên nền ≥ 5,7:1. Ô nhập, ô chọn, lịch chọn ngày, gợi ý của trình duyệt theo chế độ đang dùng (`color-scheme`). `theme-color` có hai thẻ theo chế độ của máy, chọn tay thì cả hai lấy màu của chế độ đã chọn; manifest không có bản tối nên app đã cài mở ở chế độ tối vẫn có màn chờ trắng một thoáng. Tiêu đề trang (h2) ở màn hình 2, 4, 5, 6, 8, 9 cùng một kiểu: 22px, đậm 800; màn hình 1 không có tiêu đề. Nút cao ≥ 44px, bo 10px: chính (đen), thường (trắng viền), phụ (xám, vd. Huỷ), nguy hiểm (đỏ đặc, chỉ là nút xác nhận cuối cùng trong hộp), viền đỏ (nút trong trang chỉ mở hộp xác nhận: Xoá phiếu, Rút, Đăng xuất, Xoá khỏi máy, Khoá), khoá (xám, kể cả nút viền đỏ bị khoá). Ô nhập đang có con trỏ: viền đen + quầng vàng (ô đang báo lỗi giữ viền đỏ); ô ảnh, ô đánh dấu: vòng đen quanh cả ô. Link không đổi màu, nhận ra nhờ dạng nút hoặc mũi tên ›; chỉ link nằm giữa câu văn mới gạch chân. Biểu tượng là SVG tự vẽ (`components/Icon.tsx`), luôn đi kèm chữ và ẩn khỏi trình đọc màn hình. Header: ([Menu] ở màn hình có menu) ô logo vàng, tên app (tự rút gọn bằng "…"), trạng thái mạng dạng chấm dưới tên, [Menu] [Đồng bộ] là biểu tượng + chữ nhỏ; header rộng hết màn ở mọi màn hình có header (không nhảy bề rộng khi chuyển màn), nội dung tối đa 720px ở giữa (TV1-12). Bộ chọn dự án: ô chữ cái + tên tổ chức.
- **Số màn hình** được ticket trỏ tới (vd. "UI màn hình 3"), không đổi số đã dùng; thêm màn hình mới thì đánh số tiếp. Trang quản trị đánh số riêng `A1, A2, …`.

**App khảo sát (PWA)**

| # | Màn hình | Route (hash) | Vai trò | Cần online | Spec | Ticket |
|---|---|---|---|---|---|---|
| 1 | Đăng nhập / Tạo tài khoản | (khi chưa có token) | mọi | lần đầu | §4.7 | TV1-14 (thay màn hình nhập mã của TV1-02) |
| 2 | Danh sách phiếu (trang chủ) + bộ chọn dự án | `#/` | mọi | không | §4.7, §4.8 | TV1-06, TV3-07 |
| 2b | Tất cả biểu mẫu (Could) | `#/forms` | mọi (Sửa form, Xuất: supervisor, owner) | không (Xuất cần mạng) | §4.8 | không ticket |
| 3 | Xung đột | `#/conflict/<recordId>` | mọi | không | §4.5 | TV3-07, TV3-08 |
| 4 | Điền / xem phiếu | `#/fill/<formId>/<recordId>` | mọi | không (trừ Lịch sử sửa) | §4.1, §5.7 | TV1-05, TV1-10, TV1-13 |
| 5 | Form builder | `#/builder/<formId>`, `#/builder` (Biểu mẫu mới) | supervisor, owner | khi lưu | §4.1 | TV1-04 |
| 6 | Thành viên (kèm cài đặt tổ chức cho owner) | `#/members` | supervisor, owner | có | §4.7 | TV1-08 |
| 7 | ~~Dự án (quản trị)~~ | ~~`#/admin/projects`~~ | – | – | – | Bỏ, thay bằng trang quản trị A1–A3 (TV1-16) |
| 8 | Cài đặt | `#/settings` | mọi | không | §4.2, §4.7 | TV1-07 |
| 9 | Tổ chức (danh sách công khai, mở tổ chức mới) | `#/orgs` | mọi | có | §4.7 | TV1-15 |

**Trang quản trị `/admin/`** (tách khỏi PWA, chỉ admin, luôn cần online; design §4.9)

| # | Màn hình | Route | Spec | Ticket |
|---|---|---|---|---|
| A1 | Yêu cầu mở tổ chức (mặc định) | `/admin/#/` | §4.9 | TV1-16 |
| A2 | Tổ chức | `/admin/#/projects` | §4.9 | TV1-16 |
| A3 | Tài khoản (Could, cắt được) | `/admin/#/users` | §4.9 | TV1-16, TV2-17 |

Các trạng thái dùng chung, mọi màn hình phải có: **đang tải**, **rỗng**, **lỗi**, và với màn hình cần online: **"Cần kết nối mạng để dùng chức năng này"**.

**Đang gửi** (TV1-12 b1, b2 p1, `components/BusyNote.tsx`): nút khoá, có `aria-busy`, trên nút có vòng xoay, chữ trên nút không đổi; chữ phụ (`data-testid="busy-note"`) chỉ để trình đọc màn hình đọc, không hiện trên màn hình. Riêng Lấy vị trí vẫn hiện chữ phụ vì có thể chờ tới 30 s. Tiếp tục: "Đang đăng nhập…"; Tạo tài khoản: "Đang tạo tài khoản…"; Thêm (thành viên): "Đang thêm…"; Gửi yêu cầu: "Đang gửi yêu cầu…"; Lưu bản mới: "Đang lưu…"; Xuất CSV/JSON/GeoJSON: "Đang xuất…"; Lấy vị trí: "Đang lấy vị trí…".

**Dải cập nhật app** (design §4.3, mọi màn hình kể cả màn hình 1): khi đã tải xong bản mới, hiện trên cùng, trên header:

```
┌────────────────────────────────┐
│ Có phiên bản mới    [Tải lại]  │  update-prompt
└────────────────────────────────┘
```

Nền tối, khác hẳn banner cảnh báo vàng. Không tự ẩn, không tự tải lại. Đang ở màn hình 4 thì bấm [Tải lại] hỏi "Nội dung đang nhập sẽ được giữ, mở lại phiếu để khôi phục. Tải lại?" [Huỷ] [Tải lại]; bấm [Tải lại] thì ghi nốt chữ đang gõ rồi mới tải lại. Màn hình 5 không hỏi, ghi nốt bản tự lưu rồi tải lại.

**Trình duyệt không được hỗ trợ** (design §11.1): thay cho toàn bộ app khi thiếu API bắt buộc, không có màn hình nào khác.

```
┌────────────────────────────────┐
│ Khảo sát thực địa              │
├────────────────────────────────┤
│ Trình duyệt không được hỗ trợ  │  unsupported-browser
│ Dùng Chrome 120 trở lên trên   │
│ Android hoặc máy tính, hoặc    │
│ Safari 16.4 trở lên trên       │
│ iPhone.                        │
│ Thiếu: Web Locks               │  tên API thiếu, chữ nhỏ
└────────────────────────────────┘
```

**Menu điều hướng** (TV1-12, Dương chốt 2026-10-26; `components/NavMenu.tsx`, luật ở `client/src/navMenu.ts`): chỉ ở màn hình 2, 6, 8, 9. Màn hình 1, 3, 4, 5 và trang quản trị không có (3, 4, 5 dùng "← Quay lại").

```
Điện thoại (< 1024px)
┌────────────────────────────────┐
│ ☰    ▣ Khảo sát thực địa    ⟳  │
│ Menu   ● Trực tuyến      Đồng bộ│
├──────────────────┬─────────────┤
│ ▤ Phiếu          │░░ nền mờ ░░░│  mục đang ở nền vàng, vạch trái
│ ▦ Tổ chức        │░░░░░░░░░░░░░│
│ 👥 Thành viên    │░░░░░░░░░░░░░│  (supervisor, owner)
│ ⚙ Cài đặt        │░░░░░░░░░░░░░│
└──────────────────┴─────────────┘

Máy tính (≥ 1024px)
┌──────────────────────────────────────────────┐
│ ▣ Khảo sát thực địa                ⟳ Đồng bộ │  header rộng hết màn
├──────────────┬───────────────────────────────┤
│ ▤ Phiếu      │ [bộ chọn dự án]               │
│ ▦ Tổ chức    │ nội dung (tối đa 720px)       │
│ 👥 Thành viên │                               │
│ ⚙ Cài đặt    │                               │
└──────────────┴───────────────────────────────┘
```

- Mục: **Phiếu** (`#/`), **Tổ chức** (`#/orgs`), **Thành viên** (`#/members`, chỉ supervisor và owner), **Cài đặt** (`#/settings`). Mỗi dòng biểu tượng nét đơn + chữ, cao ≥ 44px; mục đang ở nền vàng nhấn, vạch trái đậm, chữ đậm (không chỉ phân biệt bằng màu, design §11.3) và có `aria-current="page"`. Chưa thuộc tổ chức nào (trang chủ là màn hình 9) thì không có mục Phiếu, mục Tổ chức đang chọn.
- Điện thoại: nút **Menu** (☰ + chữ nhỏ) đầu header, có `aria-expanded`; bấm thì ngăn kéo (`<nav>` tên "Menu", rộng 280px, tối đa 85% màn) trượt từ trái, nền mờ phía sau, con trỏ vào mục đầu. Esc, bấm nền mờ hoặc chọn một mục thì đóng, con trỏ về nút Menu. Rời trang bằng cách khác (nút Back) thì ngăn kéo cũng đóng, quay lại không tự mở. Ngăn kéo giữ con trỏ như hộp thoại: lúc mở, Tab ở mục cuối quay về mục đầu, Shift+Tab ngược lại (TV3-15 chốt 2026-10-29, design §14). Lúc ngăn kéo mở, phần trang phía sau (dải cập nhật, header, nội dung) có `inert`: không bấm, không Tab tới, trình đọc màn hình không vuốt ra được. Ngăn kéo đang mở mà màn hình rộng lên ≥ 1024px thì ngăn kéo đóng. Máy bật giảm chuyển động thì không trượt. Safe-area iPhone chưa thử máy thật (tech-debt N13).
- Máy tính: thanh bên rộng 240px luôn hiện, dính trái dưới header, không có nút Menu. Màn hình 3, 4, 5 không có thanh bên, nội dung 720px ở giữa.
- Giữ nguyên: [Đồng bộ] và trạng thái mạng trên header, "Tổ chức khác…" trong bộ chọn, "← Quay lại" ở màn hình 6, 8, 9.

---

## 1. Đăng nhập / Tạo tài khoản

```
┌────────────────────────────────┐   ┌────────────────────────────────┐
│  Khảo sát thực địa             │   │  Khảo sát thực địa             │
│ [Đăng nhập] [Tạo tài khoản]    │   │ [Đăng nhập] [Tạo tài khoản]    │
│  ─────────                     │   │              ─────────────     │
│  Tên đăng nhập                 │   │  Tên đăng nhập                 │
│  [                         ]   │   │  [                         ]   │  login-username
│  Mật khẩu                      │   │  chữ thường, số, . _ (3–32)    │
│  [                         ]   │   │  Tên hiển thị [            ]   │  register-name
│                                │   │  Mật khẩu     [            ]   │  login-password
│  [        Tiếp tục        ]    │   │  Nhập lại     [            ]   │  register-password2
│                                │   │  [     Tạo tài khoản      ]    │
│  ⚠ Sai tên đăng nhập hoặc mật  │   │  ⚠ Tên đăng nhập đã có người   │  (409 username_taken)
│    khẩu                        │   │    dùng                        │
│  ⚠ Thử lại sau ít phút         │   │  ⚠ Mật khẩu nhập lại không khớp│
│  ⚠ Cần kết nối mạng            │   │  ⚠ Cần kết nối mạng            │
└────────────────────────────────┘   └────────────────────────────────┘
```

- Tài khoản admin đăng nhập ở đây: "Tài khoản quản trị dùng trang /admin" kèm link, không lưu token.
- Bị đưa về đây vì server từ chối phiên (`401`: bị thu hồi, tài khoản bị khoá): hiện "⚠ Phiên đăng nhập hết hạn, đăng nhập lại" (`session-expired`) tới khi đăng nhập lại; tự đăng xuất thì không hiện (design §8). Đang có thông báo khác thì dải này tạm ẩn, kể cả khi mất mạng: chỉ hiện một dải "Cần kết nối mạng", có mạng lại thì hiện lại.
- Sau khi đăng nhập: chưa thuộc tổ chức nào → màn hình 9; có → màn hình 2.
- Biến thể: đăng nhập tài khoản khác khi máy còn phiếu chưa gửi (design §4.7) hiện thông báo chặn kèm nút "Xuất JSON"; bấm xong hiện ngay dưới nút "Đã tải N file.", hoặc "Máy không còn phiếu chưa gửi. Bấm Tiếp tục để đăng nhập lại.", hoặc "Không xuất được file, thử lại." (`export-note`).
- Có code (TV1-14, `client/src/pages/LoginPage.tsx`): hai tab có `role="tab"`; nút gửi là "Tiếp tục" (Đăng nhập) hoặc "Tạo tài khoản". Gợi ý "chữ thường, số, . _ (3–32)" chỉ hiện ở tab Tạo tài khoản. Tab Đăng nhập không kiểm mẫu tên (tài khoản cũ tên là `u_xxxxxxxx`). Đổi tab thì xoá thông báo cũ. Câu lỗi phía client và câu từ chối đổi tài khoản: design §4.7.
- Bố cục theo bản thiết kế khung 1a–1g (TV1-12 b2 p6): hai tab dạng công tắc (vẫn `role="tab"` + `aria-selected`), nút gửi rộng hết hàng. Lỗi do người dùng (nhập sai, "Thử lại sau ít phút", tài khoản quản trị) chữ đỏ ngay dưới nút, link "/admin" gạch chân. "Cần kết nối mạng" (cả khi mạng rớt lúc bấm gửi) và "Phiên đăng nhập hết hạn…" không phải lỗi của người dùng nên nền vàng. Bị chặn: khối vàng có viền, [Xuất JSON] nút thường, dòng kết quả chữ đen ("Không xuất được file, thử lại." chữ đỏ).
- Bàn phím và trình đọc màn hình (design §11.3): trong hàng tab, ←/→ đổi sang tab kia, Home chọn Đăng nhập, End chọn Tạo tài khoản (chọn luôn, không cần Enter; chữ đã gõ giữ nguyên). Tab chỉ dừng ở tab đang chọn rồi vào thẳng ô Tên đăng nhập. Phần dưới hai tab là khung `tabpanel` mang tên tab đang chọn. Câu lỗi chữ đỏ gắn với ô bị lỗi (`aria-invalid` + `aria-describedby`): lỗi nhập gắn đúng ô đó, "Tên đăng nhập đã có người dùng" gắn ô Tên đăng nhập, "Sai tên đăng nhập hoặc mật khẩu" gắn cả hai ô; "Thử lại sau ít phút", tài khoản quản trị, bị chặn, mất mạng không gắn ô nào. Ô bị lỗi không đổi viền.
- Chưa thuộc tổ chức nào (có code, TV1-15, `client/src/pages/HomePage.tsx`): trang chủ hiện màn hình 9 tại chỗ, địa chỉ vẫn là `#/`, không chuyển sang `#/orgs`. Yêu cầu mở tổ chức được duyệt hoặc được thêm vào tổ chức thì vòng đồng bộ kế tiếp tự đưa về màn hình 2 của tổ chức đó.

## 2. Danh sách phiếu (trang chủ)

```
┌────────────────────────────────┐
│ [Y tế xã Tân Lập ▾]   ● Ngoại tuyến │  project-switcher, online-state
│ ⚠ Có 3 phiếu chưa đồng bộ hơn 1 ngày│
│ Cần xử lý: 1          [Đồng bộ]│
├────────────────────────────────┤
│ 🔍 Tìm phiếu…                  │
│ (Tất cả)(Cần xử lý)(Chưa đồng bộ)(Nháp)(Lỗi) │
├────────────────────────────────┤
│ Khảo sát hộ gia đình (12)  [+ Phiếu mới] │
│ ┌────────────────────────────┐ │
│ │ Nguyễn Văn An              │ │
│ │ Chờ đồng bộ · 14:32        │ │  sync-state
│ ├────────────────────────────┤ │
│ │ Trần Thị Bình              │ │
│ │ Cần xử lý xung đột · 09:10 │ │
│ ├────────────────────────────┤ │
│ │ Phiếu chưa có tên          │ │
│ │ Nháp · hôm qua             │ │
│ └────────────────────────────┘ │
│ (supervisor) [Sửa form] [Xuất] │
└────────────────────────────────┘
```

Code (TV1-12 b2 p2, theo bản thiết kế): mỗi form là một thẻ màu (5 màu xoay vòng) gồm tên form, nút [+ Tạo phiếu mới] rộng hết thẻ và (supervisor) [Sửa form] [Xuất ▾]; bấm [Xuất ▾] hiện ba lựa chọn [Xuất CSV] [Xuất JSON] [Xuất GeoJSON] và dưới vạch ngăn hai ô ngày "Từ ngày", "Đến ngày" (để trống là xuất tất cả, ô ngày giữ giá trị khi bấm xuất nhiều lần), Esc hoặc bấm ra ngoài thì đóng; trình đọc màn hình đọc nút Xuất kèm tên form. "+ Biểu mẫu mới" là dòng riêng dưới các thẻ. "Cần xử lý (n)" là viên thuốc đỏ cạnh tiêu đề "Phiếu đã nhập". Chưa có phiếu nào thì ẩn bộ lọc. Khác hình phác: phiếu không nằm trong thẻ form mà ở mục "Phiếu đã nhập" bên dưới, chia nhóm theo form (tech-debt N10): mỗi nhóm có tiêu đề "Khảo sát hộ gia đình (12)" (heading, vạch trái cùng màu thẻ form), thứ tự nhóm như thứ tự thẻ, form chưa có phiếu thì không có nhóm; phiếu có form không còn trên máy ở nhóm cuối "Biểu mẫu chưa có trên máy (n)" (vạch xám). Khi bộ lọc đang bật, số trong ngoặc đếm theo bộ lọc, nhóm không còn phiếu khớp thì ẩn. Nhóm có hơn 200 phiếu chỉ hiện 200 phiếu đầu, cuối nhóm có nút [Xem thêm phiếu] rộng hết danh sách, bấm hiện thêm 200, hết phiếu thì nút mất; số trong ngoặc vẫn đếm đủ; đổi bộ lọc hoặc dự án thì về 200 phiếu đầu (tech-debt N33). Mỗi dòng phiếu: biểu tượng trạng thái, tiêu đề theo §4.8 ("Phiếu chưa có tên" khi rỗng, N11), nhãn trạng thái · giờ sửa cuối, mũi tên ›; bấm chỗ nào ở phần trên của dòng cũng mở phiếu, "Cần xử lý xung đột" là link riêng sang màn hình 3. Giờ sửa: hôm nay "14:32", hôm qua "hôm qua", cũ hơn "24/10", khác năm "24/10/2025". Thành viên, Cài đặt vào từ menu (mục "Menu điều hướng"; TV1-12 bỏ khối Thành viên cuối trang và nút Cài đặt trên header).

Code (Could, Dương duyệt 2026-12-06; design §4.8): thẻ form giữ nguyên dạng. Dự án có tối đa 2 biểu mẫu thì hiện hết thẻ như trên. Từ 3 biểu mẫu mục "Biểu mẫu" chỉ có 2 thẻ (form có phiếu sửa gần nhất; chưa có phiếu thì theo thứ tự cũ), dưới thẻ là dòng "Xem tất cả (N) →" (`all-forms-link`, trên "+ Biểu mẫu mới") dẫn tới màn hình 2b. Màu thẻ theo vị trí form trong danh sách đầy đủ.

Cũng từ 3 biểu mẫu (Could, Dương duyệt nháp 2026-12-06), mục "Phiếu đã nhập" có hàng lọc phía trên chip trạng thái, chỉ hiện khi đã có phiếu: ô tìm "Tìm tên…" (`searchbox`, tên đọc "Tìm tên phiếu") khớp tiêu đề phiếu không phân biệt dấu và hoa thường, và ô chọn "Biểu mẫu: Tất cả" (`combobox` "Biểu mẫu") chọn một form. Ba bộ lọc (trạng thái, tên, biểu mẫu) cùng áp dụng; rỗng thì "Không có phiếu nào khớp." nếu đang tìm hoặc chọn biểu mẫu, ngược lại câu cũ. Có 1–2 biểu mẫu thì không có hai ô này.

Giám sát viên và Owner (Could, TV2-18; design §4.8): mỗi dòng phiếu có thêm dòng chữ phụ "Người tạo: <tên>" (`record-creator`); người tạo không có trong danh sách thành viên mà màn hình 6 tải được lần gần nhất trên máy thì "Người tạo: <tên> (đã rời dự án)" (máy chưa mở màn hình 6 thì chỉ có tên; design §6.2). Khi có phiếu của từ 2 người, dưới chip trạng thái (và dưới hàng "Tìm tên…" nếu có) thêm ô chọn rộng hết hàng "Người tạo: Tất cả" (`combobox` "Người tạo"); đang chọn mà không khớp thì "Không có phiếu nào khớp.". Điều tra viên không có hai thứ này.

Màn hình 2b "Tất cả biểu mẫu (N)" (`#/forms`, có menu điều hướng, mục Phiếu sáng; đọc IndexedDB nên dùng được offline):

```
┌────────────────────────────────┐
│ ← Quay lại                     │
│ Tất cả biểu mẫu (50)           │
│ 🔍 Tìm biểu mẫu…               │
│ ▣ Khảo sát hộ gia đình [+ Tạo][⋯]│
│ ▣ Hộ nghèo             [+ Tạo][⋯]│
│ (supervisor) ⋯ mở: [Sửa form] [Xuất ▾] │
│ + Biểu mẫu mới (supervisor)    │
└────────────────────────────────┘
```

Mỗi form một dòng gọn cùng màu với thẻ: biểu tượng, tên, nút [+ Tạo] (mở phiếu mới của form đó, trình đọc màn hình đọc kèm tên form) và, chỉ với giám sát viên và Owner, nút "⋯" (tên "Thêm tuỳ chọn cho <tên form>", `aria-expanded`) mở [Sửa form] [Xuất ▾] ngay dưới dòng, mỗi lần một dòng. Ô tìm lọc theo tên, không phân biệt dấu và hoa thường; không khớp thì "Không có biểu mẫu nào khớp." (`no-forms`); dự án chưa có biểu mẫu thì "Chưa có biểu mẫu. Kết nối mạng một lần để tải về." "← Quay lại" về trang chủ.

Code (tự lưu chữ đang gõ phần 2, Could, Dương chốt 2026-10-30; design §4.8): phiếu mới gõ dở mà chưa Lưu lần nào (app bị tắt, tải lại ở trang khác) thì dưới banner dự án đã rời và các cảnh báo, trên mục "Biểu mẫu", có dải nền vàng nhạt (`typing-unsaved`, tiêu đề là heading):

```
┌────────────────────────────────┐
│ Phiếu đang nhập dở, chưa lưu   │
│ Nguyễn Văn A                 › │
│ Khảo sát hộ gia đình · 14:32   │
└────────────────────────────────┘
```

Mỗi phiếu một dòng trong danh sách, cả dòng là link tới màn hình 4 (ở đó hỏi [Khôi phục] / [Bỏ]): tiêu đề phiếu chữ đậm ("Phiếu chưa có tên" khi rỗng), dưới là tên form · giờ gõ cuối chữ nhạt (giờ như dòng phiếu; dấu " · " ẩn khỏi trình đọc màn hình). Không có nút Bỏ ở trang chủ. Phiếu đã có trong danh sách không lên dải.

ADR 0003: các nút ghi "(supervisor)" hiện cho cả `owner` (có code: Sửa form, Thành viên); bộ chọn có thêm "Tổ chức khác…" mở màn hình 9 (có code, TV1-15: nút dưới danh sách tổ chức; chỉ một tổ chức thì là link cạnh tên); nhãn vai trò có thêm "Owner".

Bộ chọn dự án mở ra (trong hai hình, ▾ và ✓ là biểu tượng SVG ẩn khỏi trình đọc màn hình, không phải ký tự trong tên nút; tên nút có ô chữ cái ẩn tương tự; dự án đang chọn đánh dấu bằng `aria-current`, TV1-12 b2):

```
┌────────────────────────────────┐
│ ✓ Y tế xã Tân Lập              │
│   Giám sát viên · 1 cần xử lý  │
│   HTX Nông nghiệp              │
│   Điều tra viên · 4 chưa đồng bộ│
│   Dự án cũ            Đã rời   │  (mờ)
└────────────────────────────────┘
```

Hàng tổ chức đang chọn (nút mở danh sách, và dạng chỉ một tổ chức cạnh "Tổ chức khác…") có hai dòng: tên đậm, dưới là vai trò chữ nhỏ nhạt (`project-role`), không có " · ", không kèm số đếm; số đếm chỉ ở danh sách mở. Hàng có nút thì tên nút vẫn là tên tổ chức, vai trò đọc ra như mô tả.

Banner khi bị rút còn dữ liệu: "Bạn không còn thuộc dự án X. N phiếu chưa gửi được [Xuất JSON] [Xoá khỏi máy]". [Xoá khỏi máy] hỏi bằng hộp trong app "Xoá N phiếu chưa gửi của dự án X khỏi máy? Không khôi phục được." [Huỷ] [Xoá khỏi máy] (nút đỏ).

Code (TV1-06): bộ chọn nằm ở một hàng riêng ngay dưới header (header đã có Menu, tên app, trạng thái mạng, Đồng bộ; không đủ chỗ ở 360px); danh sách mở ra đẩy nội dung xuống. Dòng "Đã rời" không bấm được. Chưa có dự án active: "Đang tải danh sách dự án…" (chưa nhận `/me`) (`data-testid="no-project"`); chưa thuộc tổ chức nào thì trang chủ là màn hình 9 Tổ chức (TV1-15).

Code (TV1-12 b1): dự án chưa có phiếu nào thì dưới bộ lọc hiện "Chưa có phiếu nào." (`records-empty`); có phiếu mà bộ lọc ra rỗng thì "Không có phiếu nào ở trạng thái này." (`no-records`).

## 3. Xung đột

Trên điện thoại dùng **thẻ mỗi trường**, không dùng bảng 4 cột.

```
┌────────────────────────────────┐
│ ← Xử lý xung đột               │
│ Trong lúc bạn ngoại tuyến, Lan │
│ đã sửa phiếu này (lần cuối     │
│ 14:32 07/10). 2 trường đã được │
│ gộp tự động. Các trường dưới   │
│ đây cả hai bên cùng sửa, hãy   │
│ chọn giá trị giữ lại.          │
├────────────────────────────────┤  conflict-table
│ Số thành viên                  │
│   Trước đó:      4             │
│ ( ) Của bạn:     5             │
│ ( ) Trên máy chủ: 6            │
├────────────────────────────────┤
│ Nguồn nước (multiselect)       │
│   Trước đó:      Máy           │
│ ( ) Của bạn:     Máy; Giếng    │
│ ( ) Trên máy chủ: Máy; Sông    │
│ ( ) Gộp cả hai:  Máy; Giếng; Sông │
├────────────────────────────────┤
│ ▸ Đã gộp tự động (2 trường)    │
├────────────────────────────────┤
│ [         Áp dụng          ]   │  khoá tới khi chọn hết
└────────────────────────────────┘
```

Hộp thoại xoá vs sửa (ADR 0001 quy tắc 6, không chọn sẵn):

```
┌────────────────────────────────┐
│ Bạn đã xoá phiếu này nhưng Lan │
│ vừa sửa nó.                    │
│ ( ) Giữ phiếu (với bản của Lan)│
│ ( ) Vẫn xoá                    │
└────────────────────────────────┘
```

Code (TV1-17): câu giải thích hiện tên người sửa cuối (`updatedByName`); xung đột lưu trước bản này hoặc không tìm thấy tài khoản thì hiện userId.

Code (TV1-12 b2 p3, theo bản thiết kế khung 3a–3c): câu giải thích là khối trắng viền đỏ bên trái; câu "N trường đã được gộp tự động." bỏ khi không có trường nào gộp hoặc khi là xoá vs sửa. Mỗi trường một thẻ trắng, "Trước đó" nền xám không bấm được; mỗi lựa chọn là cả một ô bấm lớn (radio thật trong ô), đã chọn thì viền đậm, nền vàng nhạt. "Đã gộp tự động (n trường)" là khối thu gọn có mũi tên. Xoá vs sửa: câu hỏi và hai lựa chọn trong một khối, lựa chọn làm mất dữ liệu ("Vẫn xoá", "Bỏ") chữ đỏ. [Áp dụng và đồng bộ] rộng hết hàng.

## 4. Điền / xem phiếu

```
┌────────────────────────────────┐
│ ← Khảo sát hộ gia đình (v2)    │
│ ⚠ Phiếu này cần xử lý xung đột │  (khi conflict: chỉ đọc)
│   trước  [Xử lý]               │
├────────────────────────────────┤
│ Tên chủ hộ *                   │
│ [                          ]   │
│ ⚠ Bắt buộc                     │  (lỗi validate, phiếu thành Nháp)
│ Số thành viên                  │
│ [ 4                        ]   │
│ Ảnh                            │
│ [▢][▢] [+ Chụp ảnh]            │
│ Vị trí                         │
│ 10.7769, 106.7009 ±12 m [Lấy vị trí] │
├────────────────────────────────┤
│ [      Lưu      ]  [Xoá phiếu] │
└────────────────────────────────┘
```

Nhãn trạng thái ở đầu trang dùng cùng hàm `displayState` với danh sách. Phiếu lỗi có thêm "Thử lại" và "Xuất JSON phiếu này".

Code: trang điền phiếu có link "← Quay lại" ở đầu trang (về danh sách; phần chưa bấm Lưu nằm trong bộ đệm, mở lại phiếu thì hỏi khôi phục); nút "Lưu" rộng hết hàng trên điện thoại.

Code (TV1-10): trường ẩn không hiện ở phiếu mới; phiếu đã có giá trị ở trường ẩn thì trường hiện với ô bị khoá, nhãn kèm "(đã ẩn)"; giá trị sai định dạng (phiếu nháp báo lỗi ở trường đó) thì ô mở cho sửa. Máy chưa có bản form của phiếu: "Đang tải biểu mẫu…" rồi mở phiếu; offline hoặc tải không được: "Cần kết nối để mở phiếu này" kèm "← Quay lại".

Code (design §5.6, O9): phiếu có ảnh mà máy chưa có (phiếu máy khác tạo) thì mở phiếu là tự tải về. Ô đang tải: vòng quay + "Đang tải…"; tải được thì ô hiện ảnh và lần sau hiện ngay, kể cả offline. Không tải được thì ô giữ chữ "Ảnh", dưới lưới ảnh là câu lỗi kiểu `.field-error`, mỗi loại một dòng (`photo-fetch-error-<id trường>`): "Cần kết nối để xem ảnh này" (có mạng lại thì tự thử), "Ảnh chưa được tải lên" (`404`, kể cả ngoài phạm vi), "Máy chủ đang lỗi, thử lại sau", "Bạn không còn thuộc tổ chức này", "Bộ nhớ đầy: đồng bộ rồi dọn ảnh đã tải lên". Hết phiên thì về màn hình Đăng nhập như mọi nơi. Không có nút Thử lại: mở lại phiếu là thử lại. Nút × chỉ có khi máy đã có ảnh. Trình đọc màn hình: ô chưa có ảnh đọc tên "Ảnh 1", chữ trong ô bị ẩn; trạng thái đọc ở một vùng status chung cho cả trường có ảnh (`photo-fetch-status-<id trường>`, chữ "Đang tải ảnh…", không hiện trên màn hình), để phiếu nhiều ảnh không bị đọc lặp.

Code (TV1-12 b1): trường Vị trí là nhóm (`role="group"`, như trường Ảnh), bấm vào tên trường không tự lấy vị trí. Bấm [Lấy vị trí]: nút khoá, "Đang lấy vị trí…", chờ tối đa 30 s; không lấy được thì câu lỗi dưới nút (`gps-error`), câu theo design §8.

Code (TV1-12 b2 p3, theo bản thiết kế khung 4a–4g): đầu trang là khối tên biểu mẫu cùng màu với thẻ của form đó ở màn hình 2. Hàng nút [Xoá phiếu] (viền đỏ) [Lưu] dính đáy màn hình, nằm trong luồng trang nên cuộn hết cỡ vẫn không che trường cuối; phiếu chỉ đọc không có hàng nút. Dấu * đỏ cạnh nhãn trường bắt buộc, ô có lỗi viền đỏ. Chọn nhiều là các ô lớn hai cột (ô đánh dấu thật trong ô, bấm chỗ nào cũng chọn); trường là nhóm (`role="group"`) mang tên trường như Ảnh, Vị trí, bấm tên trường không đánh dấu ô nào (trước đó trường bọc trong nhãn: bấm tên trường đánh dấu ô đầu, ô đầu bị đọc kèm tên trường và mọi lựa chọn). Ảnh: lưới vuông 3 cột, nút × 36 px, nhãn "Chờ tải lên" / "Đang tải lên" / "Lỗi" ở góc dưới, ô [+ Chụp ảnh] có biểu tượng máy ảnh. Vị trí: toạ độ phông đều trên nút [Lấy vị trí]. Chỉ đọc (đang xung đột): dải đỏ nhạt có nút [Xử lý], ô khoá nhưng chữ vẫn đậm, không có nút × và ô chụp ảnh. Thiếu bản form: chữ ở giữa trang kèm biểu tượng (offline) hoặc vòng xoay (đang tải).

Code (tech-debt N12): phiếu đã có trên máy có nhãn trạng thái ngay dưới khối tên biểu mẫu (`record-state`, trên dải xung đột hay câu nháp), biểu tượng và màu như dòng phiếu ở màn hình 2, ở mọi trạng thái; phiếu mới chưa lưu thì không có. Phiếu Lỗi: dưới nhãn là câu lỗi (`sync-error`) + [Thử lại] + [Xuất JSON phiếu này], cùng khối với màn hình 2 (`components/RecordErrorBox.tsx`); bấm [Thử lại] thì ở lại trang, nhãn tự đổi. Ảnh lỗi không có nút ở màn hình này (nhãn "Lỗi" ở từng ảnh, nút ở màn hình 2).

Code (TV1-13): bấm [Xoá phiếu] mở hộp xác nhận trong app (không dùng hộp của trình duyệt) "Xoá phiếu này? Không hoàn tác được trên máy." với hai nút [Huỷ] (nhận focus đầu tiên) và [Xoá] màu đỏ; Esc hoặc Huỷ thì đóng hộp, không đổi gì. Phiếu đang xung đột: ẩn cả Lưu và Xoá (§4.5). Code (TV1-17): surveyor không thấy [Xoá phiếu] ở phiếu người khác tạo; phiếu chưa biết người tạo (mới tạo trên máy, hoặc tải về trước bản này) vẫn hiện nút.

Code (tự lưu chữ đang gõ, Could, Dương chốt 2026-10-30; design §4.1 "Bộ đệm đang nhập"): chữ chưa bấm Lưu được tự giữ trên máy. Mở lại phiếu có chữ đang gõ (tải lại, "← Quay lại" rồi mở lại, app bị tắt) thì dưới nhãn trạng thái có dải nền vàng nhạt như câu nháp (`typing-restore`, `role="status"`), form khoá tới khi chọn:

```
┌────────────────────────────────┐
│ Có nội dung đang nhập chưa lưu │
│ (14:32).                       │
│ [Khôi phục]  [Bỏ]              │
└────────────────────────────────┘
```

- Giờ theo cách của danh sách phiếu (hôm nay "14:32", hôm qua "hôm qua", cũ hơn "24/10"). [Khôi phục] là nút chính, [Bỏ] nút thường.
- Phiếu đã bị sửa ở nơi khác và có trường cả hai cùng sửa: sau [Khôi phục], dải (`typing-kept`) ghi "Đã khôi phục. Trường sau đã được sửa ở nơi khác nên giữ bản mới, nhập lại nếu cần:" rồi mỗi trường một dòng "Tên chủ hộ: bạn đã nhập "…"" (ảnh: "bạn đã chọn ảnh khác", vị trí: "bạn đã lấy vị trí khác", ô để trống: "bạn đã để trống"), nút [Đóng].
- Bấm [Lưu] khi phiếu vừa bị sửa ở nơi khác (đồng bộ chạy nền lúc form đang mở) và có trường cả hai cùng sửa: chưa lưu, trường đó hiện bản mới, cùng dải `typing-kept` nhưng câu đầu là "Chưa lưu. Phiếu vừa được sửa ở nơi khác, trường sau giữ bản mới. Nhập lại nếu cần rồi bấm Lưu:", các dòng và nút [Đóng] như trên. Lưu xong thì dải mất. Chỉ trường khác nhau thì gộp rồi lưu luôn, không có dải.
- Phiếu đã bị xoá: "Phiếu này đã bị xoá nên không khôi phục được nội dung đang nhập." [Bỏ]. Bấm xong thì sang dải đã xoá ở dưới, form vẫn khoá.

Code (mở lại phiếu đã xoá, design §5.7, sửa lỗi không ticket): phiếu đã xoá còn trên máy mở bằng Back, địa chỉ cũ hay đang mở ở tab khác thì có dải đỏ nhạt như phiếu xung đột (`record-deleted`, không có nút) "Phiếu này đã bị xoá nên không sửa được nữa.", ô khoá nhưng chữ vẫn đọc được, không có hàng nút [Lưu], [Xoá phiếu], vẫn có "← Quay lại". Nhãn trạng thái giữ nguyên; phiếu có op xoá bị từ chối vẫn có [Thử lại], [Xuất JSON phiếu này]. Phiếu rời máy lúc đang mở thì giữ chữ đang hiện; không còn dữ liệu gì thì ẩn form, chỉ còn dải. Phiếu đang xung đột vẫn là dải xung đột. Chính trang này vừa bấm Xoá thì về thẳng danh sách, không hiện dải này. Mở địa chỉ cũ của phiếu đã xoá và rời máy (nợ N24) thì cùng dải đó nhưng ghi "Phiếu này đã bị xoá khỏi máy.", không có form.

Code (nhân bản phiếu, Could, cắt được, Dương duyệt 2026-11-04; design §4.1 "Nhân bản phiếu"): nút thường [Nhân bản phiếu] rộng hết hàng, dưới form, ngoài hàng nút dính đáy; bấm thì khoá nút chống bấm hai lần. Không có nút ở phiếu xung đột, phiếu đã xoá, phiếu mới, lúc đang hỏi Khôi phục, và với điều tra viên ở phiếu người khác; có ở nháp và phiếu Lỗi. Bấm xong sang trang bản sao, form điền sẵn, trên form có dải nền vàng nhạt như câu nháp (`copy-note`, `role="status"`) "Đây là bản sao, chưa lưu. Ảnh và vị trí không được chép." Bản sao chưa có nhãn trạng thái, không có [Xoá phiếu] và [Nhân bản phiếu]; Lưu ra nháp thì dải này mất và nút quay lại. Rời trang chưa Lưu thì như phiếu mới gõ dở (dải ở trang chủ, mở lại hỏi Khôi phục). Không ghi được vào máy (design §8): ở lại phiếu gốc, nút mở khoá, dưới nút có câu lỗi (`copy-error`, `role="alert"`) "Không nhân bản được phiếu. Thử lại sau."; bấm lại thì câu mất.

Code (gợi ý giá trị đã nhập, Could, cắt được, Dương duyệt 2026-11-12; design §4.1 "Gợi ý giá trị đã nhập"): ô chữ (trường `text` không ẩn) có `list` trỏ tới `<datalist>` (`suggest-<mã trường>`) gồm các giá trị đã nhập ở phiếu khác cùng form trên máy, mới trước, tối đa 50. Trình duyệt tự vẽ danh sách và tự lọc theo chữ đang gõ (Android Chrome: danh sách thả dưới ô; iOS Safari: cách hiện do hệ điều hành, thử trên máy thật). Không có chữ, nút hay nhãn mới; chưa có giá trị nào thì ô như cũ. Trình đọc màn hình đọc ô là hộp kết hợp (combobox) thay vì ô chữ. Ô số, ngày, chọn, ảnh, vị trí và khung xem trước ở màn hình 5 không có gợi ý.

Code (lịch sử sửa, Could, cắt được, Dương duyệt 2026-11-13; design §4.1 "Lịch sử sửa"): phiếu đã lên server có nút thường [Lịch sử sửa] rộng hết hàng, dưới [Nhân bản phiếu], ngoài hàng nút dính đáy; có cả ở phiếu chỉ đọc (xung đột, đã xoá). Phiếu mới, bản sao chưa Lưu, phiếu chưa gửi được lần nào không có nút. Nút có `aria-expanded`; bấm thì khối mở ngay dưới nút và tải, bấm lại thì đóng, mở lại là tải lại. Đây là chỗ duy nhất ở màn hình 4 cần mạng.

```
┌────────────────────────────────┐
│ [        Lịch sử sửa         ] │
│ Thay đổi chưa đồng bộ trên máy │  history-unsynced (khi phiếu chưa đồng bộ)
│ này chưa có trong lịch sử.     │
│ lan sửa · 14:32 13/11          │  record-history, mới trước
│ Số thành viên: (trống) → 5     │
│ ────────────────────────────── │
│ minh sửa · 09:10 13/11         │
│ Tên chủ hộ: An → Bình          │
│ Ảnh: 1 ảnh → 2 ảnh             │
│ ────────────────────────────── │
│ minh tạo phiếu · 08:55 13/11   │
└────────────────────────────────┘
```

- Dòng đầu mỗi mục: tên đậm (tên rỗng thì mã người dùng) + "sửa" / "tạo phiếu" / "xoá phiếu" / "khôi phục phiếu" + " · " + giờ server theo múi giờ máy (như màn hình 3). Bản tạo phiếu và xoá phiếu không có dòng trường; bản sửa không đổi giá trị nào: "Không đổi giá trị nào."
- Dòng trường: "nhãn: cũ → mới", rỗng là "(trống)"; ảnh theo số lượng ("Không có ảnh", "2 ảnh"; cùng số mà khác ảnh: "Ảnh: đã thay ảnh (2 ảnh)"); vị trí theo toạ độ 5 chữ số; trường ẩn kèm "(đã ẩn)". Chữ dài tự xuống dòng, không cắt.
- Đang tải: vòng xoay + "Đang tải lịch sử…" (`role="status"`). Không tải được: câu `.field-error` (`history-error`, `role="alert"`) theo design §8: "Cần kết nối để xem lịch sử sửa", "Máy chủ không có lịch sử của phiếu này hoặc bạn không được xem.", "Máy chủ đang lỗi, thử lại sau", "Bạn không còn thuộc tổ chức này". Không có nút Thử lại: đóng rồi mở lại là thử lại.

## 5. Form builder

```
┌────────────────────────────────┐
│ ← Sửa form: Khảo sát hộ gia đình │
│ Tiêu đề [Khảo sát hộ gia đình] │
├────────────────────────────────┤
│ Trường                         │
│ ▸ Tên chủ hộ (text) *   [↑][↓] │  (đang chọn)
│   Số thành viên (number) [↑][↓]│
│   Trường cũ (text, ẩn)  [↑][↓] │
│ [+ Thêm trường ▾]              │
├────────────────────────────────┤
│ Thuộc tính: Tên chủ hộ         │
│ Nhãn  [Tên chủ hộ          ]   │
│ Mã    householdName (khoá)     │  chỉ sửa được với trường mới
│ [x] Bắt buộc   [ ] Ẩn          │
│ Lựa chọn (select): …           │
├────────────────────────────────┤
│ ⚠ Lỗi: Không được đổi loại     │  (invalid_form)
│   trường "members"             │
│ [Xem trước] [Lưu bản mới]      │
│ [Xuất form] [Nhập form]        │
└────────────────────────────────┘
```

Code (TV1-12 b1): link "← Quay lại" đầu trang về trang chủ; phần chưa bấm Lưu bản mới được giữ trong bản tự lưu, mở lại builder thì hỏi khôi phục (giống màn hình 4, xem đoạn tự lưu cuối mục).

Code (tech-debt N26, 2026-11-18): "+ Biểu mẫu mới" mở `#/builder` (không tham số) để không trùng mã form nào; mã `new` là mã hợp lệ (design §4.1) nên `#/builder/new` là sửa form mã `new`. Địa chỉ cũ `#/builder/new` (đánh dấu trang, lịch sử) mà dự án không có form `new` thì hiện "Không tìm thấy biểu mẫu." kèm "← Quay lại" như mã không có khác; phần "Biểu mẫu mới" đang sửa dở vẫn được giữ, mở bằng "+ Biểu mẫu mới".

Code (gọn UI 13/10): bấm cả dòng để chọn trường, dòng đang chọn tô nền; nút ▲ ▼ (không dùng ↑ ↓ vì Windows vẽ thành emoji có màu); chưa chọn trường thì có dòng gợi ý "Bấm vào một trường để sửa…". Nút ▲ ▼ chỉ có ký hiệu, tên cho trình đọc màn hình là "Lên: <nhãn trường>" / "Xuống: <nhãn trường>"; trường chưa có nhãn đọc "Trường mới" như chữ trên dòng (design §11.3, A duyệt thay Dương 2026-11-01).

Code (TV1-04): mã gợi ý từ nhãn, khoá sau khi lưu ("<mã> (khoá)"); trường chưa lưu có nút "Xoá trường"; lựa chọn nhập mỗi dòng một lựa chọn; chọn loại trường bằng ô "Loại trường" cạnh nút "+ Thêm trường"; "Xem trước" hiện form với ô nhập bị khoá; lỗi hiện ở khung `builder-errors`. Trang chủ: "Sửa form" cạnh mỗi form và "+ Biểu mẫu mới" dưới danh sách, chỉ với giám sát viên. "Xuất form"/"Nhập form" là việc của TV1-10.

Code (tech-debt N15, 2026-11-24): form phải có ít nhất một trường không ẩn. Bấm [Lưu bản mới] khi chưa có trường nào thì khung lỗi báo "⚠ Biểu mẫu chưa có trường nào"; form đã lưu mà ẩn hết trường thì "⚠ Biểu mẫu cần ít nhất một trường không ẩn"; không gửi, không hiện hộp hỏi lại. Câu hướng dẫn "Chưa có trường nào. Chọn loại trường rồi bấm + Thêm trường." giữ nguyên.

Code (TV1-10 phần 2): hàng nút [Xuất form] / [Nhập form] dưới [Xem trước] [Lưu bản mới]. Sửa form đã lưu chỉ có [Xuất form] (tải file JSON); "Biểu mẫu mới" chỉ có [Nhập form] (chọn file JSON, nạp vào builder, lỗi hiện ở `builder-errors`). Form mới trùng mã form đã có: "Mã biểu mẫu đã có trong dự án".

Code (TV1-12 b2 p4, theo bản thiết kế khung 5a–5e): ba khối trắng tách rõ: thông tin biểu mẫu (Tiêu đề, Mã biểu mẫu; mã đã lưu hiện phông đều kèm "(khoá)"), Trường (mỗi dòng bấm cả phần chữ để chọn, dòng đang chọn có vạch trái đậm và nền vàng nhạt, trường ẩn chữ xám, ▲▼ rộng 34 px cao 44 px; ô "Loại trường" có nhãn nhìn thấy, cạnh [+ Thêm trường]), Thuộc tính (Bắt buộc, Ẩn là ô lớn; [Xoá trường] viền đỏ). Chưa chọn trường: gợi ý trong khung viền nét đứt. Thứ tự dưới các khối: [Xuất form] / [Nhập form] (nút phụ) → khung xem trước (nếu đang bật) → khung lỗi → hàng nút [Xem trước] [Lưu bản mới] dính đáy màn hình. [Xem trước] đang bật: nền vàng nhạt viền đậm (`aria-expanded`, `aria-controls` trỏ khung). Bật xem trước thì trang cuộn tới khung; đầu khung có dải xanh nhạt "Đang xem trước, chưa sửa được. Bấm lại Xem trước để sửa tiếp." (chỉ để nhìn; trình đọc màn hình nghe câu này từ một vùng `role="status"` ẩn luôn có trên trang, bật thì có chữ, tắt thì rỗng); ô "+ Chụp ảnh" trong khung vẫn hiện nhưng nhìn ra khoá. Lưu lỗi thì trang cuộn tới khung lỗi.

Code (TV1-12 b2 p8, theo bản thiết kế khung 5f): đầu mỗi dòng trường có tay nắm ⠿ (vùng bấm 44×44, ẩn với trình đọc màn hình). Bấm giữ tay nắm rồi kéo lên xuống: dòng nổi lên có bóng và đi theo tay, các dòng khác trượt nhường chỗ, chỗ sẽ thả hiện ô kẻ sọc vàng; thả tay thì đổi thứ tự và dòng vừa kéo thành dòng đang chọn. Chỉ kéo từ tay nắm: bấm phần chữ vẫn là chọn trường, vuốt chỗ khác vẫn cuộn trang. Bấm tay nắm rồi thả tại chỗ không làm gì. Huỷ giữa chừng (Esc, hệ điều hành giành cử chỉ) thì các dòng về chỗ cũ. Giữ gần mép trên hoặc gần hàng nút dính đáy thì trang tự cuộn, thả tay là dừng. Máy bật giảm chuyển động thì các dòng không trượt. ▲ ▼ giữ nguyên; bấm ▲ ▼ ở dòng khác thì dòng đang chọn vẫn là trường đó (đi theo vị trí mới), ô Thuộc tính không đổi sang trường khác.

Code (TV1-12 sau audit/critique UI, A chốt thay Dương 2026-10-25): bấm chọn một trường hoặc [+ Thêm trường] (trường mới tự được chọn) thì trang cuộn để khối Thuộc tính lên đầu màn hình (máy bật giảm chuyển động thì nhảy thẳng, không cuộn mượt); con trỏ bàn phím vẫn ở nút vừa bấm. ▲ ▼, kéo thả, Nhập form không cuộn. Chưa có trường nào: trong khối Trường có câu chữ nhạt "Chưa có trường nào. Chọn loại trường rồi bấm + Thêm trường." (`builder-fields-empty`), không vẽ khung danh sách rỗng. Bỏ trống mã biểu mẫu thì khung lỗi báo "Nhập mã biểu mẫu" (thay câu "Mã biểu mẫu "" không hợp lệ…"; mã gõ sai mẫu vẫn dùng câu cũ). Bấm Lưu (hoặc Nhập form) mà mã trống, sai mẫu hay trùng form đã có thì ô Mã biểu mẫu viền đỏ kèm `aria-invalid`; gõ lại mã đúng thì hết ngay. Không đủ quyền ("Chỉ giám sát viên và Owner được sửa biểu mẫu.") hoặc địa chỉ form không có ("Không tìm thấy biểu mẫu.") vẫn có "← Quay lại" đầu trang.

Code (nhân bản trường, Could, cắt được, Dương duyệt 2026-11-07; design §4.1 "Nhân bản trường"): cuối khối Thuộc tính có nút thường [Nhân bản trường], bên trái [Xoá trường] (trường đã lưu không có [Xoá trường] thì chỉ còn nút này); ở 360px hai nút nằm gọn trong khối, không thêm nút vào dòng ▲▼. Có ở mọi trường, kể cả trường ẩn. Bấm thì ngay dưới trường gốc có dòng mới cùng nhãn (không thêm "(bản sao)"), không có ", ẩn", thành dòng đang chọn; khối Thuộc tính là của bản sao (mã sửa được, có [Xoá trường]) và trang cuộn tới khối đó như khi bấm [+ Thêm trường]. Con trỏ vào ô Nhãn của bản sao: ngoại lệ của luật "con trỏ giữ ở nút vừa bấm" (A chốt 2026-10-25) vì khối Thuộc tính dựng lại theo trường mới nên nút vừa bấm không còn, và thường việc tiếp theo là đổi nhãn (Dương duyệt 2026-11-07).

Code (tóm tắt thay đổi khi lưu, Could, cắt được, Dương duyệt 2026-11-10, A chốt câu chữ thay Dương; design §4.1 "Lưu bản mới"): sửa form đã có, bấm [Lưu bản mới] mà kiểm ở máy không lỗi và đang online thì chưa gửi, hiện hộp hỏi lại trong app (cùng kiểu hộp xác nhận chung, [Huỷ] đứng trước và nhận con trỏ, [Lưu] là nút chính đen, không đỏ vì không mất gì). Có lỗi hoặc offline thì báo ở khung lỗi như cũ, không hiện hộp. Form mới (tạo tay hoặc nhập) không hỏi.

```
┌────────────────────────────────┐
│ So với bản 2 đang dùng: thêm 2 │
│ trường, ẩn 1 trường. Lưu bản   │
│ mới?                           │
│                  [Huỷ] [Lưu]   │
└────────────────────────────────┘
```

- Câu: "So với bản <n> đang dùng: <các cụm>. Lưu bản mới?", n là số bản mới nhất trên máy; không nêu số bản sắp tạo. Các cụm theo thứ tự, nối bằng ", ": "thêm <k> trường", "ẩn <k> trường", "hiện lại <k> trường", "đổi nhãn <k> trường", "đổi Bắt buộc ở <k> trường", "thêm lựa chọn ở <k> trường", "đổi thứ tự trường", "đổi tiêu đề". Ví dụ "So với bản 2 đang dùng: thêm 2 trường, ẩn 1 trường, đổi nhãn 1 trường. Lưu bản mới?".
- Không đổi gì: "Không có gì khác bản <n> đang dùng. Vẫn lưu bản mới?"; bấm [Lưu] vẫn lưu.
- [Huỷ] hoặc Esc: đóng hộp, không gửi, phần đang sửa giữ nguyên, con trỏ về [Lưu bản mới]. [Lưu]: đóng hộp, nút [Lưu bản mới] chuyển sang đang gửi như cũ; lưu lỗi thì câu lỗi ở khung lỗi như cũ.

Code (tự lưu bản đang sửa, Could, cắt được, Dương duyệt 2026-11-12, A chốt câu chữ thay Dương; design §4.1 "Tự lưu bản đang sửa"): phần chưa bấm [Lưu bản mới] được tự giữ trên máy. Mở lại builder có phần đang sửa (tải lại, "← Quay lại" rồi mở lại, app bị tắt) thì dưới tiêu đề trang chỉ có dải nền vàng nhạt như dải khôi phục ở màn hình 4 (`builder-restore`, `role="status"`); các khối của builder chưa hiện tới khi chọn:

```
┌────────────────────────────────┐
│ ← Quay lại                     │
│ Sửa form: Khảo sát hộ gia đình │
│ Có phần đang sửa chưa lưu      │
│ (14:32).                       │
│ [Khôi phục]  [Bỏ]              │
└────────────────────────────────┘
```

- Giờ theo cách của danh sách phiếu như màn hình 4. [Khôi phục] là nút chính, [Bỏ] nút thường. [Bỏ] thì builder mở như chưa sửa gì.
- Form đã lên bản mới trong lúc sửa: sau [Khôi phục], dưới tiêu đề có dải (`builder-rebased`) "Đã khôi phục. Trong lúc bạn sửa, biểu mẫu đã lên bản <n>; <k> trường mới của bản đó được thêm vào cuối. Kiểm lại trước khi lưu.", không có trường mới thì bỏ cụm "; <k> trường mới…cuối"; nút [Đóng].
- Form lên bản mới **trong lúc builder đang mở** (vòng đồng bộ tải về, tech-debt N25): đã sửa gì thì cùng dải `builder-rebased`, câu "Trong lúc bạn sửa, biểu mẫu đã lên bản <n>; <k> trường mới của bản đó được thêm vào cuối. Kiểm lại trước khi lưu." (không có trường mới thì bỏ cụm giữa như trên), nút [Đóng]; hộp tóm tắt đang mở thì đóng, con trỏ về [Lưu bản mới]. Chưa sửa gì thì builder hiện bản mới, không có dải.
- Không có dải ở trang chủ: mở lại bằng "Sửa form" hoặc "+ Biểu mẫu mới" như thường.

Code (mẫu form có sẵn, Could, cắt được, Dương duyệt 2026-11-13, A chốt câu chữ thay Dương; design §4.1 "Mẫu có sẵn"): chỉ ở "Biểu mẫu mới", dưới tiêu đề trang (và dưới dải `builder-rebased` nếu có), trên khối Tiêu đề / Mã biểu mẫu, có một khối trắng (`builder-template`) như hàng "Loại trường" + [+ Thêm trường]: ô chọn có nhãn nhìn thấy "Bắt đầu từ mẫu", dòng đầu "Chọn mẫu…" rồi ba tên mẫu; cạnh đó nút thường [Dùng mẫu], khoá khi chưa chọn mẫu. Không có câu gợi ý thêm. Ở 360px ô chọn co lại, trang không tràn ngang. Sửa form đã lưu thì không có khối này.

```
┌────────────────────────────────┐
│ ← Quay lại                     │
│ Biểu mẫu mới                   │
│ Bắt đầu từ mẫu                 │
│ [Khảo sát hộ gia đình ▾] [Dùng mẫu] │
├────────────────────────────────┤
│ Tiêu đề [                    ] │
│ Mã biểu mẫu [                ] │
└────────────────────────────────┘
```

- Builder còn trống: bấm [Dùng mẫu] là điền ngay Tiêu đề, Mã biểu mẫu và danh sách trường; không chọn trường nào, khung lỗi cũ xoá đi, trang không cuộn, con trỏ ở lại nút.
- Builder đã có gì: hộp hỏi lại trong app "Thay phần đang sửa bằng mẫu "<tên mẫu>"? Phần đang sửa sẽ mất." [Huỷ] [Thay], [Thay] đỏ vì mất phần đang sửa. [Huỷ] hoặc Esc giữ nguyên.
- Sau đó sửa và [Lưu bản mới] như form tạo tay; offline vẫn dùng mẫu được, Lưu báo "Cần kết nối để lưu form" như cũ.

## 6. Thành viên (TV1-08, theo ADR 0003)

```
┌────────────────────────────────┐
│ ← Thành viên · Y tế Tân Lập    │
│ Thêm theo tên đăng nhập        │
│ [                          ]   │  member-username (ô nhiều dòng)
│ [                          ]   │
│ Mỗi dòng một tên, hoặc cách    │  gợi ý
│ nhau bằng dấu phẩy. Tối đa 50  │
│ tên mỗi lần.                   │
│ Vai trò [Điều tra viên ▾]      │  (owner chọn thêm Giám sát viên, Owner)
│ [          Thêm           ]    │
│ ⚠ Không có tên đăng nhập này   │  member-error (một tên, hoặc câu dừng)
│ Đã thêm 3/5 tên. Bỏ 1 tên trùng│  member-result-summary (nhiều tên)
│ ✓ lan  Đã thêm                 │  member-results
│ khong.co.ai  ⚠ Không có tên…   │
│ minh  Chưa gửi                 │
├────────────────────────────────┤
│ Lan (lan) · Owner              │
│ Minh (minh) · Điều tra viên [⋯]│  ⋯: Đổi vai trò, Rút khỏi tổ chức
├────────────────────────────────┤
│ (owner) Tên tổ chức [        ] │
│ (owner) [ ] Công khai tên tổ   │  org-public
│             chức               │
└────────────────────────────────┘
```

Supervisor chỉ thấy thao tác với điều tra viên. Rút người và tự hạ vai trò hỏi bằng hộp trong app: [Huỷ] [Rút] (đỏ) / [Huỷ] [Đổi vai trò]. Lỗi `last_owner`: "Tổ chức phải còn ít nhất một Owner".

Code (`client/src/pages/MembersPage.tsx`, luật hiển thị ở `client/src/members.ts`):
- Vào từ mục **Thành viên** trong menu (chỉ supervisor, owner thấy mục này; TV1-12 thay link cuối trang chủ). Link "← Quay lại" ở đầu trang về `#/` như màn hình 5, 8 (TV1-12, thay "← Về danh sách phiếu" ở cuối trang); có cả khi không đủ quyền ("Chỉ giám sát viên và Owner xem được trang này."). Cần mạng: offline hoặc mất mạng giữa chừng hiện "Cần kết nối mạng để quản lý thành viên" kèm nút **Thử lại**.
- Mỗi dòng (`member-<username>`), Owner trước: vòng chữ cái đầu tên; dòng 1 tên đậm + "(tên đăng nhập)" chữ nhạt, dòng 2 nhãn vai trò mỗi vai một màu (Owner tím, Giám sát viên xanh, Điều tra viên xám; chữ vẫn ghi vai trò). Hai dòng nên bỏ " · " giữa tên và vai trò (TV1-12 b2). Thay cho [⋯]: ô chọn **Đổi vai trò…** (chỉ Owner, các vai trò khác vai trò hiện tại) kèm nút **Đổi**, và nút **Rút**. Ô chọn chỉ để chọn, bấm [Đổi] mới gửi; [Đổi] khoá tới khi đã chọn vai trò, xong thì ô về "Đổi vai trò…" (TV1-12: đổi ngay khi ô đổi giá trị thì bấm mũi tên trên ô đang đóng là đổi luôn). Trình đọc màn hình: ô "Vai trò mới của <tên đăng nhập>", nút "Đổi vai trò <tên đăng nhập>". Supervisor chỉ có nút Rút ở dòng điều tra viên, không có thao tác ở dòng của mình.
- Ô Vai trò khi thêm: supervisor chỉ có "Điều tra viên". Lỗi hiện dưới form (`member-error`, bắt đầu bằng ⚠ như màn hình 1, 9; câu lỗi khi tải cũng vậy): "Không có tên đăng nhập này" (cả khi tài khoản bị khoá), "Người này đã là thành viên", "Không thêm được tài khoản quản trị", "Tổ chức phải còn ít nhất một Owner", "Máy chủ đang lỗi, thử lại sau". Tải danh sách lỗi thì hiện câu lỗi kèm nút "Thử lại" (TV1-12 b2: nút ở dòng riêng, ngoài vùng `role="alert"`, để trình đọc màn hình không đọc lẫn vào câu lỗi). Chưa có danh sách (lần tải đầu) thì trang chỉ có câu lỗi và nút. Đã có danh sách (ghi xong mà tải lại lỗi, hoặc lần đầu tải được danh sách mà cài đặt tổ chức lỗi) thì giữ form, chữ đang nhập và danh sách cũ, câu lỗi và nút nằm ngay trên danh sách, không dưới [Thêm]; khối Tổ chức chưa tải được thì hiện sau khi [Thử lại]. [Thử lại] khoá trong lúc đang ghi. Thêm từ 2 tên thì không theo luật này, xem dưới.
- **Thêm nhiều người** (Could, luật ở design §4.7): ô thêm là ô nhiều dòng, nhãn giữ nguyên, gợi ý "Mỗi dòng một tên, hoặc cách nhau bằng dấu phẩy. Tối đa 50 tên mỗi lần." gắn với ô bằng `aria-describedby`. Enter trong ô là xuống dòng, không gửi; Tab tới Vai trò rồi [Thêm]. Ô tắt viết hoa, tự sửa, kiểm chính tả vì bàn phím điện thoại đổi chữ là thêm nhầm người; khoá trong lúc đang gửi. [Thêm] khoá khi ô không ra tên nào. Đúng một tên thì như cũ: lỗi hiện một câu ở `member-error`, chữ giữ nguyên trong ô. Từ 2 tên:
  - Vượt giới hạn: "⚠ Tối đa 50 tên mỗi lần, danh sách đang có <n> tên", không gửi gì. Vai trò Owner: hỏi "Thêm <n> người với vai trò Owner?" [Huỷ] [Thêm]; Huỷ thì không gửi gì, chữ giữ trong ô.
  - Xong hiện dòng tổng kết "Đã thêm <a>/<n> tên." (có tên trùng thì thêm "Bỏ <d> tên trùng."; đọc qua vùng `role="status"` ẩn luôn có sẵn) và từng dòng: tên đậm + "Đã thêm" có dấu tích, "⚠ <câu lỗi>" hoặc "Chưa gửi". Không chỉ phân biệt bằng màu; tên dài tự ngắt dòng. Lỗi chung thì câu dừng ở `member-error`: "Cần kết nối mạng để quản lý thành viên", "Máy chủ đang lỗi, thử lại sau", "Bạn không có quyền làm việc này", "Bạn không còn thuộc tổ chức này".
  - Trong ô chỉ còn tên thử lại có ích, mỗi tên một dòng: "Không có tên đăng nhập này" và "Chưa gửi". Bảng kết quả mất khi có thao tác mới trên trang. Không có nút Dừng; "Đang thêm…" không đếm số tên để trình đọc màn hình khỏi đọc liên tục.
- Rút người khác hỏi "Rút <tên> (<tên đăng nhập>) khỏi tổ chức?". Tự hạ hỏi "Bạn sẽ mất quyền <vai trò> ngay, chỉ còn quyền <vai trò mới>. Tiếp tục?"; tự rút hỏi "Bạn sẽ rời tổ chức này ngay…". Xong thì đồng bộ để vai trò mới có hiệu lực rồi về trang chủ.
- Bố cục theo bản thiết kế khung 6a–6e (TV1-12 b2 p5): khối thêm người (nút [Thêm] rộng hết hàng, lỗi ngay dưới nút), khối danh sách, khối Tổ chức (Owner); thao tác "Đổi vai trò…" [Đổi] và [Rút] viền đỏ ở dòng dưới tên (chật thì [Rút] xuống dòng).
- Owner: ô **Tên tổ chức** kèm nút **Lưu tên** (bộ chọn dự án đổi tên sau vòng đồng bộ); ô **Công khai tên tổ chức** (`org-public`) lưu ngay khi bấm, hiện theo giá trị server trả về.

## 7. ~~Dự án (quản trị)~~

Bỏ. Admin dùng trang quản trị riêng, xem A1–A3 dưới đây.

## 8. Cài đặt

Theo ADR 0003 (TV1-07): hiện **tên đăng nhập** thay mã người dùng; Đăng xuất gọi thêm `POST /api/auth/logout` khi online (TV2-16). Máy lưu thông tin tài khoản từ bản cũ (chưa có tên đăng nhập) thì hiện mã người dùng tới lần đồng bộ kế tiếp; tài khoản cũ có tên đăng nhập trùng mã.

Mở từ mục "Cài đặt" trong menu (TV1-12 thay nút trên header). Đọc từ IndexedDB, dùng được khi offline (trừ Đổi mật khẩu, cần mạng). Có code (TV1-12 b1): link "← Quay lại" đầu trang về `#/` (chưa thuộc tổ chức nào thì về màn hình 9).

```
┌────────────────────────────────┐
│ ← Cài đặt                      │
├────────────────────────────────┤
│ Tài khoản                      │
│ Dương                          │
│ Tên đăng nhập: duong           │  settings-username
│ [Sao chép] [Chia sẻ]           │
│ ✓ Đã sao chép tên đăng nhập    │  username-copied
│ (Gửi tên này cho giám sát viên │  chưa thuộc tổ chức nào
│  của tổ chức để được thêm vào.)│
│ (Giám sát viên hoặc Owner cần  │  đã thuộc tổ chức
│  tên này nếu muốn thêm bạn vào │
│  tổ chức khác.)                │
├────────────────────────────────┤
│ Đổi mật khẩu                   │
│ [     Đổi mật khẩu…          ] │  aria-expanded; bấm thì mở:
│ Mật khẩu hiện tại [          ] │
│ Mật khẩu mới [               ] │
│ Nhập lại mật khẩu mới [      ] │
│ [Đổi mật khẩu] [Huỷ]           │
│ ⚠ Mật khẩu hiện tại không đúng │  change-password-error
│ ✓ Đã đổi mật khẩu. Các máy khác│  change-password-done (khối đã đóng)
│   cần đăng nhập lại.           │
├────────────────────────────────┤
│ Dung lượng                     │
│ Đã dùng 1,2 MB / 2,0 GB        │  settings-storage
│ ⚠ Bộ nhớ gần đầy (đã dùng 85%).│  storage-warning (từ 80%)
│ [    Dọn ảnh đã tải lên      ] │  cleanup-photos-button
│ Chưa có ảnh đã tải lên nào trên│  cleanup-photos-empty (nút khoá)
│  máy.                          │
│ ✓ Đã dọn 12 ảnh (3,5 MB).      │  cleanup-photos-done
├────────────────────────────────┤
│ Dữ liệu trên máy               │  settings-device
│ Tổ chức "Y tế xã Tân Lập"      │  chữ nhạt
│ Biểu mẫu: 3                    │  settings-form-count
│ Thay đổi chờ gửi: 2            │  settings-pending-ops
├────────────────────────────────┤
│ Giao diện                      │  settings-theme (radiogroup)
│ (•) Theo máy                   │
│ ( ) Sáng                       │
│ ( ) Tối                        │
├────────────────────────────────┤
│ Cài lên màn hình chính         │  settings-install
│ Android: mở bằng Chrome, bấm   │
│  menu ⋮ rồi chọn "Cài đặt ứng  │
│  dụng" hoặc "Thêm vào màn hình │
│  chính".                       │
│ iPhone: mở bằng Safari, bấm    │
│  nút Chia sẻ rồi chọn "Thêm    │
│  vào màn hình chính". Trên     │
│  iPhone phải cài thì dữ liệu   │
│  chưa gửi mới không bị xoá sau │
│  7 ngày không mở.              │
├────────────────────────────────┤
│ [   Xoá dữ liệu trên máy     ] │  wipe-data-button
│ ✓ Đã xoá dữ liệu trên máy. Biểu│  wipe-data-done
│   mẫu và phiếu sẽ tải lại từ   │
│   máy chủ khi có mạng.         │
│ [Đăng xuất]                    │  logout-button
│ Còn dữ liệu chưa gửi ở dự án   │  logout-blocked (khi bị khoá,
│ "Y tế xã Tân Lập". Đồng bộ     │   dùng chung cho hai nút)
│ xong mới xoá dữ liệu hoặc đăng │
│ xuất được.                     │
└────────────────────────────────┘
```

- Chưa có `userId` (chưa gọi được `/me` lần nào): hiện "Chưa có, cần kết nối mạng một lần", không có hai nút dưới đây.
- **[Sao chép] [Chia sẻ]** (design §4.7; Could): một hàng ngay dưới dòng tên đăng nhập, trên câu hướng dẫn, nút thường nền trắng có viền, cao 44px; trình đọc màn hình nghe "Sao chép tên đăng nhập", "Chia sẻ tên đăng nhập". Offline vẫn bấm được. [Sao chép] chỉ chép đúng tên; xong có dòng xanh có dấu tích "Đã sao chép tên đăng nhập" dưới hàng nút (`username-copied`, báo cho trình đọc màn hình qua vùng `role="status"` ẩn luôn có sẵn), giữ tới khi bấm nút khác hoặc rời trang. Không chép được: "⚠ Không sao chép được. Hãy chọn tên đăng nhập rồi chép tay." (`username-action-error`, `role="alert"`). [Chia sẻ] mở hộp chia sẻ của máy với chữ "Tên đăng nhập của tôi: <tên>", trình duyệt không có thì không hiện nút. Chia sẻ xong hoặc huỷ không báo gì; lỗi khác: "⚠ Không chia sẻ được. Hãy dùng nút Sao chép.".
- **Đổi mật khẩu** (design §4.7, US-13; Dương chốt 2026-10-26): chỉ hiện khi đã có thông tin tài khoản. Khối ngay dưới Tài khoản chỉ có nút [Đổi mật khẩu…] (`aria-expanded`) để trang gọn và trình duyệt không tự điền mật khẩu mỗi lần mở Cài đặt. Bấm thì mở ba ô "Mật khẩu hiện tại", "Mật khẩu mới", "Nhập lại mật khẩu mới" (`autocomplete` `current-password` / `new-password`) kèm [Đổi mật khẩu] [Huỷ], con trỏ vào ô đầu. [Huỷ] hoặc bấm lại [Đổi mật khẩu…] thì đóng khối, xoá chữ đã gõ, con trỏ về nút. Kiểm trước khi gửi, theo thứ tự: "Nhập mật khẩu hiện tại", "Mật khẩu cần từ 8 đến 128 ký tự", "Mật khẩu nhập lại không khớp". Đang gửi: vòng xoay trên nút, chữ phụ "Đang đổi mật khẩu…". Lỗi (`change-password-error`, ⚠, `role="alert"`, khối giữ mở): `wrong_password` "Mật khẩu hiện tại không đúng", `too_many_requests` "Thử lại sau ít phút", máy chủ lỗi "Máy chủ đang lỗi, thử lại sau", mất mạng giữa chừng "Cần kết nối mạng để đổi mật khẩu". Offline: [Đổi mật khẩu] khoá, dưới nút có câu "Cần kết nối mạng để đổi mật khẩu" (`change-password-offline`, gắn vào nút bằng `aria-describedby`). Đổi xong: đóng khối, xoá chữ, con trỏ về [Đổi mật khẩu…], dòng xanh có dấu tích "Đã đổi mật khẩu. Các máy khác cần đăng nhập lại." (`change-password-done`, báo cho trình đọc màn hình qua vùng `role="status"` ẩn luôn có sẵn); mở lại khối thì dòng này mất. Máy đang dùng vẫn đăng nhập.
- Trình duyệt không có `storage.estimate`: ẩn dòng dung lượng và thanh; khối Dung lượng vẫn có tiêu đề và nút [Dọn ảnh đã tải lên].
- **Cảnh báo dung lượng gần đầy** (design §4.2; Could, Dương duyệt 2026-11-11): đã dùng từ 80% hạn mức thì dưới thanh dung lượng có dòng nền vàng (`storage-warning`, kiểu `.warning`) "⚠ Bộ nhớ gần đầy (đã dùng n%). Đầy rồi thì không lưu được phiếu và ảnh mới. Bấm Đồng bộ để gửi dữ liệu lên máy chủ, rồi bấm Dọn ảnh đã tải lên." (n làm tròn xuống). "Đồng bộ" là nút trên header, "Dọn ảnh đã tải lên" là nút ngay dưới. Câu có sẵn khi mở trang nên không dùng `role="alert"`. Trình duyệt không báo hạn mức thì không có dòng này (như không có thanh).
- **Dọn ảnh đã tải lên** (design §4.2, §5.6; Must, trả tech-debt N23): nút thường rộng hết hàng [Dọn ảnh đã tải lên] (`cleanup-photos-button`) cuối khối Dung lượng, dưới dòng cảnh báo nếu có; offline vẫn bấm được. Tính trên mọi tổ chức đang tham gia có dữ liệu trên máy. Không có ảnh nào server đã có: nút khoá, dưới nút có dòng chữ nhạt "Chưa có ảnh đã tải lên nào trên máy." (`cleanup-photos-empty`, gắn vào nút bằng `aria-describedby`). Bấm → hộp xác nhận "Xoá n ảnh đã tải lên khỏi máy này (x MB)? Ảnh vẫn còn trên máy chủ, mở lại phiếu khi có mạng thì tự tải về. Ảnh chưa gửi được giữ nguyên." [Huỷ] [Dọn ảnh] (nút đỏ; n và x là số ảnh và tổng dung lượng lúc bấm). Có ảnh chưa gửi mồ côi (nợ N27, design §5.6) thì nút tính cả chúng và câu hỏi đổi thành "Xoá n ảnh khỏi máy này (x MB)? Trong đó k ảnh chưa gửi đã bị bỏ khỏi phiếu hoặc thuộc phiếu đã xoá: xoá rồi không lấy lại được. Ảnh đã tải lên vẫn còn trên máy chủ. Ảnh chưa gửi của phiếu đang dùng được giữ nguyên.". Đồng ý → dòng xanh có dấu tích "Đã dọn n ảnh (x MB)." dưới nút (`cleanup-photos-done`, số thật đã xoá, báo cho trình đọc màn hình qua vùng `role="status"` ẩn luôn có sẵn), dòng "Đã dùng" đọc lại. Lỗi: "⚠ Không dọn được ảnh. Thử lại sau." (`cleanup-photos-error`, `role="alert"`), có thể đi cùng dòng "Đã dọn …" nếu đã dọn được một phần. Ảnh chưa gửi của phiếu đang dùng không bị đụng; ảnh đã dọn thì mở lại phiếu khi có mạng tự tải về (màn hình 4).
- **Dữ liệu trên máy** (design §4.2; Could, Dương duyệt 2026-11-08): khối ngay dưới Dung lượng, tiêu đề "Dữ liệu trên máy", dòng chữ nhạt `Tổ chức "<tên tổ chức đang chọn>"`, rồi "Biểu mẫu: n" (`settings-form-count`, mỗi form tính một dù có nhiều phiên bản) và "Thay đổi chờ gửi: n" (`settings-pending-ops`, số op trong outbox, kể cả op lỗi). Chỉ đếm tổ chức đang chọn; đồng bộ xong số tự đổi. Chưa thuộc tổ chức nào, hoặc máy chưa có dữ liệu của tổ chức đó, thì không có khối. Đã cài hay chưa vẫn chỉ nói ở khối "Cài lên màn hình chính".
- **Đăng xuất** chỉ bật khi mọi dự án không còn dữ liệu chưa gửi (`hasUnsentData`). Bấm → hộp xác nhận "Đăng xuất khỏi máy này? Đăng nhập lại cần có mạng." [Huỷ] [Đăng xuất]. Đồng ý → xoá mọi CSDL dự án, cache `me`/`forms` của SW và token, về màn hình 1. Nút khoá thì dòng `logout-blocked` gắn vào nút (`aria-describedby`), trình đọc màn hình đọc lý do khi tới nút. Lúc bấm [Đăng xuất] trong hộp mới thấy còn dữ liệu chưa gửi (vd. vừa lưu ở tab khác) thì không xoá gì, báo "⚠ Còn dữ liệu chưa gửi ở dự án …" (`role="alert"`, dưới nút).
- **Xoá dữ liệu trên máy** (design §4.2, §9; trả một phần tech-debt N27): nút viền đỏ rộng hết hàng [Xoá dữ liệu trên máy] (`wipe-data-button`) đầu khối cuối, trên [Đăng xuất]; offline vẫn bấm được. Cùng điều kiện khoá với Đăng xuất (mọi tổ chức trên máy không còn dữ liệu chưa gửi); khoá thì hai nút dùng chung dòng `logout-blocked` "Còn dữ liệu chưa gửi ở dự án "…". Đồng bộ xong mới xoá dữ liệu hoặc đăng xuất được." ngay dưới [Đăng xuất], cả hai nút gắn vào dòng này bằng `aria-describedby`. Bấm → hộp xác nhận "Xoá biểu mẫu, phiếu và ảnh của mọi tổ chức khỏi máy này? Dữ liệu vẫn còn trên máy chủ, có mạng thì app tải lại. Phần đang nhập dở chưa lưu cũng bị xoá. Bạn vẫn đăng nhập." [Huỷ] [Xoá dữ liệu] (nút đỏ). Đồng ý → ở lại Cài đặt, dòng xanh có dấu tích "Đã xoá dữ liệu trên máy. Biểu mẫu và phiếu sẽ tải lại từ máy chủ khi có mạng." ngay dưới nút (`wipe-data-done`, báo cho trình đọc màn hình qua vùng `role="status"` ẩn luôn có sẵn), dòng "Đã dùng" đọc lại. Lúc bấm [Xoá dữ liệu] mới thấy còn dữ liệu chưa gửi thì không xoá gì, báo "⚠ Còn dữ liệu chưa gửi ở dự án …" (`role="alert"`, dưới [Đăng xuất]) như Đăng xuất. Lỗi: "⚠ Không xoá được dữ liệu trên máy. Thử lại sau." (`wipe-data-error`, `role="alert"`, dưới nút).
- **Giao diện** (Could, Dương duyệt 2026-11-19): khối ngay dưới Dữ liệu trên máy (hoặc dưới Dung lượng khi không có khối đó), tiêu đề "Giao diện", ba ô chọn một kiểu `.opt` như màn hình 4: "Theo máy" (mặc định), "Sáng", "Tối"; trình đọc màn hình nghe nhóm "Giao diện". Chọn là đổi ngay, không có nút Lưu, không có câu báo. Theo máy thì đổi theo chế độ của máy cả khi đang mở app. Lựa chọn nhớ trên máy này (localStorage, không theo tài khoản), offline vẫn dùng được; Đăng xuất và Xoá dữ liệu trên máy không xoá. Trang quản trị dùng cùng lựa chọn, không có ô chọn riêng. Trình duyệt chặn bộ nhớ thì lựa chọn chỉ giữ tới khi đóng trang, lần sau về Theo máy.
- Đang mở từ app đã cài (design §4.3): mục cài chỉ ghi "Đã cài lên màn hình chính." (dòng chữ xanh có dấu tích).
- Bố cục theo bản thiết kế khung 8a–8c (TV1-12 b2 p6): bốn khối Tài khoản, Dung lượng, Cài lên màn hình chính, Đăng xuất (sau thêm Đổi mật khẩu và Dữ liệu trên máy, cùng kiểu khối; khối Dung lượng sau thêm nút dọn ảnh). Tên hiển thị chữ to, tên đăng nhập phông đều nền vàng nhạt, câu hướng dẫn chữ nhạt. Dưới dòng dung lượng có thanh tiến độ (`aria-hidden`, chữ đã nói con số); trình duyệt không báo hạn mức thì không vẽ thanh (`usagePercent`). [Xoá dữ liệu trên máy] và [Đăng xuất] viền đỏ rộng hết hàng; bị khoá thì xám như mọi nút khoá, dòng giải thích nền vàng ngay dưới [Đăng xuất].

## 9. Tổ chức (TV1-15)

Vào từ mục **Tổ chức** trong menu (TV1-12) hoặc "Tổ chức khác…" ở bộ chọn dự án.

```
┌────────────────────────────────┐
│ ← Quay lại                     │
│ Tổ chức                        │
│ Tên đăng nhập của bạn: minh    │
│ [Sao chép] [Chia sẻ]           │  như màn hình 8
│ Gửi tên này cho giám sát viên  │
│ của tổ chức để được thêm vào.  │
├────────────────────────────────┤
│ Tổ chức công khai              │  directory
│  Y tế xã Tân Lập               │
│  HTX Nông nghiệp               │
│  (rỗng: Chưa có tổ chức công   │
│   khai nào)                    │
├────────────────────────────────┤
│ Yêu cầu của bạn                │  org-requests
│  HTX Rau sạch                  │
│  Đang chờ duyệt         [Huỷ]  │
│  (hoặc: Bị từ chối: <lý do>)   │
├────────────────────────────────┤
│ Mở tổ chức mới                 │
│ Tên [                        ] │  org-request-name
│ Ghi chú cho quản trị [       ] │
│ [       Gửi yêu cầu       ]    │
│ ✓ Đã gửi yêu cầu               │  org-request-sent
└────────────────────────────────┘
```

Vào được từ bộ chọn dự án ("Tổ chức khác…") và là màn hình mặc định khi chưa thuộc tổ chức nào. Cần mạng, trừ [Sao chép] [Chia sẻ]: hai nút này giống màn hình 8, nằm cùng chỗ ở cả khối chào lẫn khối trắng.

Có code (TV1-15, `client/src/pages/OrgsPage.tsx`): là trang chủ thì có thêm dòng "Bạn chưa thuộc tổ chức nào." và không có link "← Về danh sách phiếu"; mở từ bộ chọn thì có link đó ở cuối trang (TV1-12 sau audit UI đổi thành "← Quay lại" đầu trang, xem đoạn cuối). Đang chờ danh sách (online, chưa lỗi): "Đang tải…" (`directory-loading`, TV1-12 b1). `data-testid`: `orgs`, `orgs-username`, `directory`, `directory-empty`, `org-request-name`, `org-request-note`, `org-request-error`, `org-requests`, `org-request-status`. Câu chữ: design §4.7.

Code (TV1-12 b2 p5, theo bản thiết kế khung 9a–9e): là trang chủ thì dòng "Bạn chưa thuộc tổ chức nào.", tên đăng nhập và câu hướng dẫn nằm trong khối chào nền vàng nhạt; mở từ bộ chọn thì là khối trắng. Tên đăng nhập phông đều, cỡ to. Câu lỗi (ngoại tuyến, máy chủ lỗi) ngay dưới khối tên. Danh sách chưa tải được (ngoại tuyến hoặc máy chủ lỗi) thì ẩn cả khối "Tổ chức công khai"; đã tải rồi mới mất mạng thì giữ; đang tải thì có vòng xoay kèm "Đang tải…". Mỗi tổ chức công khai có ô chữ cái, chỉ để đọc. "Yêu cầu của bạn": tên và trạng thái hai dòng nên bỏ " · "; trạng thái có biểu tượng và màu như trạng thái phiếu (chờ: đồng hồ xám, bị từ chối: đỏ, đã duyệt: tích xanh, đã huỷ: xám), [Huỷ] là nút phụ. Sau audit/critique UI (TV1-12, Dương chốt 2026-10-24/25): "← Quay lại" ở đầu trang như màn hình 5, 6, 8 (trang chủ của người mới thì không có), thay "← Về danh sách phiếu" ở cuối trang; khối "Yêu cầu của bạn" nằm ngay trên khối "Mở tổ chức mới"; gửi thành công thì ngay dưới nút có dòng xanh có dấu tích "Đã gửi yêu cầu" (`org-request-sent`, báo cho trình đọc màn hình qua vùng `role="status"` ẩn luôn có sẵn), gõ lại ô, gửi lại, Huỷ hay gặp lỗi thì dòng này mất; [Huỷ] có tên đọc ra "Huỷ yêu cầu <tên tổ chức>".

---

# Trang quản trị (`/admin/`, TV1-16)

Tách khỏi PWA (design §4.9): bố cục cho máy tính, luôn online, không lưu gì trên máy ngoài token phiên trong `sessionStorage`. Thanh trên: "Quản trị · Yêu cầu (n) · Tổ chức · Tài khoản · [tên admin] Đăng xuất". Đường dẫn: A1 `/admin/#/`, A2 `/admin/#/projects`, A3 `/admin/#/users`. Kết quả thao tác hiện một dòng trên bảng ("Đã duyệt: … (mã p-…)", lỗi bắt đầu bằng ⚠); phiên bị thu hồi thì về form đăng nhập với "Phiên đăng nhập hết hạn, đăng nhập lại". Tải danh sách lần đầu bị lỗi (lỗi có mã, máy chủ lỗi, mất mạng) thì chỉ có dòng lỗi, không còn "Đang tải…"; không có nút Thử lại: A3 bấm [Tìm], A1/A2 chuyển mục trên thanh trên rồi quay lại hoặc tải lại trang.

Bố cục theo bản thiết kế khung A0–A2b (TV1-12 b2 p7): đăng nhập là thẻ giữa màn hình (logo + "Quản trị", nút rộng hết hàng); "Cần kết nối mạng" và "Phiên đăng nhập hết hạn…" nền vàng (không phải lỗi của người dùng), lỗi khác chữ đỏ. Thanh trên: logo, "Quản trị", hai mục dạng viên (mục đang xem nền vàng nhạt, gạch vàng dưới), tên admin chữ nhạt, [Đăng xuất] nút thường nhỏ. Dòng kết quả: thành công nền xanh nhạt có dấu tích (`role="status"`), lỗi nền đỏ nhạt bắt đầu bằng ⚠ (`role="alert"`); cả hai `admin-notice`. Thao tác xong mà con trỏ bàn phím mất chỗ (dòng vừa duyệt/từ chối biến mất, hàng Thêm Owner đóng, [Mở] thành [Khoá]) thì con trỏ về dòng kết quả, không phải Tab lại từ đầu trang. Bảng trong khối bo góc, tên đậm, cột Lúc chữ nhạt, nút căn phải. Ở 360 px bảng cuộn ngang trong khung.

Bảng A1, A2, A3: ô đầu mỗi dòng (tên tổ chức, tên đăng nhập) là header dòng (`th scope="row"`) để trình đọc màn hình đọc kèm khi đi qua từng ô trong dòng; nhìn như ô thường (design §11.3). Hàng mở rộng ngay dưới dòng vẫn là ô thường.

## A1. Yêu cầu mở tổ chức

```
┌──────────────────────────────────────────────────────────────────┐
│ Tên tổ chức    Người gửi      Lúc          Ghi chú               │
│ HTX Rau sạch   Hoa (hoa)      12/10 09:12  Khảo sát 200 hộ…      │
│                                       [Duyệt] [Từ chối…]         │
│ (rỗng: Không có yêu cầu nào đang chờ)                            │
└──────────────────────────────────────────────────────────────────┘
Từ chối… mở ô nhập lý do (bắt buộc) rồi [Xác nhận từ chối] (khoá tới khi có lý do). [Duyệt] không hỏi lại.
```

- Ghi chú rỗng hiện "—". Rỗng cả danh sách: khối có biểu tượng hộp thư + "Không có yêu cầu nào đang chờ".
- [Từ chối…]: dòng đó nền vàng nhạt, ô "Lý do từ chối" (nhiều dòng) + [Xác nhận từ chối] (đỏ) + [Huỷ] ở hàng ngay dưới (`request-expand-<id>`). Mở thì con trỏ vào ô lý do; [Huỷ] trả con trỏ về [Từ chối…].

## A2. Tổ chức

```
┌──────────────────────────────────────────────────────────────────┐
│ Tên            Owner     Thành viên  Trạng thái                  │
│ Y tế Tân Lập   lan       5           Đang dùng   [Khoá]          │
│ HTX Rau sạch   hoa       2           Đã khoá     [Mở]            │
│                                       [Thêm Owner…]              │
└──────────────────────────────────────────────────────────────────┘
Khoá hỏi xác nhận: "Khoá "<tên>"? Mọi thành viên sẽ không đồng bộ được với tổ chức này." Mở không hỏi.
Thêm Owner… mở ô "Tên đăng nhập của Owner mới" + [Thêm làm Owner], dưới ô: "Owner cũ vẫn giữ quyền; muốn bỏ thì Owner rút ở màn hình Thành viên." Owner rỗng hiện "Chưa có Owner".
```

- Mã tổ chức `p-…` chữ nhỏ nhạt dưới tên. "Chưa có Owner" chữ nghiêng nhạt. Trạng thái có biểu tượng: "Đang dùng" tích xanh, "Đã khoá" ổ khoá xám.
- [Thêm Owner…] (`aria-expanded`, `aria-controls`) mở ô ở hàng ngay dưới dòng (`project-expand-<id>`), dòng đó nền vàng nhạt.

## A3. Tài khoản (Could, cắt được)

```
Tìm theo tên đăng nhập [          ] [Tìm]
┌──────────────────────────────────────────────────────────────────────────────┐
│ Tên đăng nhập   Tạo lúc      Tổ chức  Trạng thái                             │
│ hoa             10/10 08:30  2        Đang dùng  [Khoá] [Cấp lại mật khẩu]   │
│ Hoa                                              [Thu hồi phiên]             │
│   Mật khẩu tạm: ab12cd34ef56 (chỉ hiện một lần)                              │
│ cu              01/10 07:00  0        Đã khoá    [Mở khoá] [Xoá]             │
│ (rỗng: Không tìm thấy tài khoản nào)                                         │
└──────────────────────────────────────────────────────────────────────────────┘
(nhận đủ 50: Chỉ hiện 50 tài khoản đầu, gõ thêm để thu hẹp)
```

- Mở là tải danh sách không lọc; [Tìm] (hoặc Enter) lọc theo chuỗi con của tên đăng nhập. Tên hiển thị chữ nhỏ nhạt dưới tên đăng nhập. Trạng thái có biểu tượng như A2.
- [Khoá] viền đỏ, hỏi lại bằng hộp xác nhận nút đỏ; [Cấp lại mật khẩu] hỏi lại, nút xác nhận không đỏ; [Thu hồi phiên] không hỏi. Chữ hộp xác nhận ở design §4.9. Tài khoản đã khoá chỉ có nút thường [Mở khoá] (Could, Dương cho phép 2026-12-09), hỏi lại, nút xác nhận không đỏ, và nút [Xoá] viền đỏ (Could, Dương cho phép 2026-12-09), hỏi lại bằng hộp xác nhận nút đỏ; xoá xong dòng biến mất.
- Kết quả ở dòng kết quả: "Đã khoá: <tên>", "Đã cấp mật khẩu tạm cho <tên>", "Đã thu hồi phiên: <tên>", "Đã mở khoá: <tên>", "Đã xoá: <tên>"; lỗi xoá theo mã (chữ ở design §4.9), lỗi tự khoá/tự thu hồi "⚠ Không tự khoá hay tự thu hồi phiên của chính mình được".
- Mật khẩu tạm phông đều nền vàng nhạt ở hàng ngay dưới dòng (`user-expand-<tên đăng nhập>`), dòng đó nền vàng nhạt; mất khi thao tác khác, tìm, chuyển trang hay tải lại.

Không màn hình nào hiện form, phiếu, ảnh của tổ chức.
