const express = require("express");
const cors = require("cors");
const adminRouter = require("./routes/admin");
const userRouter = require("./routes/user");
const certificatesRouter = require("./routes/certificates");
const connectDatabase = require("./database/connect");

const app = express();

app.use(express.json());
app.use(cors({
  origin: process.env.CLIENT_ORIGINS?.split(",").map((origin) => origin.trim()).filter(Boolean) || true,
}));

app.get("/", (req, res) => {
  res.json({ service: "CourseHub API", status: "ok" });
});

app.get("/health", (req, res) => res.status(200).json({ status: "ok" }));

app.use("/admin", adminRouter);
app.use("/users", userRouter);
app.use("/certificates", certificatesRouter);

app.use((error, req, res, next) => {
  if (error?.name === "ZodError") return res.status(400).json({ message: error.issues[0]?.message || "Invalid request data" });
  if (error?.name === "CastError") return res.status(400).json({ message: "Invalid resource identifier" });
  if (error?.code === 11000) return res.status(409).json({ message: "This record already exists" });
  console.error(error);
  return res.status(500).json({ message: "Something went wrong. Please try again." });
});

const port = Number(process.env.PORT) || 3000;

if (require.main === module) {
  connectDatabase()
    .then(() => app.listen(port, () => console.log(`Server running on port ${port}`)))
    .catch((error) => {
      console.error("Unable to start server:", error.message);
      process.exit(1);
    });
}

module.exports = app;
