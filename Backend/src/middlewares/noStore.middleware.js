/**
 * Prevents browsers and shared caches from storing API responses.
 */
function noStore(req, res, next) {
  res.setHeader("Cache-Control", "no-store");
  next();
}

module.exports = noStore;
