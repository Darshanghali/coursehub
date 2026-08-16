const mongoose = require("mongoose");
require("dotenv").config();

const DB_CONNECT = process.env.DB_CONNECT;

async function connectDatabase() {
  if (!DB_CONNECT) {
    throw new Error("DB_CONNECT is not configured");
  }

  await mongoose.connect(DB_CONNECT);
  console.log("Connected to MongoDB");
}

module.exports = connectDatabase;
