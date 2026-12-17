// Небольшие помощники для проверки данных
const isFilled = (v) => typeof v === 'string' && v.trim() !== '';
const text = (v) => (typeof v === 'string' ? v.trim() : '');
const toId = (v) => {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
};

module.exports = { isFilled, text, toId };
