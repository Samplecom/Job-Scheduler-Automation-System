const BASE_URL = "http://localhost:5000";

export async function fetchJobs() {
  const res = await fetch(`${BASE_URL}/jobs`);
  return res.json();
}

export async function createJob(data: {
  taskName: string;
  payload: any;
  priority: string;
}) {
  const res = await fetch(`${BASE_URL}/jobs`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Failed to create job");
  }

  return res.json();
}

export async function runJob(id: number) {
  const res = await fetch(`${BASE_URL}/run-job/${id}`, {
    method: "POST",
  });

  if (!res.ok) {
    throw new Error("Failed to run job");
  }

  return res.json();
}
