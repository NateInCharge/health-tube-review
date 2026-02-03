"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function HomeClient() {
  const [workflowId, setWorkflowId] = useState("");
  const router = useRouter();
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (workflowId.trim()) {
      router.push(`/wf/${workflowId.trim()}/review/script`);
    }
  };
  
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <header className="bg-gray-800 border-b border-gray-700 p-4">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-xl font-bold text-green-400">HealthTube Review</h1>
          <p className="text-gray-400 text-sm mt-1">Review workflow artifacts from Cloudflare R2</p>
        </div>
      </header>
      
      <main className="p-6">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h2 className="text-xl font-bold mb-4">View Workflow Artifact</h2>
            <form onSubmit={handleSubmit} className="flex gap-4">
              <input
                type="text"
                value={workflowId}
                onChange={(e) => setWorkflowId(e.target.value)}
                placeholder="Enter workflow ID (e.g., wf_20260202_220129)"
                className="flex-1 bg-gray-700 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green-400"
              />
              <button
                type="submit"
                className="bg-green-600 hover:bg-green-500 px-6 py-3 rounded-lg font-medium"
              >
                View
              </button>
            </form>
          </div>
          
          <div className="bg-gray-800 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-4">Available Stages</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              {["script", "thumbnail", "vo", "edit", "render"].map((stage) => (
                <div
                  key={stage}
                  className="bg-gray-700 rounded-lg p-4 text-center hover:bg-gray-600 transition-colors"
                >
                  <span className="capitalize font-medium">{stage}</span>
                </div>
              ))}
            </div>
            <p className="text-gray-400 text-sm mt-4">
              URL format: /wf/[workflow-id]/review/[stage]
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
