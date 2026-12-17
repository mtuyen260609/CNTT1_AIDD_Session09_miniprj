const { readData } = require('./store');
const { formatBookLine } = require('./books');

function normalizeText(text) {
  return String(text)
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function searchBooks(args) {
  const rawKeyword = args.join(' ').trim();
  if (!rawKeyword) {
    return { code: 1, errors: ['Cách dùng: node src/app.js search <từ khóa>'] };
  }

  const keyword = normalizeText(rawKeyword);
  const books = readData('books');
  const loans = readData('loans');

  const matches = books.filter(
    (book) =>
      normalizeText(book.name).includes(keyword) ||
      normalizeText(book.author).includes(keyword)
  );

  if (matches.length === 0) {
    return { code: 0, lines: [`Không tìm thấy sách với từ khóa "${rawKeyword}"`] };
  }

  const lines = matches.map((book) => formatBookLine(book, loans));
  return { code: 0, lines };
}

module.exports = { normalizeText, searchBooks };
