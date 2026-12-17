const { readData, writeData } = require('./store');
const { today, daysBetween, formatDate } = require('./dates');

function returnBook(args) {
  const rawCode = args[0] === undefined ? '' : String(args[0]).trim();
  if (!rawCode) {
    return { code: 1, errors: ['Cách dùng: node src/app.js return <mã phiếu>'] };
  }

  const loans = readData('loans');
  const loan = loans.find((item) => item.code.toUpperCase() === rawCode.toUpperCase());
  if (!loan) {
    return { code: 1, errors: [`Không có phiếu ${rawCode}`] };
  }

  if (loan.return_date !== null) {
    return {
      code: 1,
      errors: [`Phiếu ${loan.code} đã trả ngày ${formatDate(loan.return_date)}`],
    };
  }

  const currentDate = today();
  loan.return_date = currentDate;
  writeData('loans', loans);

  const lateDays = daysBetween(loan.due_date, currentDate);
  const suffix = lateDays > 0 ? ` (trễ ${lateDays} ngày)` : '';
  return {
    code: 0,
    lines: [`Đã trả phiếu ${loan.code}: ${loan.book} của ${loan.reader}${suffix}`],
  };
}

module.exports = { returnBook };
