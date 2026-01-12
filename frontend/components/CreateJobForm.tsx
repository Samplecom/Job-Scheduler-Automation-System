"use client";

import { useState } from "react";
import { createJob } from "../lib/api";

export default function CreateJobForm({ onCreated }: { onCreated: () => void }) {
  const [taskName, setTaskName] = useState("");
  const [payload, setPayload] = useState("{}");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    let parsedPayload = {};
    try {
      parsedPayload = payload.trim() ? JSON.parse(payload) : {};
    } catch {
      alert('Invalid JSON\nExample:\n{"message":"Hello World"}');
      return;
    }

    try {
      await createJob({
        taskName,
        payload: parsedPayload,
        priority,
      });

      setTaskName("");
      setPayload("{}");
      setPriority("Low");
      onCreated();
    } catch {
      alert("Failed to create job");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="border p-4 rounded mb-6">
      <h2 className="text-lg font-semibold mb-2">Create Job</h2>

      <input
        className="border w-full p-2 mb-2"
        placeholder="Task Name"
        value={taskName}
        onChange={(e) => setTaskName(e.target.value)}
        required
      />

      <textarea
        className="border w-full p-2 mb-2"
        rows={4}
        value={payload}
        onChange={(e) => setPayload(e.target.value)}
      />

      <select
        className="border w-full p-2 mb-3"
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>

      <button className="bg-black text-white px-4 py-2 rounded">
        Create Job
      </button>
    </form>
  );
}
