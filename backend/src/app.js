const express = require('express');
const cors = require('cors');

const jobsRoutes = require('./routes/jobs.routes');
const runnerRoutes = require('./routes/runner.routes'); // ✅ REQUIRED

const app = express();

app.use(cors());
app.use(express.json());

// mount routes
app.use('/', jobsRoutes);
app.use('/', runnerRoutes); // ✅ WITHOUT THIS → Cannot POST

module.exports = app;
