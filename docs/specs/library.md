# Spec: Quản lý thư viện câu lạc bộ Đọc sách

Người duyệt: Trần Đăng Việt · Trạng thái: đã duyệt
Ngày: 17/12/2026 · Hợp đồng cố định: `docs/contract.md`

## User story
Là thủ thư của câu lạc bộ Đọc sách, mình muốn quản lý danh sách sách, mượn/trả, kiểm tra phiếu quá hạn và tìm nhanh sách theo tên hoặc tác giả không phân biệt dấu, để trả lời ngay cho bạn đọc xem sách còn hay hết và nhắc trả đúng hạn.

## Tiêu chí chấp nhận
Chạy trên bản sao dữ liệu mẫu (hôm nay 18/12/2026) bằng `node scripts/try.js`.

1. Lệnh xem danh sách sách: `node scripts/try.js books` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2` → mã thoát 0.
2. Mượn sách hợp lệ (kể cả gõ mã viết thường): `node scripts/try.js borrow s03 bd05` → `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027` → mã thoát 0.
3. Mượn sách thiếu tham số: `node scripts/try.js borrow S03` → `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>` → mã thoát 1.
4. Mượn mã sách không có: `node scripts/try.js borrow S99 BD05` → `Không có sách S99` → mã thoát 1.
5. Mượn mã bạn đọc không có: `node scripts/try.js borrow S03 BD09` → `Không có bạn đọc BD09` → mã thoát 1.
6. Bạn đọc có phiếu quá hạn không được mượn thêm: `node scripts/try.js borrow S03 BD04` → `BD04 có sách quá hạn, cần trả trước khi mượn` → mã thoát 1.
7. Bạn đọc đang giữ 3 cuốn không được mượn thêm: `node scripts/try.js borrow S03 BD03` → `BD03 đang mượn 3 cuốn, không mượn thêm được` → mã thoát 1.
8. Sách đã hết bản không mượn được: `node scripts/try.js borrow S02 BD05` → `Sách S02 đã hết bản` → mã thoát 1.
9. Trả sách đúng hạn: `node scripts/try.js return PM004` → `Đã trả phiếu PM004: S03 của BD03` → mã thoát 0.
10. Trả sách trễ hạn: `node scripts/try.js return PM003` → `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)` → mã thoát 0.
11. Trả phiếu đã trả từ trước: `node scripts/try.js return PM001` → `Phiếu PM001 đã trả ngày 02/12/2026` → mã thoát 1.
12. Xem danh sách phiếu quá hạn (hạn sớm trước): `node scripts/try.js overdue` → `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày`, `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày` → mã thoát 0.
13. Tìm sách theo tên không dấu, chữ thường (kèm số bản còn): `node scripts/try.js search mang` → `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3` → mã thoát 0.
14. Tìm sách theo tác giả không dấu, chữ thường: `node scripts/try.js search hung` → `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` → mã thoát 0.
15. Tìm sách không có kết quả khớp: `node scripts/try.js search python` → `Không tìm thấy sách với từ khóa "python"` → mã thoát 0.
16. Lệnh tìm sách thiếu từ khóa: `node scripts/try.js search` → `Cách dùng: node src/app.js search <từ khóa>` → mã thoát 1.

## Ngoài phạm vi
- Thêm sách mới, sửa tên sách hoặc xoá sách (chị Ngọc tự sửa tệp JSON).
- Phân trang, sắp xếp cầu kỳ cho kết quả tìm kiếm (giữ thứ tự trong `books.json`).
- Tự động gửi tin nhắn nhắc bạn đọc quá hạn.
- Giao diện web hoặc lưu dữ liệu vào cơ sở dữ liệu ngoài.

## Các cách đã cân nhắc
- Chọn: thêm lệnh riêng `search <từ khóa>` tìm không dấu, không phân biệt hoa thường trên cả tên sách và tác giả, in cùng định dạng với lệnh `books` để thấy ngay số bản còn.
- Bỏ: thêm cờ lọc vào lệnh `books` vì phải giữ nguyên hợp đồng cố định của `books`.
- Bỏ: tách hai lệnh riêng `search-name` và `search-author` vì chị Ngọc muốn gõ một chữ là ra cả chủ đề lẫn tác giả.
