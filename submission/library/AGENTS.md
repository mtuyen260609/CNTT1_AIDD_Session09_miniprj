# Thư viện câu lạc bộ Đọc sách (library)

## Lệnh
- Chạy bộ test hợp đồng: `npm test`
- Chạy thử lệnh trên bản sao dữ liệu (hôm nay 18/12/2026): `node scripts/try.js books`
- Xem phiếu quá hạn trên bản sao dữ liệu: `node scripts/try.js overdue`
- Thử mượn sách trên bản sao dữ liệu: `node scripts/try.js borrow S03 BD05`
- Thử trả sách trên bản sao dữ liệu: `node scripts/try.js return PM004`
- Tìm sách không dấu theo tên hoặc tác giả: `node scripts/try.js search mang`

## Cấu trúc thư mục
- `src/app.js`: điểm khởi chạy CLI, hàm `run(params)` trả `{ code, lines, errors }` và khối `USAGE`
- `src/store.js`: `readData(name)` và `writeData(name, data)` đọc/ghi JSON theo biến môi trường `APP_DATA`
- `src/dates.js`: `today()`, `isDate`, `addDays`, `daysBetween`, `formatDate`
- `data/`: dữ liệu thật của thư viện gồm `data/books.json`, `data/readers.json`, `data/loans.json`
- `docs/contract.md`: hợp đồng cố định cho 4 lệnh `books`, `borrow`, `return`, `overdue`
- `scripts/try.js`: chạy app trên bản sao tạm của `data/` với `TODAY=2026-12-18`
- `test/contract.test.js`: bộ 18 test hợp đồng cố định

## Quy ước code
- Node thuần CommonJS (`require`, `module.exports`), dùng `const`/`let`, so sánh `===`, thụt lề 2 khoảng trắng
- Đặt tên tệp, biến, hàm tiếng Anh; mỗi lệnh cài đặt trong tệp riêng ở `src/`, `src/app.js` chỉ điều phối
- Đọc/ghi dữ liệu bắt buộc qua `readData`, `writeData` của `src/store.js`
- Ngày hôm nay bắt buộc lấy qua `today()` và định dạng hiển thị qua `formatDate()` của `src/dates.js`
- Thành công trả `code: 0` và `lines` (`console.log`); lỗi người dùng trả `code: 1` và đúng một câu ở `errors` (`console.error`), dữ liệu không đổi
- Mã sách, bạn đọc, phiếu so sánh không phân biệt hoa thường và cắt khoảng trắng hai đầu; câu in dùng mã viết hoa, câu lỗi "Không có ..." in đúng chữ người dùng gõ (đã cắt khoảng trắng)

## Không được làm
- Không sửa tay tệp trong `data/` (mọi lệnh thử phải chạy qua `node scripts/try.js`)
- Không sửa `docs/contract.md`, `test/contract.test.js`, `scripts/try.js`, `package.json`
- Không cài thêm gói npm (dự án dùng Node thuần không có thư viện ngoài)
- Không dùng `new Date()` trực tiếp để lấy ngày hôm nay (phải gọi `today()` để khớp biến môi trường `TODAY`)
- Agent không tự chạy `git add` hay `git commit` (xong mỗi task thì dừng để người làm tự kiểm và commit)
