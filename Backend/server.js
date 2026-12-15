require("dotenv").config({ quiet: true });
const { config, validateEnv } = require("./src/config/env");

validateEnv();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

connectToDB().catch((err) => {
  console.error("Database connection failed:", err?.name || "Error");
});

app.listen(config.port, () => {
  console.log(`Server running on port ${config.port}`);
});
