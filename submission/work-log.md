# Nhật ký Mini project 1

Đề đã chọn (`library`, `expenses` hoặc `room-booking`): library
Bản Antigravity: 1.107.0
Mô hình agent đã dùng: Gemini (Antigravity IDE)
Preset quyền (Settings > General > Global Permissions > Permission preset): Request Review
Hết hạn mức (nếu có, ghi từ lượt nào, phần nào tự làm): Không

## 1. Nhật ký làm việc với agent (AI-2)

Mỗi lượt gửi cho agent một dòng, đánh số 1, 2, 3... theo thứ tự gửi. Cột Bước ghi `Brainstorm`, `Plan` hoặc `Task k` (ví dụ `Task 3`). Lượt Brainstorm là các lượt hỏi đáp tới khi agent ghi spec; lượt Plan và lượt đầu của mỗi task gửi ở một hội thoại mới. Cột "Agent đáp" tóm tắt câu agent hỏi (giữ dấu ?), điều agent đề xuất, hoặc việc agent đã làm (tệp nào, lệnh nào, kết quả agent báo). Cột "Quyết định chốt" ghi điều đã chốt sau lượt đó (để trống nếu chưa chốt gì).

| Lượt | Bước | Mình gửi gì (tóm tắt) | Agent đáp: hỏi gì, đề xuất gì, làm gì | Quyết định chốt |
|---|---|---|---|---|
| 1 | Brainstorm | Gửi lời giao mở hỏi đáp cố định của đề `library` | Đọc `AGENTS.md`, `docs/contract.md`, `data/`. Hỏi: chị Ngọc muốn tìm sách theo những trường nào (A: chỉ tên sách, B: tên sách và tác giả, C: thêm mã sách)? Đề xuất B. | Chốt tìm theo cả tên sách và tác giả (gõ một từ khóa là ra) |
| 2 | Brainstorm | Trả lời theo lời chị Ngọc: tìm cả tên sách và tác giả, hỗ trợ không dấu chữ thường | Hỏi: khi tìm thấy sách cần in những thông tin gì (A: chỉ mã và tên, B: giống dòng của lệnh `books` gồm cả số bản còn/tổng)? Đề xuất B. | Chốt in cùng định dạng với `books` để chị Ngọc biết ngay còn hay hết |
| 3 | Brainstorm | Chọn B, giữ thứ tự `books.json`, không phân trang và không làm lệnh thêm/sửa sách | Nêu 3 cách làm: (1) lệnh riêng `search <từ khóa>`, (2) cờ lọc vào `books`, (3) tách 2 lệnh theo tên/tác giả. Đề xuất (1). Hỏi chọn cách nào? | Chốt cách (1): thêm lệnh riêng `search <từ khóa>` |
| 4 | Brainstorm | Chọn cách (1), chốt trường hợp không tìm thấy in thông báo mã thoát 0 và thiếu từ khóa báo lỗi mã thoát 1 | Trình bày lại toàn bộ thiết kế (User story, tiêu chí cho 4 lệnh hợp đồng + `search`, Ngoài phạm vi) và hỏi: "Điều gì sai hoặc còn thiếu?" | Chốt thiết kế lệnh `search` và danh sách Ngoài phạm vi |
| 5 | Brainstorm | Xác nhận thiết kế đúng, yêu cầu ghi spec vào `docs/specs/library.md` | Đã ghi `docs/specs/library.md`, không sửa tệp nào khác, dừng lại chờ duyệt. | Đã có bản nháp `docs/specs/library.md` để tự duyệt |
| 6 | Plan | Mở hội thoại mới, gửi lời giao lập plan cố định | Đọc spec, hợp đồng, `AGENTS.md`; ghi `docs/plans/library.md` gồm 5 task nhỏ, mỗi task có `Run:` và `Expected:`, dừng lại chưa viết mã. | Chốt plan 5 task trong `docs/plans/library.md` |
| 7 | Task 1 | Mở hội thoại mới, giao làm Task 1 (`books`) | Tạo `src/books.js` (`availableCopies`, `formatBookLine`, `listBooks`), nối nhánh `books` trong `src/app.js`, chạy `node scripts/try.js books` và báo 8 dòng sách khớp. | Hoàn thành lệnh `books` |
| 8 | Task 2 | Mở hội thoại mới, giao làm Task 2 (`borrow`) | Tạo `src/borrow.js` kiểm tra đủ 6 quy định theo thứ tự, nối vào `src/app.js`, chạy thử 7 lệnh `borrow` và báo kết quả khớp. | Hoàn thành lệnh `borrow` |
| 9 | Task 3 | Mở hội thoại mới, giao làm Task 3 (`return`) | Tạo `src/return.js` xử lý trả đúng hạn và trễ hạn, nối vào `src/app.js`, chạy thử `PM004`, `PM003`, `PM001`, `PM999`. | Hoàn thành lệnh `return` |
| 10 | Task 4 | Mở hội thoại mới, giao làm Task 4 (`overdue`) | Tạo `src/overdue.js` lọc và sắp xếp phiếu quá hạn, nối vào `src/app.js`, chạy `overdue` và `npm test` báo 18/18 qua. | Hoàn thành lệnh `overdue` (18/18 test hợp đồng) |
| 11 | Task 5 | Mở hội thoại mới, giao làm Task 5 (`search`) | Tạo `src/search.js` chuẩn hóa không dấu, nối vào `src/app.js`, cập nhật `USAGE` và `AGENTS.md`, chạy 4 lệnh `search` và `npm test`. | Hoàn thành lệnh mở `search` |

