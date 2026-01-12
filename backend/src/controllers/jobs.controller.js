const db = require("../db/db");

const createJob = async (req, res) => {
  try {
    const { taskName, payload, priority } = req.body;

    const sql =
      "INSERT INTO jobs (task_name, payload, priority, status) VALUES (?, ?, ?, ?)";

    const values = [
      taskName,
      JSON.stringify(payload || {}),
      priority,
      "PENDING"
    ];

    const [result] = await db.execute(sql, values);

    res.json({
      message: "Job created successfully",
      jobId: result.insertId
    });

  } catch (err) {
    console.error("MYSQL ERROR 👉", err);
    res.status(500).json({ error: "Failed to create job" });
  }
};

module.exports = {
  createJob
};
