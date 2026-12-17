# Kế hoạch triển khai ứng dụng Thư viện sách (`library`)

**Spec:** `docs/specs/library.md`
**Hợp đồng:** `docs/contract.md`
**Quy ước:** `AGENTS.md`

---

### Task 1: Cài đặt lệnh `books` xem danh sách sách và số bản còn

**Files:**
- Create: `src/books.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData` từ `src/store.js`.
- Produces: `availableCopies(book, loans)`, `formatBookLine(book, loans)`, `listBooks()` từ `src/books.js`; nhánh lệnh `books` trong `src/app.js`.

- [ ] **Step 1: Tạo `src/books.js`**
Viết `availableCopies(book, loans)` tính `book.copies` trừ số phiếu trong `loans` có `loan.book === book.code && loan.return_date === null`. Viết `formatBookLine(book, loans)` trả về `<code > | <name> | <author> | còn <còn>/<copies>`. Viết `listBooks()` đọc `books` và `loans` qua `readData`, trả `{ code: 0, lines }`.
- [ ] **Step 2: Nối nhánh `books` trong `src/app.js`**
Gọi `listBooks()` khi `params[0] === 'books'`.
- [ ] **Step 3: Kiểm tra lệnh `books`**
Run: `node scripts/try.js books`
Expected: in 8 dòng sách từ `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2` đến `S08 | Toán rời rạc | Bùi Thanh Tâm | còn 1/2`, `S02 | Cấu trúc dữ liệu và giải thuật | Lê Minh Châu | còn 0/1`, `mã thoát 0`.
Run: `npm test`
Expected: các ca `books` và cách dùng qua (`pass 4`).
- [ ] **Step 4: Dừng để người làm đọc diff**
Dừng lại, không tự commit.

---

### Task 2: Cài đặt lệnh `borrow` kiểm tra 6 quy định mượn sách

**Files:**
- Create: `src/borrow.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData`, `writeData` từ `src/store.js`; `today`, `addDays`, `formatDate` từ `src/dates.js`; `availableCopies` từ `src/books.js` (Task 1).
- Produces: `borrowBook(args)` từ `src/borrow.js`; nhánh lệnh `borrow` trong `src/app.js`.

- [ ] **Step 1: Tạo `src/borrow.js`**
Kiểm tra đúng thứ tự 6 điều kiện của hợp đồng: thiếu tham số → sách không tồn tại (in lại đúng chữ đã trim) → bạn đọc không tồn tại → bạn đọc có phiếu quá hạn (`return_date === null && due_date < today()`) → bạn đọc đang giữ `>= 3` cuốn → sách hết bản (`availableCopies <= 0`). Hợp lệ thì sinh mã phiếu `PM` + 3 chữ số (số lớn nhất + 1), ghi `loans.json` qua `writeData`, trả `{ code: 0, lines: ['Đã tạo phiếu ...'] }`.
- [ ] **Step 2: Nối nhánh `borrow` trong `src/app.js`**
Gọi `borrowBook(params.slice(1))` khi `params[0] === 'borrow'`.
- [ ] **Step 3: Kiểm tra lệnh `borrow`**
Run: `node scripts/try.js borrow s03 bd05`
Expected: `Đã tạo phiếu PM010: S03 cho BD05, hạn trả 01/01/2027`, `mã thoát 0`.
Run: `node scripts/try.js borrow S03`
Expected: `Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>`, `mã thoát 1`.
Run: `node scripts/try.js borrow S99 BD05`
Expected: `Không có sách S99`, `mã thoát 1`.
Run: `node scripts/try.js borrow S03 BD09`
Expected: `Không có bạn đọc BD09`, `mã thoát 1`.
Run: `node scripts/try.js borrow S03 BD04`
Expected: `BD04 có sách quá hạn, cần trả trước khi mượn`, `mã thoát 1`.
Run: `node scripts/try.js borrow S03 BD03`
Expected: `BD03 đang mượn 3 cuốn, không mượn thêm được`, `mã thoát 1`.
Run: `node scripts/try.js borrow S02 BD05`
Expected: `Sách S02 đã hết bản`, `mã thoát 1`.
- [ ] **Step 4: Dừng để người làm đọc diff**
Dừng lại, không tự commit.

---

### Task 3: Cài đặt lệnh `return` trả sách đúng hạn và trễ hạn

**Files:**
- Create: `src/return.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData`, `writeData` từ `src/store.js`; `today`, `daysBetween`, `formatDate` từ `src/dates.js`.
- Produces: `returnBook(args)` từ `src/return.js`; nhánh lệnh `return` trong `src/app.js`.

