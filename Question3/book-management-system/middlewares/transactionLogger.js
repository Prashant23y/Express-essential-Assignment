module.exports = function transactionLogger(action, book, readerName) {
  const now = new Date().toISOString();
  console.log(`[${now}] ${readerName} ${action} "${book.title}"`);
};
