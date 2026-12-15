const REQUIRED_ENV_VARS = [
  "MONGO_URI",
  "JWT_SECRET",
  "IMAGEKIT_PRIVATE_KEY",
];

function parsePort(rawPort) {
  if (typeof rawPort !== "string" || rawPort.trim().length === 0) {
    return 3000;
  }
  const parsed = Number(rawPort.trim());
  if (!Number.isInteger(parsed) || parsed <= 0 || parsed > 65535) {
    return 3000;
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
 * Exits with code 1 if any required secret or connection string is missing.
 */
function validateEnv() {
  const missing = REQUIRED_ENV_VARS.filter((name) => {
    const value = process.env[name];
    return typeof value !== "string" || value.trim().length === 0;
  });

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
