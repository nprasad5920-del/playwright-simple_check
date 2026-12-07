// Pure helper functions that do NOT need a page object.
// Page related actions belong in pages/BasePage.js. Check both files before adding anything.

function uniqueId(prefix = 'id') {
  return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
}

function addDays(days, from = new Date()) {
  const d = new Date(from);
  d.setDate(d.getDate() + days);
  return d;
}

function formatDate(date, locale = 'en-IN', options = { day: 'numeric', month: 'short', year: 'numeric' }) {
  return date.toLocaleDateString(locale, options);
}

async function retryAsync(fn, { retries = 3, delayMs = 500 } = {}) {
  let lastError;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

module.exports = { uniqueId, addDays, formatDate, retryAsync };