- [ ] **Step 1: Tạo `src/return.js`**
Kiểm tra đúng thứ tự 3 lỗi: thiếu mã phiếu → không có phiếu (in đúng chữ đã trim) → phiếu đã có `return_date` (`Phiếu <mã> đã trả ngày <dd/mm/yyyy>`). Hợp lệ thì cập nhật `return_date = today()`, lưu qua `writeData`; nếu `daysBetween(due_date, today()) > 0` thì nối thêm ` (trễ <n> ngày)`.
- [ ] **Step 2: Nối nhánh `return` trong `src/app.js`**
Gọi `returnBook(params.slice(1))` khi `params[0] === 'return'`.
- [ ] **Step 3: Kiểm tra lệnh `return`**
Run: `node scripts/try.js return PM004`
Expected: `Đã trả phiếu PM004: S03 của BD03`, `mã thoát 0`.
Run: `node scripts/try.js return PM003`
Expected: `Đã trả phiếu PM003: S04 của BD04 (trễ 8 ngày)`, `mã thoát 0`.
Run: `node scripts/try.js return PM001`
Expected: `Phiếu PM001 đã trả ngày 02/12/2026`, `mã thoát 1`.
- [ ] **Step 4: Dừng để người làm đọc diff**
Dừng lại, không tự commit.

---

### Task 4: Cài đặt lệnh `overdue` liệt kê phiếu quá hạn

**Files:**
- Create: `src/overdue.js`
- Modify: `src/app.js`

**Interfaces:**
- Consumes: `readData` từ `src/store.js`; `today`, `daysBetween`, `formatDate` từ `src/dates.js`.
- Produces: `listOverdue()` từ `src/overdue.js`; nhánh lệnh `overdue` trong `src/app.js`.

- [ ] **Step 1: Tạo `src/overdue.js`**
Lọc phiếu có `return_date === null && due_date < today()`, sắp xếp `due_date` tăng dần (cùng hạn thì `code` tăng dần). Không có phiếu nào trả `Không có phiếu quá hạn`; có thì định dạng `<mã phiếu> | <mã sách> | <mã bạn đọc> | hạn <dd/mm/yyyy> | trễ <n> ngày`.
- [ ] **Step 2: Nối nhánh `overdue` trong `src/app.js`**
Gọi `listOverdue()` khi `params[0] === 'overdue'`.
- [ ] **Step 3: Kiểm tra lệnh `overdue` và bộ test hợp đồng**
Run: `node scripts/try.js overdue`
Expected: `PM003 | S04 | BD04 | hạn 10/12/2026 | trễ 8 ngày` và `PM009 | S07 | BD02 | hạn 15/12/2026 | trễ 3 ngày`, `mã thoát 0`.
Run: `npm test`
Expected: `pass 18`, `fail 0`.
- [ ] **Step 4: Dừng để người làm đọc diff**
Dừng lại, không tự commit.

---

### Task 5: Cài đặt lệnh mở `search` tìm sách không dấu theo tên hoặc tác giả

**Files:**
- Create: `src/search.js`
- Modify: `src/app.js`
- Modify: `AGENTS.md`

**Interfaces:**
- Consumes: `readData` từ `src/store.js`; `formatBookLine` từ `src/books.js` (Task 1).
- Produces: `normalizeText(text)`, `searchBooks(args)` từ `src/search.js`; nhánh lệnh `search` và dòng hướng dẫn mới trong `USAGE` của `src/app.js`.

- [ ] **Step 1: Tạo `src/search.js`**
Viết `normalizeText(text)` bỏ dấu tiếng Việt (kể cả `đ`/`Đ` thành `d`), viết thường, gộp khoảng trắng thừa. Trong `searchBooks(args)`: nối `args.join(' ').trim()`; nếu rỗng trả `{ code: 1, errors: ['Cách dùng: node src/app.js search <từ khóa>'] }`; ngược lại lọc các sách có tên hoặc tác giả chứa từ khóa đã chuẩn hoá (giữ thứ tự `books.json`), dùng `formatBookLine` để in kèm số bản còn; không có kết quả trả `Không tìm thấy sách với từ khóa "<từ khóa>"`, mã thoát 0.
- [ ] **Step 2: Nối nhánh `search` trong `src/app.js` và bổ sung lệnh vào `AGENTS.md`**
Thêm dòng hướng dẫn lệnh `search` vào `USAGE`, gọi `searchBooks(params.slice(1))` khi `params[0] === 'search'`. Thêm ví dụ `node scripts/try.js search mang` vào mục `## Lệnh` của `AGENTS.md`.
- [ ] **Step 3: Kiểm tra lệnh `search` và chạy lại toàn bộ test**
Run: `node scripts/try.js search mang`
Expected: `S03 | Mạng máy tính nhập môn | Trần Quốc Bảo | còn 2/3`, `mã thoát 0`.
Run: `node scripts/try.js search hung`
Expected: `S01 | Lập trình JavaScript cơ bản | Nguyễn Văn Hùng | còn 1/2`, `mã thoát 0`.
Run: `node scripts/try.js search python`
Expected: `Không tìm thấy sách với từ khóa "python"`, `mã thoát 0`.
Run: `node scripts/try.js search`
Expected: `Cách dùng: node src/app.js search <từ khóa>`, `mã thoát 1`.
Run: `npm test`
Expected: `pass 18`, `fail 0`.
- [ ] **Step 4: Dừng để người làm đọc diff**
Dừng lại, không tự commit.