## 2. Duyệt spec và plan (AI-0)

Mỗi chỗ đã đọc kỹ khi duyệt là một dòng: chỗ giữ nguyên vì đúng, chỗ tự sửa hoặc thêm. Cột Tài liệu ghi `Spec` hoặc `Plan`. Quyết định ghi `Giữ`, `Sửa` hoặc `Loại bỏ`. Lý do dẫn hợp đồng, dữ liệu hoặc lệnh đã chạy.

| STT | Tài liệu | Chỗ | Quyết định | Lý do |
|---|---|---|---|---|
| 1 | Spec | Dòng đầu trạng thái duyệt | Sửa | Đổi từ `Người duyệt: (chờ) · Trạng thái: chờ duyệt` sang `Người duyệt: Trần Đăng Việt · Trạng thái: đã duyệt` sau khi tự đối chiếu xong. |
| 2 | Spec | Tiêu chí 1–12 cho 4 lệnh hợp đồng | Giữ | Đã đếm tay trên `data/books.json`, `data/loans.json` với `TODAY=2026-12-18` (S01 còn 1/2, S02 còn 0/1, S03 còn 2/3, PM003 trễ 8 ngày, PM009 trễ 3 ngày) khớp `docs/contract.md`. |
| 3 | Spec | Tiêu chí 13–16 cho lệnh `search` | Sửa | Bổ sung đủ 4 tiêu chí rõ lệnh, dòng in đúng từng chữ trong backtick và mã thoát (tìm theo tên `mang`, theo tác giả `hung`, không có kết quả `python`, thiếu từ khóa mã thoát 1). |
| 4 | Plan | Thứ tự phụ thuộc Task 1 → Task 5 | Giữ | Task 1 tạo `src/books.js` trước khi Task 2 dùng `availableCopies` và Task 5 dùng `formatBookLine`; không có phụ thuộc ngược. |
| 5 | Plan | Cách kiểm `Run:` và `Expected:` ở cả 5 task | Giữ | Mọi task đều có lệnh `node scripts/try.js ...` và kết quả cụ thể khớp từng chữ với spec; không có câu mơ hồ và không có bước tự commit. |

## 3. Kiểm từng task (AI-0)

Mỗi task của plan một dòng, ghi sau khi đã tự chạy lệnh kiểm và đọc diff, trước khi commit task đó. Cột Commit ghi 7 ký tự đầu mã commit `Task k` (`git log --oneline`). Cột Ai làm ghi `Agent` hoặc `Tự làm` (khi hết hạn mức). Cột Lệnh kiểm ghi lệnh đã chạy trong dấu `` ` ``. Quyết định ghi `Giữ` (nhận bản agent), `Sửa` (sửa tay hoặc gửi một lượt `Còn lỗi:`) hoặc `Loại bỏ` (bỏ phần agent làm thừa hoặc sai). Ghi chú nói đã sửa gì, bỏ gì, vì sao.

| Task | Commit | Ai làm | Lệnh kiểm đã chạy | Kết quả | Quyết định | Ghi chú |
|---|---|---|---|---|---|---|
| Task 1 | `f8d4b7d` | Agent | `node scripts/try.js books` | In đủ 8 dòng S01–S08 đúng số bản còn, mã thoát 0 | Giữ | Đọc `git diff` chỉ thêm `src/books.js` và nối nhánh `books` trong `src/app.js`, không sửa `data/`. |
| Task 2 | `3c0fe8f` | Agent | `node scripts/try.js borrow s03 bd05`, 6 ca lỗi `borrow` | Tạo `PM010` hạn `01/01/2027` (mã thoát 0); 6 ca lỗi đúng thứ tự (mã thoát 1) | Giữ | Kiểm tra `git diff` xác nhận đúng thứ tự 6 quy định trong `docs/contract.md`, dùng `writeData` và `today()`. |
| Task 3 | `dba72c5` | Agent | `node scripts/try.js return PM004`, `return PM003`, `return PM001`, `return PM999` | Đúng hạn không ghi trễ, `PM003` ghi `(trễ 8 ngày)`, `PM001` và `PM999` mã thoát 1 | Giữ | Diff sạch, chỉ thêm `src/return.js` và nối vào `src/app.js`, không đụng dữ liệu thật. |
| Task 4 | `40676f0` | Agent | `node scripts/try.js overdue`, `npm test` | In `PM003` (trễ 8 ngày) trước `PM009` (trễ 3 ngày); `npm test` 18/18 qua | Giữ | Toàn bộ 18 test hợp đồng đạt, không sửa `test/contract.test.js` hay `data/`. |
| Task 5 | `cc6bc72` | Agent | `node scripts/try.js search mang`, `search hung`, `search python`, `search`, `npm test` | Tìm không dấu khớp S03/S01 kèm số bản còn, `python` báo không thấy, thiếu từ khóa mã thoát 1; `npm test` 18/18 qua | Giữ | Đọc diff thấy `src/search.js` xử lý cả `đ`/`Đ`, cập nhật `USAGE` và thêm ví dụ `search` vào `AGENTS.md`. |

## 4. Yêu cầu đã gửi

Chép nguyên văn từng lượt đã gửi, mỗi lượt một mục `### Lượt n`.

