const { readData } = require('./store');

function availableCopies(book, loans) {
  const borrowed = loans.filter(
    (loan) => loan.book === book.code && loan.return_date === null
  ).length;
  return book.copies - borrowed;
}

function formatBookLine(book, loans) {
  const remaining = availableCopies(book, loans);
  return `${book.code} | ${book.name} | ${book.author} | còn ${remaining}/${book.copies}`;
}

function listBooks() {
  const books = readData('books');
  const loans = readData('loans');
  const lines = books.map((book) => formatBookLine(book, loans));
  return { code: 0, lines };
}

module.exports = { availableCopies, formatBookLine, listBooks };
