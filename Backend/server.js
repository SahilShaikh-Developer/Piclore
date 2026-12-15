require("dotenv").config({ quiet: true });
const { config, validateEnv } = require("./src/config/env");

validateEnv();

const app = require("./src/app");
const connectToDB = require("./src/config/database");

async function startServer() {
  try {
    await connectToDB();
  } catch (err) {
    console.error(`Database connection failed: ${err?.name || "Error"}`);
    process.exit(1);
  }

  const server = app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });

  server.on("error", (err) => {
    console.error(`Server failed to start: ${err?.name || "Error"}`);
    process.exit(1);
  });
}

startServer();
