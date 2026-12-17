const { readData, writeData } = require('./store');
const { today, addDays, formatDate } = require('./dates');
const { availableCopies } = require('./books');

function nextLoanCode(loans) {
  let maxNum = 0;
  for (const loan of loans) {
    const match = /^PM(\d+)$/i.exec(loan.code);
    if (match) {
      const num = Number(match[1]);
      if (num > maxNum) maxNum = num;
    }
  }
  return `PM${String(maxNum + 1).padStart(3, '0')}`;
}

function borrowBook(args) {
  const rawBook = args[0] === undefined ? '' : String(args[0]).trim();
  const rawReader = args[1] === undefined ? '' : String(args[1]).trim();
  if (!rawBook || !rawReader) {
    return {
      code: 1,
      errors: ['Cách dùng: node src/app.js borrow <mã sách> <mã bạn đọc>'],
    };
  }

  const books = readData('books');
  const readers = readData('readers');
  const loans = readData('loans');

  const book = books.find((b) => b.code.toUpperCase() === rawBook.toUpperCase());
  if (!book) {
    return { code: 1, errors: [`Không có sách ${rawBook}`] };
  }

  const reader = readers.find((r) => r.code.toUpperCase() === rawReader.toUpperCase());
  if (!reader) {
    return { code: 1, errors: [`Không có bạn đọc ${rawReader}`] };
  }

  const currentDate = today();
  const activeLoans = loans.filter(
    (loan) => loan.reader === reader.code && loan.return_date === null
  );

  const hasOverdue = activeLoans.some((loan) => loan.due_date < currentDate);
  if (hasOverdue) {
    return {
      code: 1,
      errors: [`${reader.code} có sách quá hạn, cần trả trước khi mượn`],
    };
  }

  if (activeLoans.length >= 3) {
    return {
      code: 1,
      errors: [`${reader.code} đang mượn 3 cuốn, không mượn thêm được`],
    };
  }

  if (availableCopies(book, loans) <= 0) {
    return { code: 1, errors: [`Sách ${book.code} đã hết bản`] };
  }

  const code = nextLoanCode(loans);
  const dueDate = addDays(currentDate, 14);
  loans.push({
    code,
    book: book.code,
    reader: reader.code,
    borrow_date: currentDate,
    due_date: dueDate,
    return_date: null,
  });
  writeData('loans', loans);

  return {
    code: 0,
    lines: [`Đã tạo phiếu ${code}: ${book.code} cho ${reader.code}, hạn trả ${formatDate(dueDate)}`],
  };
}

module.exports = { borrowBook };
