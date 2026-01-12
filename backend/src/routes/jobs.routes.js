const express = require("express");
const router = express.Router();

const { createJob } = require("../controllers/jobs.controller");

router.post("/jobs", createJob);

module.exports = router;
