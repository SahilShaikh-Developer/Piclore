const { rateLimit, ipKeyGenerator } = require("express-rate-limit");

const FIFTEEN_MINUTES_MS = 15 * 60 * 1000;
const ONE_HOUR_MS = 60 * 60 * 1000;

const AUTH_LIMIT_MESSAGE = Object.freeze({
  message: "Too many attempts. Please try again later.",
});

const UPLOAD_LIMIT_MESSAGE = Object.freeze({
  message: "Too many uploads. Please try again later.",
});

function createLimiter({ windowMs, limit, message, ...rest }) {
  return rateLimit({
    windowMs,
    limit,
    message,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    ...rest,
  });
}

function loginAccountKeyGenerator(req) {
  const rawUsername = req.body?.username;
  if (typeof rawUsername === "string") {
    const trimmed = rawUsername.trim();
    if (trimmed.length > 0) {
      return `user:${trimmed.toLowerCase().slice(0, 50)}`;
    }
  }

  const rawEmail = req.body?.email;
  if (typeof rawEmail === "string") {
    const trimmed = rawEmail.trim();
    if (trimmed.length > 0) {
      return `email:${trimmed.toLowerCase().slice(0, 254)}`;
    }
  }

  return req.ip ? `ip:${ipKeyGenerator(req.ip)}` : "ip:unknown";
}

const loginIpLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 30,
  skipSuccessfulRequests: true,
  message: AUTH_LIMIT_MESSAGE,
});

const loginUserLimiter = createLimiter({
  windowMs: FIFTEEN_MINUTES_MS,
  limit: 8,
  skipSuccessfulRequests: true,
  keyGenerator: loginAccountKeyGenerator,
  message: AUTH_LIMIT_MESSAGE,
});

const registerLimiter = createLimiter({
  windowMs: ONE_HOUR_MS,
  limit: 10,
  message: AUTH_LIMIT_MESSAGE,
});

const postUploadLimiter = createLimiter({
  windowMs: ONE_HOUR_MS,
  limit: 20,
  keyGenerator: (req) => String(req.user.id),
  message: UPLOAD_LIMIT_MESSAGE,
});

const profileUpdateLimiter = createLimiter({
  windowMs: ONE_HOUR_MS,
  limit: 30,
  keyGenerator: (req) => String(req.user.id),
  message: UPLOAD_LIMIT_MESSAGE,
});

module.exports = {
  loginIpLimiter,
  loginUserLimiter,
  registerLimiter,
  postUploadLimiter,
  profileUpdateLimiter,
};
