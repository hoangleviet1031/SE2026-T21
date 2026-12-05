# Checklist cho người quan sát (thử với người dùng thật)

- **Phiên bản:** 0.1 (2026-12-05)
- **Người viết:** Dương (TV1, Product)
- **Trạng thái:** bản in được, **chưa dùng buổi nào**. Mọi ô kết quả để trống cho tới khi có buổi thật.
- **Đi kèm:** [user-test.md](user-test.md) (mục tiêu Q1–Q4, người thử, chuẩn bị, cách chạy, 8 nhiệm vụ). File này là bản gọn để cầm trong buổi thử: mỗi bước có thao tác, kết quả mong đợi, lỗi cần để ý, tiêu chí đạt/không đạt. Chữ nút và nhãn lấy từ [user-guide.md](user-guide.md) và [design.md §5](design.md).

## 0. Trước buổi (tích khi xong)

- [ ] `/api/health` của staging trả 200 và staging đang chạy `main` ([deploy.md](deploy.md)).
- [ ] Tổ chức thử riêng (không phải `demo-yte`, `demo-nongnghiep`), tạo theo luồng thường: gửi yêu cầu, admin duyệt. **Dừng hỏi Dương trước khi đổi dữ liệu staging.**
- [ ] Biểu mẫu "Khảo sát hộ gia đình" từ mẫu có sẵn: tên chủ hộ, số thành viên, ngày khảo sát (bắt buộc), nguồn nước, ảnh nhà, vị trí.
- [ ] Tài khoản giám sát viên của người điều phối, đăng nhập sẵn trên máy tính (cho bước 7).
- [ ] Tờ dữ liệu bịa cho 3 phiếu (tên chủ hộ, số thành viên, ngày, nguồn nước). Không dùng thông tin thật của ai.
- [ ] Đếm hạn mức: tối đa 5 tài khoản mới mỗi IP trong 60 phút (cùng Wi-Fi thì cộng cả người điều phối).
- [ ] Phiếu ghi cho mỗi bước (mục 3), bút hoặc file mở sẵn. Người thử đồng ý cho ghi chép; không ghi họ tên, số điện thoại.
- [ ] Ghi sẵn: mã người thử (P1…), hãng điện thoại, Android hay iPhone, trình duyệt, từng làm khảo sát chưa.

## 1. Quy tắc quan sát (nhắc lại)

