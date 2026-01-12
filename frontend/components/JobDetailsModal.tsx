"use client";

export default function JobDetailsModal({
  job,
  onClose,
}: {
  job: any;
  onClose: () => void;
}) {
  if (!job) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <div className="bg-white p-4 rounded w-96">
        <h2 className="font-semibold mb-2">Job Details</h2>
        <pre className="bg-gray-100 p-2 text-sm">
          {JSON.stringify(job.payload, null, 2)}
        </pre>
        <button
          onClick={onClose}
          className="mt-3 bg-black text-white px-3 py-1 rounded"
        >
          Close
        </button>
      </div>
    </div>
  );
}
