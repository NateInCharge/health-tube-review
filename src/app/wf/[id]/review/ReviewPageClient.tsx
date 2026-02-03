"use client";

import { useState } from "react";

interface ReviewPageClientProps {
  id: string;
  stage: string;
  content: string;
}

export default function ReviewPageClient({ id, stage, content }: ReviewPageClientProps) {
  const [copied, setCopied] = useState(false);
  
  const stageLabel = stage.charAt(0).toUpperCase() + stage.slice(1);
  
  const copyToClipboard = () => {
    navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">{stageLabel} Review</h2>
        <div className="text-sm text-gray-400">Workflow: {id}</div>
      </div>
      
      <div className="bg-gray-800 rounded-lg p-6 mb-6">
        <div className="flex justify-end mb-4">
          <button
            onClick={copyToClipboard}
            className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded text-sm"
          >
            {copied ? "✓ Copied!" : "Copy Text"}
          </button>
        </div>
        <div className="prose prose-invert max-w-none">
          <pre className="whitespace-pre-wrap font-mono text-sm">{content}</pre>
        </div>
      </div>
      
      <div className="flex gap-4 justify-center">
        <a
          href={`/wf/${id}/review/${stage}`}
          target="_blank"
          className="bg-blue-600 hover:bg-blue-500 px-6 py-3 rounded-lg font-medium"
        >
          View Full Page
        </a>
      </div>
    </div>
  );
}