### Lượt 1
Mình muốn hỏi đáp trước khi làm, chưa viết code. Repo đã có hợp đồng 4 lệnh trong docs/contract.md (giữ nguyên, không đổi) và file quy ước AGENTS.md. Yêu cầu của chị Ngọc: "Thư viện câu lạc bộ đang ghi mượn trả bằng sổ tay, cuối tuần chị dò sổ mới biết ai giữ sách quá hạn. Em làm giúp chị chương trình mượn, trả sách theo quy định của câu lạc bộ. À, các bạn hay nhắn hỏi thư viện có sách về chủ đề này chủ đề kia không, chị toàn phải mở sổ dò từng dòng."
Hãy đọc dự án rồi hỏi mình từng câu một về phần chưa rõ, mỗi câu kèm vài phương án và phương án bạn khuyên. Dừng lại chờ mình trả lời; mình trả lời ngắn.
Khi đã đủ, nêu các cách làm kèm đề xuất để mình chọn, rồi trình bày lại thiết kế; cuối phần trình bày hỏi "Điều gì sai hoặc còn thiếu?".
Chỉ khi mình xác nhận mới ghi spec vào docs/specs/library.md. Dưới tiêu đề ghi một dòng "Người duyệt: (chờ) · Trạng thái: chờ duyệt". Ba mục: User story ("Là ..., mình muốn ..., để ..."); Tiêu chí chấp nhận (đánh số; mỗi tiêu chí ghi lệnh node scripts/try.js trong dấu backtick → kết quả in ra đúng từng chữ trong dấu backtick → mã thoát; có cả trường hợp lỗi); Ngoài phạm vi.
Không sửa tệp nào khác, không commit. Ghi spec xong thì dừng, chưa lập plan.

### Lượt 2
Chị Ngọc bảo các bạn hỏi kiểu "có sách nào về mạng không", "có sách của thầy Hùng không", nhiều bạn gõ không dấu, chữ thường. Chọn B: tìm theo cả tên sách và tác giả, không phân biệt hoa thường và dấu tiếng Việt.

### Lượt 3
Chọn B: in giống dòng của lệnh books để chị Ngọc biết ngay sách còn hay hết. Giữ nguyên thứ tự trong books.json, không cần phân trang hay sắp xếp cầu kỳ. Thêm, sửa sách chưa cần làm.

### Lượt 4
Chọn cách (1): thêm lệnh riêng search <từ khóa>. Nếu không có sách khớp thì in Không tìm thấy sách với từ khóa "<từ khóa>", mã thoát 0. Thiếu từ khóa thì in Cách dùng: node src/app.js search <từ khóa>, mã thoát 1.

### Lượt 5
Đúng rồi, không thiếu gì. Ghi spec vào docs/specs/library.md rồi dừng lại.

### Lượt 6
Lập plan cho spec đã duyệt docs/specs/library.md (mình đã sửa trực tiếp trong tệp và đã commit). Đọc lại spec, docs/contract.md và AGENTS.md rồi lưu plan vào docs/plans/library.md.
Đầu plan ghi một dòng **Spec:** `docs/specs/library.md`. Chia thành các task nhỏ, mỗi task có tiêu đề "### Task N: tên", mục **Files:** (Create hoặc Modify từng tệp), mục **Interfaces:** (Consumes chỉ nhắc task đứng trước; Produces), rồi các bước. Task nào cũng có dòng Run: với lệnh trong dấu backtick và dòng Expected: với kết quả cụ thể; không viết "chạy ổn", "đảm bảo...". Mỗi tiêu chí của spec phải có lệnh kiểm ở một task nào đó. Bước cuối của mỗi task là dừng để mình đọc diff, không có bước commit.
Không viết mã, không sửa tệp nào khác, không commit. Viết plan xong thì dừng, chưa làm theo plan.

### Lượt 7
Làm Task 1 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 8
Làm Task 2 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 9
Làm Task 3 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 10
Làm Task 4 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.

### Lượt 11
Làm Task 5 trong plan docs/plans/library.md. Chỉ làm đúng task này, chạy các lệnh kiểm (Run) của task và báo kết quả. Không sửa data/, không commit.
