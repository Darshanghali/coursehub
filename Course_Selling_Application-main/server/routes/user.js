const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { z } = require("zod");
const { SECRET, authenticateJwt, requireRole } = require("../middleware/auth");
const { User, Course } = require("../database/models");

const router = express.Router();
const credentialsSchema = z.object({ username: z.string().email().max(50).transform((value) => value.toLowerCase()), password: z.string().min(8, "Password must be at least 8 characters").max(72) });
const userOnly = [authenticateJwt, requireRole("user")];
const issueToken = (username) => jwt.sign({ username, role: "user" }, SECRET, { expiresIn: "8h" });

router.post("/signup", async (req, res, next) => { try {
  const { username, password } = credentialsSchema.parse(req.body);
  if (await User.exists({ username })) return res.status(409).json({ message: "User already exists" });
  await User.create({ username, password: await bcrypt.hash(password, 12) });
  return res.status(201).json({ message: "User created successfully", token: issueToken(username) });
} catch (error) { next(error); } });
router.post("/login", async (req, res, next) => { try {
  const { username, password } = credentialsSchema.parse(req.body);
  const user = await User.findOne({ username }).select("+password");
  if (!user) return res.status(401).json({ message: "Invalid email or password" });
  const passwordMatches = user.password.startsWith("$2") ? await bcrypt.compare(password, user.password) : password === user.password;
  if (!passwordMatches) return res.status(401).json({ message: "Invalid email or password" });
  if (!user.password.startsWith("$2")) { user.password = await bcrypt.hash(password, 12); await user.save(); }
  return res.json({ message: "Logged in successfully", token: issueToken(username) });
} catch (error) { next(error); } });
router.get("/me", ...userOnly, (req, res) => res.json({ username: req.user.username, role: req.user.role }));
router.get("/courses", ...userOnly, async (req, res, next) => { try { res.json({ courses: await Course.find({ published: true }).select("-video").sort({ createdAt: -1 }) }); } catch (error) { next(error); } });
router.get("/courses/:courseId", ...userOnly, async (req, res, next) => { try {
  const course = await Course.findOne({ _id: req.params.courseId, published: true }).select("-video");
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json({ course });
} catch (error) { next(error); } });
router.post("/courses/:courseId", ...userOnly, async (req, res, next) => { try {
  const course = await Course.findOne({ _id: req.params.courseId, published: true });
  if (!course) return res.status(404).json({ message: "Course not found" });
  const user = await User.findOne({ username: req.user.username });
  if (!user) return res.status(404).json({ message: "User not found" });
  if (user.purchasedCourses.some((id) => id.equals(course._id))) return res.status(409).json({ message: "You already own this course" });
  user.purchasedCourses.push(course._id); await user.save();
  return res.status(201).json({ message: "Course purchased successfully", purchasedCourse: course });
} catch (error) { next(error); } });
router.get("/purchasedCourses", ...userOnly, async (req, res, next) => { try {
  const user = await User.findOne({ username: req.user.username }).populate("purchasedCourses");
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({ purchasedCourses: user.purchasedCourses || [] });
} catch (error) { next(error); } });
router.get("/courses/:courseId/content", ...userOnly, async (req, res, next) => { try {
  const user = await User.findOne({ username: req.user.username });
  if (!user?.purchasedCourses.some((id) => id.equals(req.params.courseId))) return res.status(403).json({ message: "Purchase this course to view its content" });
  const course = await Course.findById(req.params.courseId).select("title video");
  if (!course) return res.status(404).json({ message: "Course not found" });
  return res.json({ course });
} catch (error) { next(error); } });
module.exports = router;
