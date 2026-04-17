const express = require("express");
const router = express.Router();
const Job = require("../models/Job");

// Post job
router.post("/", async (req, res) => {
  const job = new Job(req.body);
  await job.save();
  res.status(201).json(job);
});

// Get jobs + search
router.get("/", async (req, res) => {
  const search = req.query.search;
  const jobs = search
    ? await Job.find({ title: { $regex: search, $options: "i" } })
    : await Job.find();

  res.json(jobs);
});

module.exports = router;
