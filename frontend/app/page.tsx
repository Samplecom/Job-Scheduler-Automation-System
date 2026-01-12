"use client";

import { useEffect, useState } from "react";
import CreateJobForm from "../components/CreateJobForm";
import JobsTable from "../components/JobsTable";
import { fetchJobs } from "../lib/api";

export default function HomePage() {
  const [jobs, setJobs] = useState([]);

  const loadJobs = async () => {
    const data = await fetchJobs();
    setJobs(data);
  };

  useEffect(() => {
    loadJobs();
  }, []);

  return (
    <main className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">
        Job Scheduler & Automation Dashboard
      </h1>

      <CreateJobForm onCreated={loadJobs} />
      <JobsTable jobs={jobs} onRun={loadJobs} />
    </main>
  );
}
