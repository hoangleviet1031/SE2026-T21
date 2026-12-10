# Yêu cầu: user story, tiêu chí chấp nhận và truy vết

- **Phiên bản:** 0.50 (2026-12-10)
- **Liên quan:** vấn đề, kết quả mong muốn và phạm vi ở [design.md §1](design.md#1-mục-tiêu-và-phạm-vi); người dùng, mâu thuẫn và kịch bản ở [§2](design.md#2-người-dùng-và-kịch-bản-chính); kịch bản chất lượng ở [§11.4](design.md#114-kịch-bản-chất-lượng); mã test ở [§10.1](design.md#101-ma-trận-e2e-bắt-buộc) và [ADR 0002](adr/0002-multi-tenancy.md#kiểm-chứng).

File này nối **vấn đề → kết quả → story → tiêu chí → test → ticket/PR**, để mỗi người trả lời được "yêu cầu này vì sao có và repo chứng minh nó ở đâu" (Lecture 03). Spec chi tiết vẫn ở design.md; ở đây chỉ ghi hành vi người dùng thấy được.

Story viết **sau** khi phần lớn đã có code, để truy vết lại những gì đã làm, không phải yêu cầu mới. Người dùng và nhu cầu là **giả định** của nhóm, chưa phỏng vấn nhóm khảo sát thật (design §1 "Giả định", §14 câu 1).

**Quy ước:** `US-xx` là story; mã test như design §10.1. "Mức" theo MoSCoW ở design §1. Đổi hành vi thì sửa story và tiêu chí cùng PR với design.md, thêm dòng vào "Lịch sử" cuối file.

## Kết quả mong muốn (từ design §1)

| Mã | Kết quả | Story phục vụ |
|---|---|---|
| K1 | Không mất phiếu: mọi phiếu đã lưu trên máy lên server đúng một lần | US-01, US-02, US-03, US-04, US-06 |
| K2 | Không ghi đè âm thầm: hai nơi cùng sửa thì người dùng thấy và tự chọn | US-05, US-06, US-14, US-15 |
| K3 | Không phải nhập lại: giám sát viên có dữ liệu dạng bảng ngay từ app | US-07, US-08 |
| K4 | Không lẫn dữ liệu giữa các tổ chức, kể cả với người vận hành | US-09, US-10, US-11, US-12, US-13 |

## User story

### US-01 · Nhập phiếu khi không có mạng · Must

*Là điều tra viên, tôi muốn mở app và nhập phiếu khi không có mạng, để làm việc ở nơi không có sóng mà không phải ghi giấy rồi nhập lại.*

- **Given** app đã cài và đã mở một lần khi có mạng, **when** tôi mở app lúc không có mạng, **then** app mở được và tôi tạo được phiếu mới.
- **Given** tôi đã lưu 10 phiếu khi offline, **when** có mạng trở lại, **then** server có đủ 10 phiếu, mỗi phiếu version 1, và nhãn đổi thành "Đã đồng bộ".
- **Given** còn phiếu chưa gửi, **when** tôi đóng tab rồi mở lại, **then** phiếu vẫn còn và tự đồng bộ khi có mạng.
- **Given** còn dữ liệu chưa gửi ở bất kỳ dự án nào, **when** tôi mở Cài đặt, **then** nút Đăng xuất bị khoá và đọc kèm lý do; lúc bấm [Đăng xuất] trong hộp xác nhận mới thấy còn dữ liệu chưa gửi (vd. tab khác vừa lưu) thì báo "⚠ Còn dữ liệu chưa gửi ở dự án …", không xoá phiếu, CSDL dự án hay cache `me`/`forms`.
- **Given** còn dữ liệu chưa gửi (op chờ gửi, phiếu nháp) ở bất kỳ tổ chức nào, **when** tôi mở Cài đặt, **then** nút [Xoá dữ liệu trên máy] bị khoá và đọc kèm lý do như Đăng xuất; **given** không còn gì chưa gửi, **when** tôi xác nhận xoá, **then** phiếu, biểu mẫu và ảnh mất khỏi máy nhưng tôi vẫn đăng nhập, có mạng thì phiếu đã lên server tải lại; lúc bấm xác nhận mới thấy còn dữ liệu chưa gửi thì báo ⚠ và không xoá gì.
- (Could) **Given** tôi đang chọn một tổ chức, **when** mở Cài đặt, **then** khối "Dữ liệu trên máy" hiện số biểu mẫu và số thay đổi chờ gửi của tổ chức đó; lưu phiếu khi offline thì số chờ gửi tăng, đồng bộ xong tự về 0.
- (Could) **Given** bộ nhớ trình duyệt đã dùng từ 80% hạn mức, **when** mở Cài đặt, **then** khối Dung lượng có câu "⚠ Bộ nhớ gần đầy (đã dùng n%)…" gợi ý Đồng bộ rồi bấm Dọn ảnh đã tải lên; dưới 80% hoặc trình duyệt không báo hạn mức thì không có câu đó.
- **Given** đang ở trang nhập phiếu, **when** có phiên bản mới và tôi bấm [Tải lại], **then** app hỏi "Nội dung đang nhập sẽ được giữ, mở lại phiếu để khôi phục. Tải lại?"; Huỷ thì giữ nguyên chỗ đang nhập.
- (Could) **Given** tôi đang gõ phiếu mà chưa bấm Lưu, **when** trang bị tải lại hoặc tôi bấm "← Quay lại" rồi mở lại phiếu, **then** app hỏi [Khôi phục] / [Bỏ]; Khôi phục thì có lại chữ đã gõ (cả ảnh đã chọn), trong lúc đó phiếu không đổi trạng thái và không có op nào; phiếu đã bị sửa ở nơi khác thì trường cả hai cùng sửa giữ bản mới và hiện chữ tôi đã gõ.
- **Given** tôi đang mở một phiếu và vòng đồng bộ vừa tải về bản mới của phiếu đó, **when** tôi bấm Lưu, **then** trường chỉ nơi khác sửa giữ bản mới, trường chỉ tôi sửa lấy chữ của tôi; trường cả hai cùng sửa thì chưa lưu, form hiện bản mới và báo "Chưa lưu. Phiếu vừa được sửa ở nơi khác, trường sau giữ bản mới. Nhập lại nếu cần rồi bấm Lưu:" kèm chữ tôi đã gõ.
- (Could) **Given** tôi đang gõ một phiếu mới chưa Lưu lần nào, **when** app bị tắt rồi tôi mở lại (vào trang chủ), **then** trang chủ có dải "Phiếu đang nhập dở, chưa lưu" dẫn về phiếu đó để khôi phục; Lưu xong thì dải mất.
- (Could) **Given** tôi đang mở một phiếu sửa được, **when** bấm [Nhân bản phiếu], **then** tôi có phiếu mới chưa lưu điền sẵn giá trị đang hiện, theo form mới nhất, không kèm ảnh và vị trí; trước khi Lưu không có phiếu và op nào, phiếu gốc không đổi; Lưu thì lên server thành phiếu riêng, người tạo là tôi. Phiếu xung đột, đã xoá, hoặc phiếu người khác khi tôi là điều tra viên thì không có nút. Không ghi được vào máy thì ở lại phiếu gốc và báo, bấm lại được.
- (Could) **Given** tôi đã lưu vài phiếu của một form trên máy, **when** mở phiếu khác của form đó và gõ vào ô chữ, **then** ô gợi ý các giá trị đã nhập ở phiếu khác (mới trước, không trùng lặp kể cả khác hoa thường, khoảng trắng); không gợi ý giá trị của phiếu đã xoá hay của chính phiếu đang mở; ô số, ngày, chọn, ảnh, vị trí không có gợi ý.
- **Given** tôi lưu phiếu (kể cả nháp), **when** lưu xong, **then** app xin trình duyệt giữ bộ nhớ (`storage.persist()`); **given** trình duyệt thiếu API bắt buộc (vd. Web Locks), **when** mở app, **then** hiện "Trình duyệt không được hỗ trợ" thay cho app.

### US-02 · Lưu nháp khi phiếu chưa đủ · Must

*Là điều tra viên, tôi muốn lưu phiếu dù còn thiếu trường bắt buộc, để không mất phần đã nhập khi phải đi tiếp; giám sát viên thì muốn chỉ nhận phiếu đủ.*

- **Given** phiếu thiếu trường bắt buộc, **when** tôi bấm Lưu, **then** phiếu lưu với nhãn "Nháp", hiện danh sách lỗi và không lên server.
- **Given** phiếu nháp, **when** tôi sửa cho đủ rồi Lưu, **then** phiếu thành "Chờ đồng bộ" và lên server ở vòng đồng bộ kế tiếp.
- **Given** phiếu "Chờ đồng bộ" tôi sửa thành nháp trong lúc op cũ còn chờ gửi, **when** op cũ gặp `409` hay `4xx`, **then** dữ liệu nháp không lên server, phiếu vẫn "Nháp" (bản server được gộp vào nháp, trường xung đột giữ giá trị nháp); điền đủ rồi Lưu thì gửi bản gộp.
- **Given** phiếu "Đã đồng bộ", **when** tôi sửa cho thiếu trường bắt buộc rồi Lưu, **then** phiếu thành "Nháp", không có op, server giữ bản cũ; điền đủ rồi Lưu thì lên bản mới.

### US-03 · Ảnh kèm phiếu lên đủ · Must

*Là điều tra viên, tôi muốn chụp ảnh và lấy GPS cho phiếu khi offline, và biết chắc ảnh đã lên server. Là giám sát viên, tôi muốn xem được ảnh trong phiếu do máy khác tạo.*

- **Given** phiếu có 2 ảnh lưu khi offline, **when** có mạng, **then** cả 2 ảnh lên server với SHA-256 khớp, và nhãn hiện "Đang tải ảnh (2)" trước khi thành "Đã đồng bộ".
- **Given** đang tải một ảnh thì mất mạng, **when** có mạng lại, **then** chỉ gửi phần còn thiếu, mỗi phần chỉ ghi một lần.
- **Given** ảnh chụp 4–6 MB, **when** lưu vào phiếu, **then** ảnh sau nén ≤ 600 KB (trừ ảnh quá nhiều chi tiết, vẫn được lưu).
- **Given** phiếu do máy khác tạo có ảnh đã lên server, **when** tôi mở phiếu lúc có mạng, **then** ảnh hiện ra, nhãn vẫn "Đã đồng bộ", không có op mới và ảnh không bị gửi lại; mở lại khi offline vẫn thấy. Lần đầu không có mạng thì báo "Cần kết nối để xem ảnh này", có mạng thì tải được; ảnh chưa lên server thì báo "Ảnh chưa được tải lên"; chưa thấy ảnh thì không bỏ được ảnh đó.
- **Given** máy có ảnh đã lên server (ảnh tôi chụp đã gửi xong, ảnh tải về để xem), **when** tôi bấm [Dọn ảnh đã tải lên] ở Cài đặt, **then** app hỏi lại kèm số ảnh và dung lượng; Huỷ thì không đổi gì; đồng ý thì các ảnh đó rời máy, phiếu và nhãn không đổi, không có op mới, ảnh chưa gửi còn nguyên và vẫn lên server; mở lại phiếu khi có mạng thì ảnh tự tải về. Không có ảnh nào để dọn thì nút khoá kèm lý do.
- (Could) **Given** tôi đã bỏ một ảnh chưa gửi khỏi phiếu (hoặc phiếu của nó đã xoá xong) từ hơn một giờ trước, **when** bấm [Dọn ảnh đã tải lên], **then** hộp hỏi lại ghi riêng số ảnh chưa gửi sẽ mất; đồng ý thì ảnh đó rời máy và không bao giờ được gửi, ảnh chưa gửi của phiếu đang dùng còn nguyên và vẫn lên server.
- **Given** đang offline, **when** bấm "Lấy vị trí" rồi Lưu, **then** phiếu có toạ độ; có mạng thì server nhận đúng toạ độ đó.
- **Given** chưa cho phép quyền vị trí (hoặc máy không lấy được vị trí trong 30 s), **when** bấm "Lấy vị trí", **then** thấy câu hướng dẫn (design §8) và giá trị trường không đổi.

### US-04 · Đồng bộ không trùng khi mạng hoặc server lỗi · Must

*Là điều tra viên, tôi muốn phiếu lên đúng một lần dù mạng chập chờn hay server lỗi, để giám sát viên không phải lọc trùng.*

- **Given** server trả 500 hai lần, **when** app thử lại, **then** server có đúng một bản ghi cho phiếu đó.
- **Given** server đã ghi nhưng kết nối bị cắt trước khi trả lời, **when** app gửi lại cùng `Idempotency-Key`, **then** server trả lại kết quả cũ, không ghi thêm.
- **Given** hai tab cùng mở, **when** cả hai đồng bộ, **then** mỗi thao tác chỉ được gửi từ một tab.
- **Given** phiếu đang "Chờ đồng bộ" (đang thử lại sau `5xx`) hoặc "Lỗi", **when** vòng đồng bộ tải về bản mới của phiếu đó, **then** bản trên máy không bị ghi đè; phiếu "Đã đồng bộ" thì nhận bản mới mà không sinh op.
- **Given** server từ chối phiếu (`400`), **when** vòng đồng bộ chạy, **then** phiếu hiện "Lỗi", không thử lại vô hạn.

### US-05 · Xử lý khi hai nơi cùng sửa · Must

*Là điều tra viên hoặc giám sát viên, tôi muốn biết khi người khác cũng sửa phiếu tôi đang sửa, và tự chọn giá trị giữ lại thay vì để máy chọn hộ.*

- **Given** hai nơi sửa hai trường khác nhau, **when** đồng bộ, **then** phiếu tự gộp, không hỏi.
- **Given** hai nơi sửa cùng một trường khác giá trị, **when** đồng bộ, **then** màn hình xung đột hiện tên người sửa, giá trị trước đó, của tôi, trên máy chủ; không chọn sẵn; chọn xong thì server có bản gộp.
- **Given** phiếu đang xung đột, **when** tôi mở phiếu, **then** phiếu chỉ đọc, có banner dẫn tới màn hình xung đột.
- **Given** tôi đang chọn ở màn hình xung đột, **when** server đổi tiếp, **then** khác trường thì tự gộp, cùng trường thì hiện xung đột mới, lựa chọn đã áp dụng không mất.

### US-06 · Xoá phiếu an toàn · Must

*Là người tạo phiếu (hoặc giám sát viên), tôi muốn xoá phiếu nhập nhầm mà không làm mất phiếu người khác vừa sửa.*

- **Given** phiếu chưa từng gửi, **when** tôi bấm Xoá rồi Huỷ (hoặc Esc), **then** phiếu còn nguyên; xác nhận thì phiếu, op, ảnh biến khỏi máy và không có request nào lên server.
- **Given** phiếu đã đồng bộ, **when** tôi xoá, **then** server có `deleted: true`, máy khác pull thấy phiếu đã xoá.
- **Given** tôi xoá còn người khác sửa cùng phiếu (hoặc ngược lại), **when** đồng bộ, **then** app hỏi giữ hay xoá, nút Áp dụng khoá tới khi tôi trả lời.
- **Given** tôi là điều tra viên, **when** mở phiếu người khác tạo, **then** không có nút Xoá.
- **Given** phiếu đã xoá còn trên máy, **when** tôi mở lại bằng Back hay địa chỉ cũ, **then** app báo phiếu đã bị xoá, form khoá, không có Lưu và Xoá, phiếu không tự sống lại; phiếu đang xung đột vẫn đi màn hình xung đột.
- **Given** phiếu đã xoá và không còn trên máy, **when** tôi mở lại bằng địa chỉ cũ, **then** app báo "Phiếu này đã bị xoá khỏi máy.", không ra form trống.

### US-07 · Tạo và sửa form an toàn · Must (xuất/nhập form: Could)

*Là giám sát viên hoặc Owner, tôi muốn tạo form cho lĩnh vực của mình và sửa form giữa đợt khảo sát mà phiếu cũ vẫn mở được.*

- **Given** tôi là supervisor hoặc Owner, **when** tạo form có đủ 7 loại trường rồi Lưu, **then** điều tra viên thấy form sau vòng đồng bộ kế tiếp.
- **Given** form đã có phiếu, **when** tôi thêm trường hoặc ẩn trường, **then** form lên version mới và phiếu cũ vẫn mở bằng version cũ.
- **Given** bản sửa đổi `type` hoặc bỏ trường cũ, **when** lưu, **then** server từ chối `400 invalid_form`.
- **Given** form chưa có trường nào hoặc mọi trường đều ẩn, **when** bấm "Lưu bản mới", **then** builder báo "Biểu mẫu chưa có trường nào" / "Biểu mẫu cần ít nhất một trường không ẩn" và không gửi; gọi thẳng API thì server từ chối `400 invalid_form`.
- **Given** tôi là điều tra viên, **when** gọi lưu form, **then** `403 forbidden`.
- **Given** form đã lưu, **when** tôi bấm "Xuất form" (chạy được khi offline), **then** tải file `<id>-v<version>.json`; nhập file đó ở "Biểu mẫu mới" của dự án khác thì builder nạp thành form mới chưa lưu, bấm "Lưu bản mới" thì thành form mới ở dự án đó.
- **Given** file không phải JSON, sai định dạng hoặc sai luật lưu form, **when** nhập form, **then** báo "File không phải JSON", "File không đúng định dạng biểu mẫu" hoặc lỗi luật, builder giữ nguyên; **given** form mới có mã trùng form đã có trong dự án, **when** bấm "Lưu bản mới", **then** báo "Mã biểu mẫu đã có trong dự án", không gửi.
- (Could) **Given** tôi đang sửa form và chọn một trường, **when** bấm [Nhân bản trường], **then** ngay dưới có trường mới chưa lưu cùng loại, nhãn, bắt buộc, lựa chọn, mã mới không trùng, không ẩn; sửa bản sao không đổi trường gốc; bấm "Lưu bản mới" thì form lên version mới có thêm đúng trường đó.
- (Could) **Given** tôi sửa form đã có (vd. thêm 2 trường, ẩn 1 trường), **when** bấm "Lưu bản mới", **then** trước khi gửi có hộp hỏi lại "So với bản <n> đang dùng: thêm 2 trường, ẩn 1 trường. Lưu bản mới?"; [Huỷ] hoặc Esc thì không gửi, phần đang sửa giữ nguyên; [Lưu] thì form lên version mới; không đổi gì thì hộp nói "Không có gì khác bản <n> đang dùng" và vẫn cho lưu; form mới không hỏi.
- (Could) **Given** tôi đang sửa form trong builder chưa bấm "Lưu bản mới", **when** tải lại trang, bấm "← Quay lại" hay app bị tắt rồi mở lại builder, **then** có dải "Có phần đang sửa chưa lưu (…)" với [Khôi phục] / [Bỏ]; [Khôi phục] nạp lại phần đang sửa, form đã lên bản mới thì trường mới của bản đó được thêm vào cuối và có dải báo; [Bỏ] hoặc Lưu bản mới thành công thì bản tự lưu bị xoá.
- **Given** tôi đang sửa form trong builder, **when** vòng đồng bộ tải về bản form mới hơn (máy khác vừa lưu), **then** đã sửa gì thì trường mới của bản đó được thêm vào cuối, có dải "Trong lúc bạn sửa, biểu mẫu đã lên bản …", phần đang sửa giữ nguyên và "Lưu bản mới" lưu được; chưa sửa gì thì builder hiện bản mới, không có dải (tech-debt N25).
- (Could) **Given** tôi mở "Biểu mẫu mới" (kể cả khi offline), **when** chọn một mẫu ở "Bắt đầu từ mẫu" rồi bấm [Dùng mẫu], **then** builder điền sẵn tiêu đề, mã và các trường của mẫu thành form mới chưa lưu, mã trùng form đã có thì thêm số; builder đã có gì thì hỏi "Thay phần đang sửa bằng mẫu …?" trước, [Huỷ] giữ nguyên; sửa rồi bấm "Lưu bản mới" thì thành form mới như tạo tay. Sửa form đã lưu thì không có khối mẫu.

### US-08 · Xuất dữ liệu · Must (CSV), Should (JSON)

*Là giám sát viên hoặc Owner, tôi muốn xuất phiếu của tổ chức ra CSV mở được bằng Excel, để tổng hợp mà không phải nhập lại.*

- **Given** dự án có phiếu tạo bằng form v1 và v2, **when** xuất CSV, **then** cùng nằm trong một file, cột khớp đúng, tiếng Việt không lỗi font.
- **Given** ô chữ bắt đầu bằng `=`, `+`, `-`, `@`, **when** xuất CSV, **then** ô được thêm tiền tố để Excel không chạy công thức.
- **Given** tôi là điều tra viên, **when** gọi xuất, **then** `403 forbidden`.
- **Given** tôi là supervisor hoặc Owner, **when** xuất JSON một form, **then** file có `forms` (mọi phiên bản form đã dùng) và `records` của form đó.
- (Could) **Given** form có trường vị trí, **when** tôi xuất GeoJSON, **then** file `.geojson` có mỗi phiếu chưa xoá có toạ độ hợp lệ là một điểm `[kinh độ, vĩ độ]` kèm các cột như CSV; phiếu không có toạ độ không có trong file.
- (Could) **Given** tôi chọn "Từ ngày" và "Đến ngày", **when** xuất CSV, JSON hoặc GeoJSON, **then** file chỉ có phiếu sửa lần cuối trong khoảng đó (gồm cả ngày kết thúc theo giờ máy tôi); **given** ngày bắt đầu sau ngày kết thúc, **then** app báo lỗi và không tải.

### US-09 · Một người, nhiều tổ chức, không lẫn dữ liệu · Must

*Là người làm cho hai tổ chức với vai trò khác nhau, tôi muốn đổi qua lại kể cả khi offline mà không thấy lẫn dữ liệu.*

- **Given** tôi thuộc tổ chức A và B, **when** đổi tổ chức khi offline, **then** đổi trong ≤ 1 s, mỗi bên chỉ thấy form và phiếu của mình.
- **Given** tôi không thuộc tổ chức B, **when** gọi bất kỳ API nào của B, **then** không route nào trả `2xx`; id thuộc tổ chức khác trả `404`.
- **Given** tôi bị rút khỏi tổ chức khi còn phiếu chưa gửi, **when** đồng bộ, **then** phiếu không bị xoá, có banner kèm "Xuất JSON" và "Xoá khỏi máy" (hỏi xác nhận).
- **Given** tôi có vai trò khác nhau ở hai tổ chức, **when** đổi tổ chức, **then** hàng tổ chức đang chọn hiện đúng vai trò của tôi ở tổ chức đó (Could).

### US-10 · Tự tạo tài khoản và mở tổ chức · Must

*Là khách hàng mới, tôi muốn tự tạo tài khoản và gửi yêu cầu mở tổ chức, để bắt đầu mà không phải chờ nhóm phát triển tạo tay.*

- **Given** tên đăng nhập chưa có, **when** tôi tạo tài khoản, **then** tôi đăng nhập luôn; tải lại trang vẫn đăng nhập.
- **Given** tên đã có (khác hoa thường), **when** tạo tài khoản, **then** `409 username_taken`, báo "Tên đăng nhập đã có người dùng".
- **Given** sai mật khẩu 11 lần trong 15 phút, **when** đăng nhập lần nữa, **then** `429` kể cả mật khẩu đúng.
- **Given** phiên của máy bị thu hồi, **when** app gọi server, **then** về màn hình Đăng nhập với "Phiên đăng nhập hết hạn, đăng nhập lại", dữ liệu trên máy giữ nguyên.
- **Given** tôi gửi yêu cầu mở tổ chức và admin duyệt, **when** vòng đồng bộ kế tiếp, **then** tôi thấy tổ chức với vai trò Owner và tạo được form.
- **Given** tôi đã có tên đăng nhập, **when** bấm [Sao chép] ở màn hình Cài đặt hoặc Tổ chức, **then** chép đúng tên và có phản hồi, không chép được thì báo; trình duyệt có hộp chia sẻ thì có thêm [Chia sẻ], huỷ không báo lỗi (Could).

### US-11 · Quản lý thành viên · Must (thêm nhiều người một lần: Could)

*Là Owner hoặc giám sát viên, tôi muốn thêm người vào tổ chức bằng tên đăng nhập và đổi vai trò, mà không để tổ chức mất người quản lý.*

- **Given** tôi là supervisor, **when** thêm điều tra viên bằng tên đăng nhập, **then** `201`; thêm giám sát viên thì `403 forbidden`.
- **Given** tôi là Owner, **when** thêm người đã là thành viên hoặc tên không có (kể cả tài khoản bị khoá), **then** `409 already_member` hoặc `404`.
- **Given** tổ chức chỉ còn một Owner, **when** rút hoặc hạ Owner đó, **then** `409 last_owner`.
- **Given** tôi vừa được thêm, **when** vòng đồng bộ kế tiếp, **then** tôi thấy tổ chức và gửi được phiếu.
- **Given** máy chủ lỗi (`5xx`), **when** tôi mở hoặc thao tác ở Thành viên, **then** báo "Máy chủ đang lỗi, thử lại sau" (khi tải có nút "Thử lại"), không kẹt ở "Đang tải…"; ghi xong mà tải lại danh sách lỗi thì giữ form và phần đang nhập.
- **Given** tôi vừa thêm, đổi vai trò, rút thành viên hoặc lưu cài đặt tổ chức, **when** tải lại danh sách bị lỗi, **then** form, phần đang nhập và danh sách cũ vẫn còn, kèm câu lỗi và nút "Thử lại".
- **Given** tôi dán một danh sách tên đăng nhập, **when** bấm [Thêm], **then** tôi thấy kết quả từng tên, tên thử lại còn có ích nằm lại trong ô; mất mạng, máy chủ lỗi hoặc hết quyền giữa chừng thì dừng, không mất các tên chưa gửi; thêm nhiều người làm Owner thì được hỏi lại.

### US-12 · Admin duyệt tổ chức mà không xem dữ liệu · Must (màn hình Tài khoản A3: Could)

*Là khách hàng, tôi muốn chắc rằng người vận hành app không đọc được dữ liệu khảo sát của tổ chức mình; người vận hành vẫn cần duyệt tổ chức và hỗ trợ khi mất tài khoản Owner.*

- **Given** admin đã duyệt tổ chức, **when** admin gọi `P/forms`, `P/records`, **then** `403 not_member`; admin không là thành viên tổ chức nào.
- **Given** tài khoản admin, **when** đăng nhập vào app khảo sát, **then** báo "Tài khoản quản trị dùng trang /admin", không tạo CSDL nào.
- **Given** tài khoản thường, **when** đăng nhập `/admin/`, **then** bị từ chối và phiên vừa cấp bị huỷ; trang admin không dùng IndexedDB.
- **Given** admin, **when** từ chối yêu cầu mà không ghi lý do, **then** `400 invalid_body`.
- **Given** admin ở màn hình Tài khoản (A3, Could), **when** cấp lại mật khẩu / thu hồi phiên / khoá một tài khoản, **then** mật khẩu cũ hết dùng / token cũ nhận `401` / tài khoản không đăng nhập được nữa; tự khoá hay tự thu hồi phiên của mình thì báo lỗi, không mất phiên.
- (Could) **Given** admin ở màn hình Tài khoản (A3) và một tài khoản đã khoá, **when** bấm [Mở khoá] rồi xác nhận, **then** tài khoản về "Đang dùng", người đó đăng nhập lại được bằng mật khẩu cũ; phiên đã thu hồi lúc khoá vẫn không dùng được.
- (Could) **Given** admin ở A3 và một tài khoản đã khoá, không thuộc tổ chức nào và chưa có dữ liệu trong tổ chức, **when** bấm [Xoá] rồi xác nhận, **then** tài khoản mất khỏi danh sách và không đăng nhập được; tài khoản chưa khoá, còn thuộc tổ chức (kể cả đã lưu trữ) hoặc đã có phiếu, ảnh, thao tác trong tổ chức thì không xoá được và báo lý do.

### US-13 · Tự đổi mật khẩu · Could

*Là người dùng vừa được admin cấp mật khẩu tạm, tôi muốn tự đổi sang mật khẩu của riêng mình, để không ai khác (kể cả người vận hành) còn biết mật khẩu đang dùng.*

- **Given** đúng mật khẩu hiện tại và mật khẩu mới hợp lệ, **when** tôi đổi mật khẩu, **then** đăng nhập bằng mật khẩu mới được, mật khẩu cũ bị từ chối; máy đang dùng vẫn đăng nhập, các máy khác phải đăng nhập lại (dữ liệu trên máy đó giữ nguyên).
- **Given** sai mật khẩu hiện tại, **when** đổi mật khẩu, **then** `403 wrong_password`, báo "Mật khẩu hiện tại không đúng", không đổi gì và không bị đưa về màn hình Đăng nhập.
- **Given** đã sai 10 lần trong 15 phút (đổi mật khẩu hoặc đăng nhập), **when** đổi mật khẩu, **then** `429` kể cả mật khẩu đúng.

### US-14 · Danh sách phiếu · Must

*Là điều tra viên hay giám sát viên, tôi muốn trang chủ chia phiếu theo biểu mẫu, mỗi phiếu có tên dễ đọc và giờ sửa, lọc được theo trạng thái, để tìm nhanh phiếu cần làm tiếp mà không phải mở từng phiếu.*

- **Given** dự án có phiếu của nhiều form, **when** mở trang chủ, **then** phiếu chia thành nhóm theo form (cùng thứ tự thẻ form), tiêu đề nhóm có tên form và số phiếu; trong nhóm, phiếu sửa sau nằm trên; phiếu có form chưa có trên máy nằm ở nhóm cuối "Biểu mẫu chưa có trên máy".
- **Given** một phiếu, **when** xem dòng của nó, **then** tiêu đề là giá trị trường `text` đầu tiên không ẩn ("Phiếu chưa có tên" nếu rỗng), kèm nhãn trạng thái và giờ sửa cuối.
- **Given** có phiếu cần xử lý, **when** chọn bộ lọc trạng thái (hoặc bấm "Cần xử lý (n)"), **then** chỉ còn phiếu khớp, số trong tiêu đề nhóm đếm theo bộ lọc, nhóm không còn phiếu khớp thì ẩn.
- **Given** dự án chưa có phiếu nào, **when** mở trang chủ, **then** báo "Chưa có phiếu nào." và ẩn bộ lọc; có phiếu mà lọc ra rỗng thì giữ bộ lọc, báo "Không có phiếu nào ở trạng thái này."
- **Given** phiếu đã xoá, **when** mở trang chủ, **then** phiếu không hiện, trừ khi đang xung đột (xoá ở máy này, sửa ở máy kia).
- **Given** một nhóm có hơn 200 phiếu, **when** mở trang chủ, **then** nhóm hiện 200 phiếu mới nhất và nút [Xem thêm phiếu], số trong tiêu đề nhóm vẫn đếm đủ, các nhóm sau vẫn hiện; bấm nút thì thêm 200, hết thì nút mất; đổi bộ lọc hoặc dự án thì về 200 phiếu đầu.
- (Could) **Given** dự án có từ 3 biểu mẫu, **when** mở trang chủ, **then** mục "Biểu mẫu" chỉ có 2 thẻ (form có phiếu sửa gần nhất) và dòng "Xem tất cả (N) →"; bấm thì mở danh sách dòng gọn có ô tìm (không phân biệt dấu), nút [Tạo] cho mọi người, "⋯" với [Sửa form] / [Xuất] chỉ cho giám sát viên và Owner; có 1–2 biểu mẫu thì giữ nguyên các thẻ.
- (Could) **Given** dự án có từ 3 biểu mẫu và đã có phiếu, **when** gõ vào ô "Tìm tên…" hoặc chọn một biểu mẫu ở danh sách phiếu, **then** chỉ còn phiếu khớp tên (không phân biệt dấu) và đúng biểu mẫu, cùng bộ lọc trạng thái; không khớp thì "Không có phiếu nào khớp."; có 1–2 biểu mẫu thì không có hai ô này.

- (Could) **Given** tôi là giám sát viên hoặc Owner và danh sách có phiếu của từ 2 người, **when** chọn một người ở ô "Người tạo", **then** chỉ còn phiếu của người đó, mỗi dòng ghi "Người tạo: <tên>"; điều tra viên không có ô này và dòng này.
- (Could) **Given** tôi là giám sát viên hoặc Owner, một người có phiếu đã bị rút khỏi dự án, **when** tôi mở màn Thành viên rồi quay lại danh sách phiếu, **then** dòng phiếu của người đó ghi "Người tạo: <tên> (đã rời dự án)"; máy chưa mở màn Thành viên lần nào thì chỉ ghi tên.

### US-15 · Xem lịch sử sửa phiếu · Could

*Là điều tra viên hay giám sát viên, tôi muốn xem một phiếu đã được sửa những lần nào, ai sửa, lúc nào, sửa trường gì, để biết vì sao phiếu đang có giá trị này mà không phải đi hỏi từng người.* (Dương duyệt 2026-11-13, ngoài MVP, cắt được; design §4.1 "Lịch sử sửa".)

- **Given** phiếu đã lên server và đang có mạng, **when** tôi bấm [Lịch sử sửa] ở màn hình 4, **then** thấy mỗi lần ghi trên server một mục, mới trước: tên người sửa, giờ theo server, "tạo phiếu" / "sửa" / "xoá phiếu" / "khôi phục phiếu", và các trường đổi so với lần trước dạng "nhãn: cũ → mới"; người khác vừa sửa thì đóng mở lại là thấy.
- **Given** phiếu chưa từng lên server (mới, tạo khi offline, bản sao chưa Lưu), **when** mở phiếu, **then** không có nút [Lịch sử sửa].
- **Given** phiếu có thay đổi chưa gửi (nháp, chờ, lỗi, xung đột), **when** mở lịch sử, **then** khối báo "Thay đổi chưa đồng bộ trên máy này chưa có trong lịch sử."
- **Given** offline, máy chủ lỗi, hoặc phiếu không có trên server / ngoài phạm vi (`404`), **when** bấm [Lịch sử sửa], **then** báo câu tương ứng ở design §8, không ghi gì; bấm lại thì thử lại.

### US-16 · Giao diện tối · Could

*Là điều tra viên hay giám sát viên hay nhập phiếu lúc trời tối hoặc trong nhà thiếu sáng, tôi muốn app theo chế độ tối của máy hoặc tự chọn Sáng/Tối, để đỡ chói mắt mà chữ vẫn đọc rõ.* (Dương duyệt 2026-11-16 theo máy, 2026-11-19 chọn tay; ngoài MVP, cắt được; design §1 dòng "Giao diện tối", ui.md "Hệ thống thiết kế" và màn hình 8.)

- **Given** máy đặt chế độ tối và Cài đặt để "Theo máy" (mặc định), **when** mở app, **then** màn đăng nhập, trang chủ, menu, điền phiếu, hộp xác nhận dùng bảng màu tối, chữ và nút vẫn đạt tương phản design §11.3, màu thanh trình duyệt theo header tối; máy không đặt chế độ tối thì giữ bảng màu sáng.
- **Given** ở màn hình 8, **when** chọn "Sáng" hoặc "Tối", **then** đổi ngay không cần Lưu, tải lại vẫn giữ lựa chọn; chọn lại "Theo máy" thì theo chế độ của máy.
- **Given** đã có lựa chọn trên máy, **when** mở trang quản trị, **then** trang quản trị dùng cùng bảng màu và cùng lựa chọn.

## Truy vết

Mỗi dòng: tiêu chí (theo thứ tự gạch đầu dòng trong story) → test chứng minh → ticket và PR. Chỗ **chưa có test** in đậm; thêm test thì sửa dòng đó.

| Story | Tiêu chí | Test | Ticket / PR |
|---|---|---|---|
| US-01 | Mở và nhập khi offline | O1 `offline.spec.ts` | khung ban đầu |
| US-01 | 10 phiếu offline lên đủ, version 1 | O2 `offline-install.spec.ts` | TV1-11 (#43) |
| US-01 | Đóng tab vẫn đồng bộ | O4 `offline-install.spec.ts` | TV1-11 (#43) |
| US-01 | Còn dữ liệu chưa gửi → Đăng xuất bị khoá/bị chặn, không xoá gì | `settings.spec.ts` (Đăng xuất bị khoá, đồng bộ xong tự mở; nút khoá đọc kèm lý do; đang hỏi Đăng xuất mà tab khác lưu phiếu thì báo ⚠, không xoá CSDL và cache; bị chặn thì cache `me`/`forms` còn nguyên) | TV1-07 (#20, #28); TV1-12 (sau audit UI); không ticket (#102) |
| US-01 | Xoá dữ liệu trên máy: khoá khi còn op hoặc nháp, đọc kèm lý do; xác nhận thì xoá mà vẫn đăng nhập, có mạng thì tải lại; tab khác vừa lưu thì không xoá gì | O12 `wipe-data.spec.ts`; unit `blockedMessage` (`client/src/wipeData.test.ts`) | không ticket (#142) |
| US-01 | Dữ liệu trên máy ở Cài đặt: đếm biểu mẫu (mã form khác nhau) và thay đổi chờ gửi, đồng bộ xong tự về 0 (Could) | `settings.spec.ts` (ca "Dữ liệu trên máy…"); unit `deviceStatus` (`client/src/deviceStatus.test.ts`) | không ticket (#130) |
| US-01 | Cảnh báo dung lượng gần đầy ở Cài đặt từ 80% hạn mức; không có hạn mức thì không cảnh báo (Could) | `settings.spec.ts` (ca "dung lượng từ 80% hạn mức…"); unit `storageNearlyFull` (`client/src/formatBytes.test.ts`) | không ticket (#133) |
| US-01 | Có bản mới khi đang nhập → hỏi trước khi tải lại | `update.spec.ts` | TV1-07 (#27); câu hỏi đổi khi có bộ đệm (#114) |
| US-01 | Chữ đang gõ được giữ, mở lại hỏi khôi phục, không tạo op; gộp theo trường khi phiếu bị đổi (Could) | `typing-buffer.spec.ts`; unit `needsBuffer`, `restorePlan`, `keptFieldLine` (`client/src/typingBuffer.test.ts`) | không ticket, tự lưu p1 (#114) |
| US-01 | Form đang mở mà phiếu đổi ở nền: Lưu gộp theo trường, không ghi đè phần nơi khác sửa; trường cả hai cùng sửa thì chưa lưu, giữ bản mới và báo chữ đã gõ (tech-debt N34) | `typing-buffer.spec.ts` (hai ca "N34"); unit `mergeOnSave` (`client/src/typingBuffer.test.ts`) | không ticket (#157) |
| US-01 | Phiếu mới gõ dở có dải ở trang chủ dẫn về; phiếu đã có không lên dải (Could) | `typing-buffer.spec.ts` (ca "mở lại app vào trang chủ", "không lên dải"); unit `unsavedNewRecords` (`client/src/typingBuffer.test.ts`) | không ticket, tự lưu p2 (#115) |
| US-01 | Nhân bản phiếu: bản sao chưa Lưu không có phiếu và op, không chép ảnh, vị trí, trường ẩn; ẩn nút theo trạng thái và vai trò (Could) | `record-copy.spec.ts`; unit `copyableData`, `copyBuffer`, `canCopyRecord` (`client/src/recordCopy.test.ts`) | không ticket (#126) |
| US-01 | Gợi ý giá trị đã nhập ở ô chữ màn hình 4: chỉ trường chữ không ẩn, bỏ phiếu đã xoá và phiếu đang mở, bỏ trùng, mới trước, tối đa 50 (Could) | `field-suggestions.spec.ts`; unit `fieldSuggestions` (`client/src/fieldSuggestions.test.ts`) | không ticket (#137) |
| US-01 | Lưu phiếu thì xin giữ bộ nhớ; thiếu Web Locks → "Trình duyệt không được hỗ trợ" | `browser-support.spec.ts`; unit `browserSupport.test.ts` | TV1-07 (#28) |
| US-02 | Thiếu trường bắt buộc → Nháp, không lên server | O5 `draft.spec.ts`; unit `shared/src/recordValidation.test.ts` | TV1-05 (#7, #17) |
| US-02 | Sửa đủ thì thành Chờ đồng bộ và lên server | O5 `draft.spec.ts` | TV1-05 (#7, #17) |
| US-02 | Phiếu Chờ đồng bộ sửa thành Nháp mà op cũ gặp 409 hay 4xx: dữ liệu nháp không lên server, phiếu vẫn Nháp (gộp bản server vào nháp); xung đột giữ giá trị nháp thì về Nháp; điền đủ thì gửi bản gộp (design §5.1) | `draft.spec.ts` (ca "phiếu nháp còn op cũ gặp 409 tự gộp", "phiếu nháp gặp 409 có trường xung đột", "phiếu nháp còn op cũ bị 400") | không ticket (#156) |
| US-02 | Phiếu đã đồng bộ sửa thành chưa hợp lệ → Nháp, không op, server giữ bản cũ; sửa tiếp vẫn nháp; điền đủ thì lên bản mới (design §5.1) | `record-states.spec.ts` (ca "Đã đồng bộ → Nháp…") | Không ticket (việc cải thiện 10, #150) |
| US-03 | Ảnh lên đủ, nhãn "Đang tải ảnh" trước "Đã đồng bộ" | O3 `upload.spec.ts` | TV3-06 (#37), TV3-10 (#40) |
| US-03 | Mất mạng giữa lúc tải ảnh | R4 `upload.spec.ts` | TV3-05 (#30), TV3-10 (#40) |
| US-03 | Ảnh sau nén ≤ 600 KB | `photo.spec.ts`; unit `fitWithin` (`client/src/media/compress.test.ts`) | TV3-03 (#31) |
| US-03 | Xem ảnh của phiếu máy khác tạo | O9 `photo-download.spec.ts`; unit `client/src/sync/photoDownloadRules.test.ts` | Không ticket (#122) |
| US-03 | Dọn ảnh đã tải lên ở Cài đặt, ảnh chưa gửi không bị đụng | O11 `photo-cleanup.spec.ts`; unit `client/src/photoCleanup.test.ts`; `settings.spec.ts` (câu cảnh báo gần đầy trỏ tới nút) | Không ticket (#141) |
| US-03 | Dọn ảnh chưa gửi mồ côi (bỏ khỏi phiếu, quá một giờ) sau khi xác nhận; ảnh của phiếu đang dùng giữ nguyên (Could) | `photo-cleanup.spec.ts` (ca N27); unit `findOrphanPhotos`, `cleanupConfirmText` (`photoCleanup.test.ts`) | không ticket, tech-debt N27 |
| US-03 | Lấy GPS khi offline | `gps-offline.spec.ts`; unit luật `gps` trong `recordValidation.test.ts` | TV1-05 (#7, #17); TV3-14 (#83) |
| US-03 | Không lấy được vị trí → câu hướng dẫn | `gps-errors.spec.ts`; unit `client/src/gps.test.ts` | TV1-12 (#69, b2 p1 #70) |
| US-04 | 500 hai lần → một bản ghi | R1 `offline.spec.ts` | TV2-09 (#16) |
| US-04 | Cắt kết nối sau khi ghi → replay | R3 `server/test/idempotency.test.ts`, `retry.spec.ts`; R2 timeout `retry.spec.ts`; R6 `records.test.ts` | TV2-08 (#15) |
| US-04 | Hai tab không gửi trùng | O6 `tabs.spec.ts` | TV2-06 (#13) |
| US-04 | Pull không ghi đè phiếu Chờ đồng bộ (5xx đang thử lại) hay phiếu Lỗi; đã đồng bộ thì nhận bản mới, không sinh op (design §5.1, ADR 0001 quy tắc 8); ma trận mọi đường chuyển trạng thái ở đầu file | `record-states.spec.ts` | Không ticket (việc cải thiện 10, #150) |
| US-04 | `400` → "Lỗi", không thử lại vô hạn | R5 `errors.spec.ts`; nhãn và [Thử lại], [Xuất JSON phiếu này] ở trang điền phiếu `fill-status.spec.ts` | TV2-09 (#16); tech-debt N12 |
| US-05 | Khác trường tự gộp | C1 unit `merge.test.ts`, `conflict.spec.ts`; C3 unit | TV2-10 (#34) |
| US-05 | Cùng trường → màn hình xung đột, không chọn sẵn | C2 `conflict.spec.ts` (cả ca bấm chỗ trống trong ô lựa chọn) | TV3-07 (#41); ô lựa chọn TV1-12 (b2 p3) |
| US-05 | Phiếu xung đột chỉ đọc | C7 `conflict.spec.ts` (cả ca không có hàng nút, ô chụp ảnh) | TV2-10 (#34), TV3-07 (#41), TV1-12 (b2 p3) |
| US-05 | Server đổi tiếp lúc đang chọn | C8 `conflict.spec.ts`; C6 sửa 3 lần một op | TV2-10 (#34) |
| US-06 | Xoá phiếu chưa gửi, Huỷ/Esc | O7 `delete.spec.ts`; Huỷ/Esc thì con trỏ về nút Xoá phiếu `delete.spec.ts` (ca N18) | TV2-13 (#35), TV1-13 (#42), TV1-12 (#58); không ticket, N18 (#106) |
| US-06 | Xoá phiếu đã đồng bộ → tombstone | O8 `delete.spec.ts` | TV2-13 (#35) |
| US-06 | Xoá vs sửa → hỏi | C4, C5 `delete-conflict.spec.ts`; unit `autoMergedNote` (`client/src/conflictView.test.ts`) | TV3-08 (#47); bỏ câu "đã được gộp" TV1-12 (b2 p3) |
| US-06 | Điều tra viên không xoá phiếu người khác | `record-owner.spec.ts` | TV1-17 (#44, #45) |
| US-06 | Mở lại phiếu đã xoá → khoá, không tự sống lại | O10 `delete.spec.ts`, `typing-buffer.spec.ts` (đang gõ thì tombstone về); `delete-conflict.spec.ts` (C4 mở bằng địa chỉ, "Giữ phiếu" rồi sửa được); unit `recordLock.test.ts` | không ticket, sửa lỗi (#125) |
| US-07 | Tạo form 7 loại trường | `builder.spec.ts` (cả hàng nút dính đáy, khung lỗi trong khung nhìn, Xem trước, TV1-12 b2 p4; vùng status Xem trước có sẵn trước khi bật, TV1-12 sau #80; kéo thả, huỷ kéo, tự cuộn, TV1-12 b2 p8; đổi thẳng địa chỉ giữa hai builder hiện đúng form, lưu form mới không thêm version form cũ, TV1-04; chọn/thêm trường cuộn tới Thuộc tính, ← Quay lại khi không mở được, "Nhập mã biểu mẫu" + ô Mã viền đỏ, câu danh sách trường rỗng, TV1-12 sau audit UI; nền trang trắng, theme-color trắng, gợi ý và mã khoá nền ô chìm, TV1-12 nền trắng; nút ▲▼ có tên kèm nhãn trường, design §11.3); unit `moveFieldTo`, `selectionAfterMove`, `formIdInvalid` (`builder.test.ts`), `dropIndex` (`fieldDrag.test.ts`); A5 `forms.test.ts`; điều tra viên thấy form sau vòng đồng bộ ở máy khác: `form-sync.spec.ts`; `headings.spec.ts` (tiêu đề trang màn 5 cùng kiểu màn 2, 4, TV1-12 sau audit C10); "Biểu mẫu mới" ở `#/builder`, form mã `new` sửa được ở `#/builder/new`, địa chỉ cũ không mất bản tự lưu: `builder.spec.ts` ca "form mã new", `builder-draft.spec.ts` ca "địa chỉ cũ #/builder/new", unit `currentNavId` (`navMenu.test.ts`) (tech-debt N26) | TV1-03 (#19), TV1-04 (#24); TV3-14; tên nút ▲▼ TV1-12 (#117) |
| US-07 | Sửa form lên version mới, phiếu cũ mở bằng version cũ | `builder.spec.ts`, `form-version.spec.ts` | TV1-04 (#24), TV1-10 (#32) |
| US-07 | Đổi `type`/bỏ trường → `400 invalid_form` | `server/test/forms.test.ts`; unit `formValidation.test.ts` | TV1-03 (#19) |
| US-07 | Form không có trường hoặc ẩn hết trường → builder báo lỗi, không gửi; server `400 invalid_form` (tech-debt N15) | `builder.spec.ts` (ca "form không có trường nào hoặc ẩn hết trường…"); `server/test/forms.test.ts`; unit `formValidation.test.ts`, `builder.test.ts` | không ticket (#165) |
| US-07 | Điều tra viên lưu form → `403` | A3 `forms.test.ts` | TV1-03 (#19) |
| US-07 | Xuất form, nhập sang dự án khác thành form mới | `form-import-export.spec.ts`; unit `formFile.test.ts` (describe "xuất form") | TV1-10 (#33) |
| US-07 | File nhập hỏng/sai luật; mã form trùng → báo lỗi, không gửi | `form-import-export.spec.ts` (cả ca mã trùng); unit `formFile.test.ts` (describe `parseFormFile`) | TV1-10 (#33) |
| US-07 | Nhân bản trường: bản sao ngay dưới, mã mới, bỏ ẩn, sửa không đổi gốc, lưu ra version mới; nút gọn ở 360px (Could) | `builder.spec.ts` (ca "nhân bản trường…", "màn 360 px: [Nhân bản trường]…"); unit `duplicateField` (`client/src/builder.test.ts`) | không ticket (#129) |
| US-07 | Tóm tắt thay đổi khi lưu form đã có: hộp hỏi lại nêu thêm/ẩn/hiện lại/đổi nhãn/đổi Bắt buộc/thêm lựa chọn/đổi thứ tự/đổi tiêu đề; Huỷ, Esc không gửi; không đổi gì vẫn lưu được (Could) | `builder.spec.ts` (ca "sửa form rồi Lưu bản mới: hộp tóm tắt…", "sửa form mà không đổi gì…"; câu tóm tắt ở ca "sửa form tạo version mới…", "nhân bản trường có lựa chọn…"), `form-version.spec.ts` (ca ẩn trường tạo v2); unit `formChanges`, `formChangeText` (`client/src/formChanges.test.ts`) | không ticket (#131) |
| US-07 | Tự lưu bản đang sửa của builder: tải lại / ← Quay lại rồi mở lại hỏi Khôi phục / Bỏ; Lưu bản mới hoặc Bỏ thì xoá; sửa ngược về như cũ thì xoá; form đã lên bản mới thì thêm trường mới vào cuối, có dải báo (Could) | `builder-draft.spec.ts`; unit `needsDraft`, `rebaseDraft`, `restoreDraft`, `draftIsStale`, `rebasedNote` (`client/src/builderDraft.test.ts`) | không ticket (#136) |
| US-07 | Builder đang mở mà vòng đồng bộ tải bản form mới: đã sửa thì thêm trường mới vào cuối, có dải báo, lưu được; chưa sửa thì nạp bản mới, không báo; không có bản mới thì không báo (tech-debt N25) | `builder-draft.spec.ts` (ca "đang sửa mà form lên bản mới…", "chưa sửa gì mà form lên bản mới…", "đang sửa, Đồng bộ mà form không có bản mới…"); unit `onNewerForm`, `newerNote`, `rebaseDraft` uid mới (`client/src/builderDraft.test.ts`) | không ticket (#138) |
| US-07 | Mẫu form có sẵn ở "Biểu mẫu mới": nạp mẫu (cả offline), mã trùng thêm số, đã sửa thì hỏi trước khi thay, tải lại khôi phục được, sửa form đã có không có khối mẫu, 360px không tràn ngang (Could) | `form-template.spec.ts`; unit ba mẫu qua luật lưu form, mã trường bằng mã gợi ý, `fromTemplate` (`client/src/formTemplates.test.ts`) | không ticket (#140) |
| US-08 | v1 và v2 cùng file, cột đúng, BOM | `export.spec.ts`; `server/test/export.test.ts` | TV3-09 (#48); nút [Xuất ▾] TV1-12 (b2 p2 #71, mất mạng thì đóng b2 p3) |
| US-08 | Chống CSV injection | `server/test/csv.test.ts` | TV3-09 (#48) |
| US-08 | Điều tra viên xuất → `403` | A3 `export.test.ts` | TV3-09 (#48) |
| US-08 | Xuất JSON có `forms` và `records` | `export.spec.ts` (ca "Xuất JSON"); `server/test/export.test.ts` (describe `JSON`) | TV3-09 (#48) |
| US-08 | (Could) Xuất GeoJSON: mỗi phiếu có vị trí là một Point, phiếu không có vị trí bị bỏ, điều tra viên `403` | `export.spec.ts` (ca "Xuất GeoJSON"); `server/test/export.test.ts` (describe `GeoJSON`); unit `exportGeoJson.test.ts` | không ticket (Dương duyệt 2026-12-07) |
| US-08 | (Could) Xuất theo khoảng ngày: `from` gồm, `to` không gồm, múi giờ, sai định dạng `400`, đảo ngày báo lỗi | `server/test/export.test.ts` (describe "khoảng thời gian"); unit `exportRange.test.ts`; `export.spec.ts` (ca "chọn khoảng ngày") | không ticket (Dương duyệt 2026-12-07) |
| US-09 | Đổi tổ chức offline ≤ 1 s, không lẫn | T6, T10 `projects.spec.ts`; `project-switcher.spec.ts` | TV1-06 (#23), TV1-11 (#43) |
| US-09 | Người ngoài không gọi được route nào | T1–T5 `server/test/isolation.test.ts` | TV3-04 (#29) |
| US-09 | Bị rút còn phiếu chưa gửi | T7, T8, T9 `membership.spec.ts` | TV2-07 (#14), TV1-06 (#23) |
| US-09 | Hàng tổ chức đang chọn hiện vai trò | `project-switcher.spec.ts` (nhiều tổ chức, một tổ chức, 360px tên dài) | không ticket (#120) |
| US-10 | Tạo tài khoản, tải lại vẫn đăng nhập | U1 `accounts.test.ts`; U7 `login.spec.ts` (cả mất mạng nền vàng, lỗi nhập chữ đỏ, tab công tắc; phím ←/→/Home/End giữa hai tab và câu lỗi gắn ô, design §11.3), unit `tabForKey`, `registerProblem`, `accountErrorFields` (`loginForm.test.ts`); `settings.spec.ts` (thanh dung lượng, TV1-12 sau audit UI; phần Đăng xuất ở US-01); unit `usagePercent` (`formatBytes.test.ts`); `headings.spec.ts` (tiêu đề trang màn 8 cùng kiểu màn 2, 4, TV1-12 sau audit C10) | TV2-14 (#36), TV1-14 (#53); giao diện TV1-12 (b2 p6); tab và lỗi gắn ô TV1-12 (#116) |
| US-10 | Trùng tên → `409 username_taken` | U2 `accounts.test.ts` | TV2-14 (#36) |
| US-10 | Sai 11 lần → `429` | U4 `accounts.test.ts` | TV2-14 (#36) |
| US-10 | Phiên bị thu hồi → về Đăng nhập, báo hết phiên, giữ dữ liệu | `api-errors.spec.ts` (cả hết phiên + mất mạng chỉ một dải) | TV1-12 (#62, b2) |
| US-10 | Gửi yêu cầu, được duyệt, thành Owner | Q1, Q2 `projectRequests.test.ts`; Q8 `orgs.spec.ts` (cả dòng yêu cầu hai dòng, ngoại tuyến không có khối công khai; gửi xong có "Đã gửi yêu cầu", khối yêu cầu trên form, ← Quay lại đầu trang, [Huỷ] kèm tên); unit `requestStatusKind` (`orgs.test.ts`); `headings.spec.ts` (tiêu đề trang màn 9 cùng kiểu màn 2, 4, TV1-12 sau audit C10) | TV2-15 (#49), TV1-15 (#54); giao diện TV1-12 (b2 p5, màn 9 sau audit UI) |
| US-10 | [Sao chép], [Chia sẻ] tên đăng nhập | `username-actions.spec.ts`; unit `shareUsernameText` (`client/src/accountDisplay.test.ts`) | không ticket (#120) |
| US-11 | Supervisor thêm surveyor; không thêm supervisor | M1 `members.test.ts` | TV1-08 (#38) |
| US-11 | Đã là thành viên / tên không có / tài khoản bị khoá | M2 và ca tài khoản bị khoá `members.test.ts` | TV1-08 (#38), TV1-12 (#62) |
| US-11 | Owner cuối cùng | A7 `members.test.ts`; `members.spec.ts` (cả dòng thành viên hai dòng; chọn vai trò rồi bấm [Đổi], ← Quay lại khi không đủ quyền); `headings.spec.ts` (tiêu đề trang màn 6 cùng kiểu màn 2, 4, TV1-12 sau audit C10) | TV1-08 (#38, #39); giao diện TV1-12 (b2 p5, màn 6 sau audit UI) |
| US-11 | Người mới thêm thấy tổ chức, gửi được phiếu | M3 `orgs.spec.ts` | TV1-08 (#39), TV1-15 (#54) |
| US-11 | Máy chủ lỗi ở Thành viên | `api-errors.spec.ts` (cả Tổ chức, builder lưu form, Xuất) | TV1-12 (#62, #68, b2 p5: Thử lại ngoài vùng alert, Tổ chức ẩn khối công khai) |
| US-11 | Ghi xong mà tải lại danh sách lỗi | `members.spec.ts` (thêm một tên, Rút khi còn tên trong ô, bật công khai khi gõ dở tên tổ chức, thêm nhiều xoá câu lỗi cũ, [Thử lại] khoá lúc đang ghi, lần tải đầu lỗi, lần đầu cài đặt lỗi) | không ticket (#124) |
| US-11 | Thêm nhiều người một lần | `members.spec.ts` (ca "thêm nhiều": hết được, một phần, tin chia sẻ, supervisor, Owner hỏi lại, mất mạng, 5xx và `forbidden`, làm mới danh sách lỗi, khoá trong lúc chạy, quá 50 tên; bàn phím, 360px); unit `parseUsernameList`, `addInOrder`, `namesToKeep` (`client/src/members.test.ts`) | không ticket (#121) |
| US-12 | Admin không đọc được dữ liệu | Q7 `projectRequests.test.ts`; T4 `isolation.test.ts`, `admin.test.ts` | TV2-15 (#49) |
| US-12 | Tài khoản admin vào app khảo sát | Q11 `account.spec.ts` | TV2-16 (#50), TV1-14 (#53) |
| US-12 | Tài khoản thường vào `/admin/` | Q10 `admin.spec.ts` (cả hàng mở rộng từ chối/Thêm Owner (chữ "Thêm Owner…" TV1-12 sau critique K5), focus, focus về dòng kết quả sau thao tác, màu lỗi theo loại, A1/A2/A3 tải lần đầu lỗi không kẹt "Đang tải…", A2 Khoá Huỷ/Esc thì con trỏ về nút Khoá; ô tên A1, A2, A3 là header dòng, nhìn như ô thường, design §11.3) | TV1-16 (#55, #56, sửa tải lỗi); giao diện TV1-12 (b2 p7, b2); không ticket, N18 (#106); header dòng TV1-12 (#117) |
| US-12 | Từ chối thiếu lý do | Q3 `projectRequests.test.ts` | TV2-15 (#49) |
| US-12 | Hỗ trợ tài khoản ở A3 | Q10 `admin.spec.ts` (ca A3: cấp lại mật khẩu, thu hồi phiên, khoá, mở khoá, xoá, `self_action`; bấm Tìm lúc lần tải đầu chưa về thì bảng chỉ giữ kết quả tìm, N14); API `server/test/admin.test.ts` (cả `user_not_disabled`, `user_has_projects`, `user_has_data`) | TV2-17 (#51), TV1-16 A3, N14 |
| US-13 | Đổi đúng: mật khẩu mới dùng được, máy khác đăng nhập lại | U8 `accounts.test.ts`; `change-password.spec.ts` (đổi trên màn 8, mật khẩu cũ bị từ chối, mới dùng được, máy này vẫn đăng nhập; Huỷ xoá chữ; offline khoá nút) | không ticket (Dương chốt 2026-10-26): API #98, giao diện #99 |
| US-13 | Sai mật khẩu hiện tại → `403 wrong_password` | U9 `accounts.test.ts`; unit `parseChangePasswordRequest` (`shared/src/accountValidation.test.ts`); `change-password.spec.ts` (báo lỗi, ở lại trang); unit `changePasswordForm.test.ts` | không ticket: API #98, giao diện #99 |
| US-13 | Sai 10 lần → `429` | U10 `accounts.test.ts`; câu "Thử lại sau ít phút" unit `changePasswordForm.test.ts` | không ticket: API #98, giao diện #99 |
| US-14 | Nhóm theo form, số phiếu, phiếu sửa sau lên trên; nhóm "Biểu mẫu chưa có trên máy" | `home.spec.ts` (ca N10); unit `groupRecordsByForm` (`client/src/recordList.test.ts`) | không ticket, tech-debt N10 (#105) |
| US-14 | Tiêu đề phiếu, "Phiếu chưa có tên", giờ sửa cuối | `home.spec.ts` (ca N11); unit `recordTitle`, `formatEditedAt` (`recordList.test.ts`) | không ticket, tech-debt N11 (#105) |
| US-14 | Lọc trạng thái, "Cần xử lý (n)", nhóm rỗng ẩn | `conflict.spec.ts` (ca số "Cần xử lý" và bộ lọc); `home.spec.ts` (ca N10: lọc "Chưa đồng bộ" đếm theo lọc, ẩn nhóm rỗng); unit `recordFilter.test.ts` | TV3-07 (#41); không ticket, N10 (#105) |
| US-14 | "Chưa có phiếu nào." ẩn bộ lọc; lọc rỗng giữ bộ lọc | `ui-states.spec.ts` (ca chưa có phiếu); `home.spec.ts` (ca lọc ra rỗng) | TV1-12 (b1 #69, b2 p2 #71) |
| US-14 | Nhóm hơn 200 phiếu: 200 đầu + [Xem thêm phiếu], đếm đủ, nhóm sau không bị che, đổi bộ lọc về trang đầu | `record-list-paging.spec.ts`; unit `pageGroups` (`recordList.test.ts`); số đo `perf/pull.spec.ts` | không ticket, tech-debt N33 (#159) |
| US-14 | Từ 3 biểu mẫu: 2 thẻ gần dùng nhất + "Xem tất cả (N)", trang riêng có ô tìm, "⋯" chỉ cho giám sát viên, dùng được offline; danh sách phiếu có ô tìm tên và lọc biểu mẫu; 2 biểu mẫu thì giữ thẻ (Could) | `forms-all.spec.ts`; unit `homeForms`, `filterForms`, `matchesQuery` (`formDisplay.test.ts`), `currentNavId` (`navMenu.test.ts`) | không ticket |
| US-14 | Giám sát viên/Owner: tên người tạo trên dòng, lọc theo người tạo; điều tra viên không có (Could) | `record-creator.spec.ts`; unit `creatorOfRecord`, `recordCreators` (`recordFilter.test.ts`) | TV2-18, tech-debt N6 |
| US-14 | Người tạo đã bị rút ghi "(đã rời dự án)" sau khi màn Thành viên tải danh sách; chưa tải thì không ghi (Could) | `record-creator.spec.ts` (ca "(đã rời dự án)"); unit `creatorLabel` (`recordFilter.test.ts`) | không ticket, tech-debt N37 |
| US-14 | Phiếu đã xoá không hiện, trừ khi đang xung đột | `delete.spec.ts` (O7, O8, xoá mềm); `conflict.spec.ts` (ca xoá vs sửa hiện ở "Cần xử lý") | TV2-13 (#35), TV1-13 (#42), TV3-08 (#47) |
| US-15 | Xem lịch sử sửa: mỗi lần ghi một mục, mới trước, ai, lúc nào, trường nào đổi (Could) | `record-history.spec.ts`; unit `buildHistoryView` (`client/src/recordHistory.test.ts`) | không ticket (#139) |
| US-15 | Không có nút ở phiếu chưa lên server (Could) | `record-history.spec.ts` | không ticket (#139) |
| US-15 | Báo thay đổi chưa đồng bộ trên máy chưa có trong lịch sử (Could) | `record-history.spec.ts`; unit `buildHistoryView` (`client/src/recordHistory.test.ts`) | không ticket (#139) |
| US-15 | Offline, `5xx`, `404` báo câu ở design §8 (Could) | `record-history.spec.ts` | không ticket (#139) |
| US-16 | Máy tối + Theo máy: các màn hình dùng bảng màu tối, đủ tương phản, thanh trình duyệt theo header tối; máy sáng thì giữ sáng (Could) | `dark-mode.spec.ts` (ca "màn đăng nhập tối…", "trang chủ, menu, điền phiếu, hộp xác nhận tối…", "máy không đặt chế độ tối…"); unit `contrastRatio`, `rootTokens`, "bảng màu tối đủ token" (`client/src/theme.test.ts`) | không ticket (#143, #144) |
| US-16 | Chọn Sáng/Tối ở màn hình 8 đổi ngay, tải lại vẫn giữ; Theo máy thì theo máy (Could) | `dark-mode.spec.ts` (ca "máy tối mà chọn Sáng…", "chọn Tối thì đổi ngay…"); unit `parseThemeChoice`, `resolveTheme` (`client/src/themeChoice.test.ts`) | không ticket (#149) |
| US-16 | Trang quản trị dùng cùng bảng màu và lựa chọn (Could) | `dark-mode.spec.ts` (ca "trang quản trị tối dùng cùng bảng màu", "máy tối mà chọn Sáng…") | không ticket (#144, #149) |

Commit của từng tiêu chí xem trong PR tương ứng (`gh pr view <số> --json commits`).

## Lịch sử

| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| 0.1 | 2026-10-22 | Bản đầu: 12 story viết lại từ spec và code đã có, kèm bảng truy vết (Lecture 03) |
| 0.2 | 2026-10-22 | TV1-12 a2: US-10 thêm tiêu chí hết phiên (`401`); US-11 thêm tài khoản bị khoá vào tiêu chí `404` và tiêu chí máy chủ lỗi |
| 0.3 | 2026-10-23 | TV1-12 b1: US-03 thêm tiêu chí không lấy được vị trí |
| 0.4 | 2026-10-24 | TV3-14: US-03 thêm tiêu chí lấy vị trí khi offline (câu story có ý này, bảng truy vết có dòng nhưng chưa có tiêu chí); E2E `gps-offline.spec.ts` (US-03) và `form-sync.spec.ts` (US-07) thay hai chỗ "Chưa có E2E…" |
| 0.5 | 2026-10-25 | TV1-16 A3 (Could): US-12 thêm tiêu chí hỗ trợ tài khoản ở A3 (cấp lại mật khẩu, thu hồi phiên, khoá, `self_action`) và dòng truy vết |
| 0.6 | 2026-10-26 | Tự đổi mật khẩu (Could, không ticket, Dương chốt 2026-10-26): thêm US-13 và dòng truy vết phần API (U8–U10); giao diện màn 8 làm ở phần 2 |
| 0.7 | 2026-10-26 | Tự đổi mật khẩu phần 2: dòng truy vết US-13 có E2E `change-password.spec.ts` và unit `changePasswordForm.test.ts` |
| 0.8 | 2026-10-27 | Trả tech-debt N14: dòng truy vết US-12 (A3) có ca E2E bấm Tìm lúc lần tải đầu chưa về |
| 0.9 | 2026-10-28 | Rà truy vết (không ticket, Dương chốt 2026-10-28), chỉ thêm tiêu chí cho hành vi đã có code và test: US-07 thêm tiêu chí xuất/nhập form (Could, TV1-10); US-08 thêm tiêu chí xuất JSON (Should, TV3-09); US-01 thêm tiêu chí Đăng xuất bị khoá/bị chặn khi còn dữ liệu chưa gửi, hỏi trước khi tải lại bản mới, xin giữ bộ nhớ và trình duyệt không hỗ trợ (TV1-07); phần Đăng xuất của `settings.spec.ts` chuyển từ dòng US-10 sang US-01; dòng US-13 ghi PR giao diện #99 |
| 0.10 | 2026-10-29 | Thêm US-14 "Danh sách phiếu" (Must, không ticket, Dương chốt 2026-10-26) cùng dòng truy vết: nhóm theo form và tiêu đề phiếu, giờ sửa (tech-debt N10, N11), bộ lọc trạng thái (TV3-07), câu khi rỗng (TV1-12), phiếu đã xoá ẩn trừ khi xung đột; K2 thêm US-14 (phiếu xung đột hiện ở "Cần xử lý"). Lọc theo người tạo, ô tìm kiếm (TV2-18) chưa có code nên chưa có tiêu chí |
| 0.11 | 2026-10-29 | Trả tech-debt N18: dòng truy vết US-06 (Huỷ/Esc ở hộp Xoá phiếu) và US-12 (A2 Khoá) thêm ca con trỏ về nút đã mở hộp |
| 0.12 | 2026-10-30 | Tự lưu chữ đang gõ (Could, Dương chốt 2026-10-30): US-01 thêm tiêu chí và dòng truy vết; câu hỏi Tải lại ở màn hình 4 đổi chữ |
| 0.13 | 2026-10-30 | Tự lưu phần 2 (Could): US-01 thêm tiêu chí dải "Phiếu đang nhập dở" ở trang chủ và dòng truy vết |
| 0.14 | 2026-11-01 | US-10 dòng truy vết thêm ca bàn phím hai tab và câu lỗi gắn ô ở màn hình 1 (TV1-12, design §11.3) |
| 0.15 | 2026-11-01 | US-07 và US-12 dòng truy vết thêm ca tên nút ▲▼ ở builder và header dòng ở A1–A3 (TV1-12, design §11.3) |
| 0.16 | 2026-11-02 | US-09 thêm tiêu chí vai trò ở hàng tổ chức đang chọn, US-10 thêm tiêu chí [Sao chép], [Chia sẻ] tên đăng nhập, kèm dòng truy vết (Could, không ticket) |
| 0.17 | 2026-11-03 | US-11 thêm tiêu chí thêm nhiều người một lần, kèm dòng truy vết (Could, không ticket) |
| 0.18 | 2026-11-03 | US-03 mở rộng câu story có giám sát viên, thêm tiêu chí xem ảnh của phiếu máy khác tạo, kèm dòng truy vết (Must, không ticket) |
| 0.19 | 2026-11-04 | US-11 thêm tiêu chí ghi xong mà tải lại danh sách lỗi thì giữ form, kèm dòng truy vết (sửa lỗi, không ticket) |
| 0.20 | 2026-11-04 | US-06 thêm tiêu chí mở lại phiếu đã xoá, kèm dòng truy vết (sửa lỗi, không ticket) |
| 0.21 | 2026-11-05 | US-01 thêm tiêu chí nhân bản phiếu, kèm dòng truy vết (Could, không ticket) |
| 0.22 | 2026-11-07 | US-07 thêm tiêu chí nhân bản trường, kèm dòng truy vết (Could, không ticket) |
| 0.23 | 2026-11-08 | US-01 thêm tiêu chí khối Dữ liệu trên máy ở Cài đặt, kèm dòng truy vết (Could, không ticket) |
| 0.24 | 2026-11-10 | US-07 thêm tiêu chí tóm tắt thay đổi khi lưu form, kèm dòng truy vết (Could, không ticket) |
| 0.25 | 2026-11-11 | US-01 thêm tiêu chí cảnh báo dung lượng gần đầy ở Cài đặt, kèm dòng truy vết (Could, không ticket) |
| 0.26 | 2026-11-12 | US-07 thêm tiêu chí tự lưu bản đang sửa của builder, kèm dòng truy vết (Could, không ticket) |
| 0.27 | 2026-11-12 | US-01 thêm tiêu chí gợi ý giá trị đã nhập ở màn hình 4, kèm dòng truy vết (Could, không ticket); dòng "Phiên bản" đầu file sửa cho khớp (trước ghi 0.25) |
| 0.28 | 2026-11-12 | US-07 thêm tiêu chí builder đang mở mà form lên bản mới (tech-debt N25), kèm dòng truy vết (sửa lỗi, không ticket) |
| 0.29 | 2026-11-13 | Thêm US-15 "Xem lịch sử sửa phiếu" (Could, không ticket, Dương duyệt 2026-11-13) cùng dòng truy vết; K2 thêm US-15 |
| 0.30 | 2026-11-13 | US-07 thêm tiêu chí mẫu form có sẵn ở "Biểu mẫu mới", kèm dòng truy vết (Could, không ticket, Dương duyệt 2026-11-13) |
| 0.31 | 2026-11-14 | US-03 thêm tiêu chí dọn ảnh đã tải lên ở Cài đặt, kèm dòng truy vết (Must, tech-debt N23, không ticket, Dương cho phép 2026-11-14); US-01 sửa đuôi câu cảnh báo gần đầy theo nút mới |
| 0.32 | 2026-11-16 | US-01 thêm tiêu chí nút "Xoá dữ liệu trên máy" ở Cài đặt, kèm dòng truy vết (tech-debt N27 phần 1, đúng design §9, không ticket, Dương cho phép 2026-11-16) |
| 0.33 | 2026-11-18 | US-07 dòng truy vết "Tạo form 7 loại trường" thêm ca route "Biểu mẫu mới" `#/builder` và form mã `new` (tech-debt N26, sửa lỗi, không ticket) |
| 0.34 | 2026-11-19 | US-02, US-04 thêm dòng truy vết chuyển trạng thái phiếu theo design §5.1 (`record-states.spec.ts`, việc cải thiện 10) |
| 0.35 | 2026-11-21 | US-02 thêm dòng truy vết phiếu nháp còn op cũ gặp 409 / 4xx (design 0.5.91 §5.1) |
| 0.36 | 2026-11-21 | US-01 thêm dòng truy vết Lưu khi phiếu đổi ở nền lúc form đang mở (tech-debt N34, design 0.5.92) |
| 0.37 | 2026-11-22 | US-14 thêm tiêu chí và dòng truy vết vẽ theo trang, [Xem thêm phiếu] (tech-debt N33) |
| 0.38 | 2026-11-23 | Rà truy vết (Product): thêm tiêu chí cho dòng truy vết đã có test mà story chưa ghi (US-01 Lưu khi phiếu đổi ở nền N34; US-02 nháp gặp `409`/`4xx` #156, Đã đồng bộ → Nháp; US-04 pull không ghi đè phiếu Chờ đồng bộ/Lỗi; US-11 tải lại danh sách lỗi #124); xếp dòng truy vết US-01 theo thứ tự tiêu chí; tách dòng US-02 đầu và US-15 theo từng tiêu chí; thêm số PR còn thiếu (US-02, US-03, US-04, US-07, US-14). Không đổi hành vi |
| 0.39 | 2026-11-24 | Thêm US-16 "Giao diện tối" (Could, đã có code và test từ #143, #144, #149 nhưng chưa có story): 3 tiêu chí và dòng truy vết tới `dark-mode.spec.ts`, `theme.test.ts`, `themeChoice.test.ts`. Không đổi hành vi |
| 0.40 | 2026-11-24 | US-07 thêm tiêu chí form phải có ít nhất một trường không ẩn và dòng truy vết (tech-debt N15, design 0.5.98) |
| 0.41 | 2026-12-06 | US-14 thêm tiêu chí ô tìm tên phiếu và lọc theo biểu mẫu khi có từ 3 biểu mẫu (Could, design 0.5.103) |
| 0.42 | 2026-12-07 | US-08 thêm dòng truy vết Xuất GeoJSON (Could, ngoài MVP; PR #177) |
| 0.43 | 2026-12-07 | US-08 thêm dòng truy vết xuất theo khoảng ngày (Could, ngoài MVP; PR #178) |
| 0.44 | 2026-12-08 | US-14 thêm tiêu chí và dòng truy vết lọc theo người tạo (Could, TV2-18, design 0.5.106) |
| 0.45 | 2026-12-08 | Bổ sung hai dòng lịch sử 0.42, 0.43 còn thiếu. Không đổi story hay truy vết |
| 0.46 | 2026-12-08 | US-06 thêm tiêu chí mở địa chỉ cũ của phiếu đã rời máy (nợ N24; ca O10 trong `delete.spec.ts`) |
| 0.47 | 2026-12-09 | US-14 thêm tiêu chí và dòng truy vết "(đã rời dự án)" (nợ N37, design 0.5.110) |
| 0.48 | 2026-12-09 | US-12 thêm tiêu chí mở khoá tài khoản ở A3 (Could, design 0.5.111); dòng truy vết A3 thêm ca mở khoá |
| 0.50 | 2026-12-10 | US-12 thêm tiêu chí xoá tài khoản ở A3 (Could, design 0.5.113); dòng truy vết A3 thêm ca xoá |
| 0.49 | 2026-12-09 | US-03 thêm tiêu chí và dòng truy vết dọn ảnh chưa gửi mồ côi (nợ N27, design 0.5.112) |
