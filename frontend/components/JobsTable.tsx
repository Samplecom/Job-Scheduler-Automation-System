"use client";

import { runJob } from "../lib/api";

export default function JobsTable({
  jobs,
  onRun,
}: {
  jobs: any[];
  onRun: () => void;
}) {
  return (
    <table className="w-full border">
      <thead>
        <tr className="bg-gray-100">
          <th className="border p-2">ID</th>
          <th className="border p-2">Task</th>
          <th className="border p-2">Status</th>
          <th className="border p-2">Priority</th>
          <th className="border p-2">Action</th>
        </tr>
      </thead>
      <tbody>
        {jobs.map((job) => (
          <tr key={job.id}>
            <td className="border p-2">{job.id}</td>
            <td className="border p-2">{job.taskName}</td>
            <td className="border p-2">{job.status}</td>
            <td className="border p-2">{job.priority}</td>
            <td className="border p-2">
              {job.status === "pending" && (
                <button
                  className="bg-blue-600 text-white px-2 py-1 rounded"
                  onClick={async () => {
                    await runJob(job.id);
                    onRun();
                  }}
                >
                  Run Job
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
