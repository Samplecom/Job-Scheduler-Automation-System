const db = require('../db/db');
const axios = require('axios');

exports.runJob = async (req, res) => {
  const jobId = req.params.id;

  try {
    // set running
    await db.execute(
      'UPDATE jobs SET status = ? WHERE id = ?',
      ['running', jobId]
    );

    res.json({ message: 'Job started' });

    // simulate background job
    setTimeout(async () => {
      await db.execute(
        'UPDATE jobs SET status = ? WHERE id = ?',
        ['completed', jobId]
      );

      const [rows] = await db.execute(
        'SELECT * FROM jobs WHERE id = ?',
        [jobId]
      );

      const job = rows[0];

      await axios.post(process.env.WEBHOOK_URL, {
        jobId: job.id,
        taskName: job.task_name,
        priority: job.priority,
        payload: job.payload,
        completedAt: new Date()
      });

      console.log('Webhook sent for job', jobId);
    }, 3000);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to run job' });
  }
};