- Không chỉ cách làm. Kẹt quá 3 phút thì gợi ý một lần, ghi "có gợi ý". Kẹt tiếp thì làm hộ, ghi "không xong".
- Chỉ ghi điều **thấy** và **nghe** (nguyên lời), chưa kết luận lỗi ngay.
- Đọc nhiệm vụ đúng chữ ở [user-test.md §5](user-test.md#5-nhiệm-vụ), không nói tên nút.
- Hết giờ thì bỏ bước 7, 8 trước.

## 2. Các bước

Mức lỗi: **Chặn** (không tự làm tiếp được, hoặc hiểu sai có thể mất dữ liệu), **Khó chịu** (làm được nhưng thử nhiều lần hoặc nói là khó hiểu), **Nhỏ** (chữ, vị trí nút).

### Bước 1. Đăng ký và tạo tổ chức (nhiệm vụ 1–2; Q1; US-10, US-09, US-11)

| | |
|---|---|
| **Thao tác** | Mở địa chỉ staging, cài lên màn hình chính, tạo tài khoản, đọc tên đăng nhập. Người điều phối thêm họ vào tổ chức thử; họ vào tổ chức và mở biểu mẫu. (Tạo tổ chức cần admin duyệt nên không nằm trong 8 nhiệm vụ; muốn thử luồng "Mở tổ chức mới" thì làm riêng theo [user-guide.md §2.5](user-guide.md).) |
| **Mong đợi** | App mở từ icon, đã đăng nhập. Sau khi được thêm, thấy tổ chức thử và biểu mẫu ở trang chủ. |
| **Lỗi cần để ý** | Không tìm ra cách cài (iPhone: Thêm vào Màn hình chính). Hiểu nhầm tên đăng nhập với tên hiển thị. Câu báo lỗi mật khẩu, tên trùng, hết hạn mức đăng ký khó hiểu. Không biết vì sao chưa thấy tổ chức (chưa được thêm). Bấm nhầm sang "Mở tổ chức mới". |
| **Đạt** | Tự xong trong ≤ 5 phút, không gợi ý. |
| **Không đạt** | Có gợi ý, quá 5 phút, hoặc không xong. |

### Bước 2. Tạo biểu mẫu (nhiệm vụ 7; Q4; US-07)

Người thử đổi vai thành giám sát viên (người điều phối đổi trong màn Thành viên).

| | |
|---|---|
| **Thao tác** | Thêm câu hỏi "hộ có nuôi gia súc không", chọn Có hoặc Không, lưu form. |
| **Mong đợi** | Bản form mới lưu được; phiếu mới có trường mới. Phiếu cũ không bị hỏng. |
| **Lỗi cần để ý** | Không tìm ra nơi sửa form. Nhầm loại trường (chọn một / chọn nhiều). Quên lưu, hoặc lưu xong không biết đã lưu. Xem trước lệch với form thật. Lỗi mạng khi lưu (builder cần online). |
| **Đạt** | Tự xong ≤ 6 phút, mở phiếu mới thấy trường đó. |
| **Không đạt** | Có gợi ý, form không lưu được, hoặc người thử tưởng đã lưu mà chưa. |

### Bước 3. Điều tra viên điền phiếu (nhiệm vụ 3, 4; Q2; US-01, US-02)

| | |
|---|---|
| **Thao tác** | Nhập phiếu theo tờ dữ liệu. Với một phiếu chỉ điền số thành viên rồi Lưu; sau đó bổ sung tên chủ hộ. |
| **Mong đợi** | Phiếu đủ trường: nhãn **Chờ đồng bộ**. Phiếu thiếu trường bắt buộc: lưu được thành **Nháp**, đầu trang ghi "Đã lưu nháp, chưa đồng bộ…". Bổ sung đủ rồi Lưu: thành **Chờ đồng bộ**. |
| **Lỗi cần để ý** | Không hiểu dấu * đỏ. Không hiểu "Nháp" nghĩa là chưa gửi. Tưởng nháp đã gửi. Ô lỗi viền đỏ mà không đọc câu lỗi. Bấm Quay lại giữa chừng rồi mất chữ (phải có "Khôi phục"). |
| **Đạt** | Tự xong; người thử nói đúng nháp là chưa gửi. |
| **Không đạt** | Tưởng nháp đã lên server (**Chặn**: có thể bỏ sót dữ liệu), hoặc không bổ sung được. |

### Bước 4. Chụp ảnh và lấy GPS (nhiệm vụ 3; Q2; US-03)

| | |
|---|---|
| **Thao tác** | Trong phiếu bấm **+ Chụp ảnh** và **Lấy vị trí**, cả khi đang tắt mạng. |
| **Mong đợi** | Ảnh hiện thu nhỏ, bỏ được bằng ×. Vị trí hiện toạ độ (lần đầu trình duyệt hỏi quyền, chọn Cho phép). Lấy được cả khi offline. Chờ tối đa 30 giây. |
| **Lỗi cần để ý** | Từ chối quyền vị trí rồi không biết bật lại. Câu báo "Chưa được phép lấy vị trí…" / "Không lấy được vị trí…" không giúp được. Camera không mở, ảnh xoay sai hướng, ảnh quá nặng. Đứng trong nhà không có GPS. Treo màn hình khi chờ. |
| **Đạt** | Mỗi phiếu có ảnh và vị trí, hoặc gặp câu báo lỗi và tự xử lý được theo câu đó. |
| **Không đạt** | Không có ảnh hoặc vị trí mà không biết vì sao, hoặc app đứng. Ghi rõ điện thoại và trình duyệt. |

### Bước 5. Dùng offline (nhiệm vụ 3, 4; Q2; US-01)

| | |
|---|---|
| **Thao tác** | Bật chế độ máy bay, mở app từ icon, nhập phiếu, đóng hẳn app, mở lại. |
| **Mong đợi** | App mở và nhập được khi không có mạng. Phiếu vẫn còn sau khi đóng mở lại, nhãn **Chờ đồng bộ**. |
| **Lỗi cần để ý** | Trang trắng hoặc báo "không có mạng" khi mở app. Phiếu mất sau khi đóng. Người thử không tin phiếu đã lưu (ghi nguyên lời câu hỏi cuối buổi số 1). |
| **Đạt** | Mở được, nhập được, phiếu còn, và người thử nói được "phiếu đang nằm trên máy". |
| **Không đạt** | Phiếu mất (**Chặn**, dừng buổi, ghi lại cách tái hiện), hoặc người thử không tin phiếu còn. |

### Bước 6. Đồng bộ khi có mạng (nhiệm vụ 5; Q2; US-04)

| | |
|---|---|
| **Thao tác** | Bật lại mạng, chờ hoặc bấm **Đồng bộ**, rồi cho biết phiếu nào đã lên. |
| **Mong đợi** | Trong khoảng 30 giây các phiếu chuyển **Đang tải ảnh (n)** rồi **Đã đồng bộ**. Phiếu nháp vẫn là **Nháp**. |
| **Lỗi cần để ý** | Người thử không phân biệt được "Chờ đồng bộ" với "Đã đồng bộ". Nhãn **Lỗi** hoặc **Lỗi ảnh** (ghi lý do hiển thị). Đầu trang báo "Máy chủ đang lỗi, sẽ thử lại" mà người thử hoảng. Nhãn không đổi dù đã có mạng. |
| **Đạt** | Người thử chỉ đúng phiếu đã lên và chưa lên. Sau khi có mạng, tất cả phiếu đủ trường thành **Đã đồng bộ**. |
| **Không đạt** | Chỉ sai (**Chặn**), hoặc phiếu kẹt không đồng bộ mà không có câu giải thích. Kiểm lại phía giám sát viên: phiếu có thật trên server. |

### Bước 7. Giải quyết xung đột (nhiệm vụ 6; Q3; US-05)

| | |
|---|---|
| **Thao tác** | Người thử tắt mạng và sửa số thành viên của một phiếu đã đồng bộ. Người điều phối (giám sát viên, máy tính) sửa **cùng trường của cùng phiếu** thành số khác. Người thử bật mạng. |
| **Mong đợi** | Phiếu thành **Cần xử lý xung đột**, chỉ đọc. Màn xung đột nêu ai sửa, lúc nào; thẻ **Trước đó / Của bạn / Trên máy chủ**; không chọn sẵn; **Áp dụng và đồng bộ** chỉ bấm được khi đã chọn hết. Sau khi áp dụng thành **Chờ đồng bộ** rồi **Đã đồng bộ**, giá trị đúng như đã chọn. |
| **Lỗi cần để ý** | Không biết bấm vào đâu để xử lý. Không hiểu "Của bạn" và "Trên máy chủ". Chọn theo cảm tính mà không đọc. Hoảng vì tưởng mất dữ liệu. Giá trị sau áp dụng khác lựa chọn. |
| **Đạt** | Mở được màn xung đột, chọn một giá trị, nói đúng vì sao chọn, và giá trị cuối đúng lựa chọn. |
| **Không đạt** | Không mở được, hiểu sai hai bên (**Chặn**), hoặc giá trị cuối khác lựa chọn (lỗi nghiêm trọng, ghi lại ngay). |

### Bước 8. Xuất dữ liệu (nhiệm vụ 8; Q4; US-08)

| | |
|---|---|
| **Thao tác** | Lấy toàn bộ phiếu của biểu mẫu ra file mở bằng Excel (cần mạng). |
| **Mong đợi** | Tải được file CSV. Mở bằng Excel đọc đúng tiếng Việt, đủ số phiếu, đủ cột. |
| **Lỗi cần để ý** | Không thấy chỗ xuất. Chữ tiếng Việt vỡ dấu khi mở bằng Excel. Thiếu phiếu (nháp, phiếu chưa đồng bộ). Ô ngày hoặc số bị Excel đổi định dạng. |
| **Đạt** | Có file, mở được, số dòng khớp số phiếu đã đồng bộ. |
| **Không đạt** | Không tìm ra nút, file không mở được, hoặc thiếu hay sai dữ liệu. |

## 3. Phiếu ghi

Bản đầy đủ ở [user-test.md §6](user-test.md#6-phiếu-ghi-mỗi-nhiệm-vụ-một-dòng). Mỗi bước thêm các cột dưới (tương ứng nhiệm vụ trong user-test.md):

| Bước | Kết quả (Tự xong / Có gợi ý / Không xong) | Điểm dễ 1–7 | Phút | Bấm sai / quay lại | Đạt? | Nguyên lời người thử | Mức (Chặn / Khó chịu / Nhỏ) |
|---|---|---|---|---|---|---|---|
| 1 | | | | | | | |
| 2 | | | | | | | |
| 3 | | | | | | | |
| 4 | | | | | | | |
| 5 | | | | | | | |
| 6 | | | | | | | |
| 7 | | | | | | | |
| 8 | | | | | | | |

## 4. Mẫu ghi lỗi UX và phản hồi

Mỗi lỗi một khối (sao chép khối này). Người điều phối điền, không đoán thay người thử.

```
Mã lỗi: UT-<người thử>-<số>      Ví dụ UT-P1-03
Người thử: P1     Bước: 4     Điện thoại / trình duyệt: ______
Mức: Chặn / Khó chịu / Nhỏ
Màn hình: ______ (ví dụ trang chủ, điền phiếu)
Người thử làm gì: ______
Điều xảy ra: ______
Người thử nói (nguyên lời): "______"
Mong đợi: ______
Tái hiện được không: Luôn / Thỉnh thoảng / Chưa thử
Ảnh chụp màn hình: có / không (không chứa dữ liệu thật)
Gợi ý ban đầu của người quan sát (không bắt buộc): ______
Xử lý sau buổi: PR #__ / tech-debt N__ / ui.md / bỏ qua vì ______
```

**Câu hỏi cuối buổi** (ghi nguyên lời, từ [user-test.md §6](user-test.md#6-phiếu-ghi-mỗi-nhiệm-vụ-một-dòng)):

1. Lúc tắt mạng, bạn có lo phiếu bị mất không? Vì sao? ______
2. Khi app hỏi chọn giá trị (bước 7), bạn hiểu là chuyện gì đã xảy ra? ______
3. Nếu đi khảo sát thật, bạn có dùng app này thay giấy hoặc Google Form không? Điều gì làm bạn ngại? ______
4. Có chữ nào trên app bạn không hiểu? ______

**Tổng kết một buổi** (điền sau buổi, trước khi sang người sau):

| Câu hỏi | Trả lời được chưa? (Có / Một phần / Không) | Bằng chứng (mã lỗi, lời người thử) |
|---|---|---|
| Q1 Tự cài, tạo tài khoản, vào tổ chức | | |
| Q2 Tin phiếu đã lưu, biết khi nào đã lên server | | |
| Q3 Hiểu và tự chọn khi xung đột | | |
| Q4 Giám sát viên tự soạn form, lấy dữ liệu bảng | | |

Sau 2–3 buổi làm tiếp theo [user-test.md §8](user-test.md#8-sau-buổi-thử).

## Lịch sử

| Phiên bản | Ngày | Thay đổi |
|---|---|---|
| 0.1 | 2026-12-05 | Bản đầu: checklist 8 bước cho người quan sát (thao tác, mong đợi, lỗi cần để ý, đạt/không đạt), phiếu ghi, mẫu lỗi UX, tổng kết Q1–Q4. Chưa dùng buổi nào |
