const express = require("express");
const cookieParser = require("cookie-parser");
const cors = require("cors");
const mongoose = require("mongoose");
const { config } = require("./config/env");
const noStore = require("./middlewares/noStore.middleware");

const app = express();

if (config.trustProxyHops > 0) {
  app.set("trust proxy", config.trustProxyHops);
}

const allowedOrigins = config.isProduction
  ? [config.clientUrl]
  : Array.from(new Set([config.clientUrl, "http://localhost:5173"]));

app.use(express.json({ limit: "100kb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: allowedOrigins,
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
  }),
);

// require routes
const authRouter = require("./routes/auth.routes");
const postRouter = require("./routes/post.routes");
const userRouter = require("./routes/user.routes");

app.use("/api", noStore);

// health check (no database query or ping)
app.get("/api/health", (req, res) => {
  if (mongoose.connection.readyState === 1) {
    return res.status(200).json({ status: "ok" });
  }

  return res.status(503).json({ status: "unavailable" });
});

// using routes
app.use("/api/auth", authRouter);
app.use("/api/posts", postRouter);
app.use("/api/users", userRouter);

app.use("/api", (req, res) => {
  res.status(404).json({ message: "Not found" });
});

app.use((err, req, res, next) => {
  console.error(err?.message || "Internal server error", err?.stack || "");

  if (res.headersSent) {
    return next(err);
  }

  if (
    (req.path === "/api" || req.path.startsWith("/api/")) &&
    !res.getHeader("Cache-Control")
  ) {
    res.setHeader("Cache-Control", "no-store");
  }

  const candidateStatus =
    Number.isInteger(err?.status) && err.status >= 400 && err.status <= 599
      ? err.status
      : Number.isInteger(err?.statusCode) &&
          err.statusCode >= 400 &&
          err.statusCode <= 599
        ? err.statusCode
        : 500;

  const message =
    candidateStatus === 500
      ? config.isProduction
        ? "Something went wrong"
        : err?.message || "Something went wrong"
      : err?.message || "Request failed";

  return res.status(candidateStatus).json({ message });
});

module.exports = app;
