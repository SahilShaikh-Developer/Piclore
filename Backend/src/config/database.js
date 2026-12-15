const mongoose = require("mongoose");
const { config } = require("./env");

async function connectToDB() {
  await mongoose.connect(config.mongoUri);

  console.log("Database connected");
}

module.exports = connectToDB;