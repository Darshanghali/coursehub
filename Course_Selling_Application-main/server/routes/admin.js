const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { z } = require("zod");
const { SECRET, authenticateJwt, requireRole } = require("../middleware/auth");
const { Admin, Course } = require("../database/models");
const { cloudinary, upload } = require("../services/upload");

const router = express.Router();
const credentialsSchema = z.object({
  username: z.string().email().max(50).transform((value) => value.toLowerCase()),
  password: z.string().min(8, "Password must be at least 8 characters").max(72),
});
const courseSchema = z.object({
  title: z.string().min(3).max(120), description: z.string().min(10).max(2000),
  price: z.coerce.number().min(0), imageLink: z.string().url(), published: z.coerce.boolean().optional(),
});
const adminOnly = [authenticateJwt, requireRole("admin")];
const issueToken = (username) => jwt.sign({ username, role: "admin" }, SECRET, { expiresIn: "8h" });

router.post("/signup", async (req, res, next) => { try {
  const { username, password } = credentialsSchema.parse(req.body);
  if (await Admin.exists({ username })) return res.status(409).json({ message: "Admin already exists" });
  await Admin.create({ username, password: await bcrypt.hash(password, 12) });
  return res.status(201).json({ message: "Admin created successfully", token: issueToken(username) });
} catch (error) { next(error); } });

router.post("/login", async (req, res, next) => { try {
  const { username, password } = credentialsSchema.parse(req.body);
  const admin = await Admin.findOne({ username }).select("+password");
  if (!admin) return res.status(401).json({ message: "Invalid email or password" });
  const passwordMatches = admin.password.startsWith("$2") ? await bcrypt.compare(password, admin.password) : password === admin.password;
  if (!passwordMatches) return res.status(401).json({ message: "Invalid email or password" });
  if (!admin.password.startsWith("$2")) { admin.password = await bcrypt.hash(password, 12); await admin.save(); }
  return res.json({ message: "Logged in successfully", token: issueToken(username) });
} catch (error) { next(error); } });

router.get("/me", ...adminOnly, (req, res) => res.json({ username: req.user.username, role: req.user.role }));

router.post("/courses", ...adminOnly, upload.single("video"), async (req, res, next) => { try {
  const data = courseSchema.parse(req.body);
  if (!req.file) return res.status(400).json({ message: "A course video is required" });
  const videoUpload = await cloudinary.uploader.upload(req.file.path, { resource_type: "video", folder: "coursehub/videos" });
  const course = await Course.create({ ...data, video: videoUpload.secure_url });
  return res.status(201).json({ message: "Course created successfully", course });
} catch (error) { next(error); } });

router.get("/courses", ...adminOnly, async (req, res, next) => { try { res.json({ courses: await Course.find({}).sort({ createdAt: -1 }) }); } catch (error) { next(error); } });
router.get("/courses/:courseId", ...adminOnly, async (req, res, next) => { try {
  const course = await Course.findById(req.params.courseId);
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json({ course });
} catch (error) { next(error); } });

router.put("/courses/:courseId", ...adminOnly, upload.single("video"), async (req, res, next) => { try {
  const data = courseSchema.partial().parse(req.body);
  if (req.file) {
    const videoUpload = await cloudinary.uploader.upload(req.file.path, { resource_type: "video", folder: "coursehub/videos" });
    data.video = videoUpload.secure_url;
  }
  const course = await Course.findByIdAndUpdate(req.params.courseId, data, { new: true, runValidators: true });
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json({ message: "Course updated successfully", course });
} catch (error) { next(error); } });

router.delete("/courses/:courseId", ...adminOnly, async (req, res, next) => { try {
  const course = await Course.findByIdAndDelete(req.params.courseId);
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json({ message: "Course deleted successfully" });
} catch (error) { next(error); } });

module.exports = router;
