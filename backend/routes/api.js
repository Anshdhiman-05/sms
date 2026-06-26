const express = require("express");
const router = express.Router();

const Course = require("../models/Course");
const Branch = require("../models/Branch");
const Student = require("../models/Student");

// COURSE
router.post("/course", async (req, res) => {
  const data = await Course.create(req.body);
  res.json(data);
});

router.get("/course", async (req, res) => {
  res.json(await Course.find());
});

// BRANCH
router.post("/branch", async (req, res) => {
  const data = await Branch.create(req.body);
  res.json(data);
});

router.get("/branch/:courseId", async (req, res) => {
  res.json(await Branch.find({ courseId: req.params.courseId }));
});

// STUDENT
router.post("/student", async (req, res) => {
  const data = await Student.create(req.body);
  res.json(data);
});

router.get("/student/:branchId", async (req, res) => {
  res.json(await Student.find({ branchId: req.params.branchId }));
});

// DELETE COURSE
router.delete("/course/:id", async (req, res) => {
  try {
    await Course.findByIdAndDelete(req.params.id);
    res.json({ message: "Course deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE BRANCH
router.delete("/branch/:id", async (req, res) => {
  try {
    await Branch.findByIdAndDelete(req.params.id);
    res.json({ message: "Branch deleted" });
  } catch (err) {
    res.status(500).json(err);
  }
});

router.delete("/course/:id", async (req, res) => {
  await Course.deleteOne({ _id: req.params.id });
  res.json({ message: "Deleted" });
});

module.exports = router;