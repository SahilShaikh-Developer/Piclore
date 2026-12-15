const REQUIRED_ENV_VARS = [
  "MONGO_URI",
  "JWT_SECRET",
  "IMAGEKIT_PRIVATE_KEY",
];

function parsePort(rawPort) {
  if (typeof rawPort !== "string" || rawPort.trim().length === 0) {
    return 3000;
  }
  const trimmed = rawPort.trim();
  if (!/^\d+$/.test(trimmed)) {
    return null;
  }
  const parsed = Number(trimmed);
  if (!Number.isSafeInteger(parsed) || parsed < 1 || parsed > 65535) {
    return null;
  }
  return parsed;
}

function parseClientUrl(rawClientUrl) {
  if (typeof rawClientUrl !== "string" || rawClientUrl.trim().length === 0) {
    return "http://localhost:5173";
  }
  return rawClientUrl.trim().replace(/\/+$/, "") || "http://localhost:5173";
}

const nodeEnv =
  typeof process.env.NODE_ENV === "string" &&
  process.env.NODE_ENV.trim().length > 0
    ? process.env.NODE_ENV.trim()
    : "development";

const isProduction = nodeEnv === "production";

const config = Object.freeze({
  port: parsePort(process.env.PORT),
  clientUrl: parseClientUrl(process.env.CLIENT_URL),
  nodeEnv,
  isProduction,
  mongoUri: process.env.MONGO_URI || "",
  jwtSecret: process.env.JWT_SECRET || "",
  imagekitPrivateKey: process.env.IMAGEKIT_PRIVATE_KEY || "",
});

const cookieOptions = Object.freeze({
  httpOnly: true,
  sameSite: "lax",
  secure: isProduction,
  path: "/",
});

/**
 * Exits with code 1 if required env vars are missing or PORT is invalid.
 */
function validateEnv() {
  const missing = REQUIRED_ENV_VARS.filter((name) => {
    const value = process.env[name];
    return typeof value !== "string" || value.trim().length === 0;
  });
  const hasInvalidPort = config.port === null;

  if (missing.length > 0 && hasInvalidPort) {
    console.error(
      `Invalid environment: missing ${missing.join(", ")}; PORT must be an integer from 1 to 65535`,
    );
    process.exit(1);
  }

  if (hasInvalidPort) {
    console.error("Invalid environment: PORT must be an integer from 1 to 65535");
    process.exit(1);
  }

  if (missing.length > 0) {
    console.error(
      `Missing required environment variables: ${missing.join(", ")}`,
    );
    process.exit(1);
  }
}

module.exports = {
  config,
  cookieOptions,
  validateEnv,
};
