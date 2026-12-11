"use client";

import { useState } from "react";

export default function TestApiKey() {
  const [status, setStatus] = useState<string>("Ready to test");
  const [error, setError] = useState<string | null>(null);

  const testKey = async () => {
    setStatus("Testing...");
    setError(null);
    try {
      const response = await fetch("/api/test-key", {
        method: "POST",
      });
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Failed to verify Gemini API key.");
      }

      setStatus("Success! The API key is valid.");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "Failed to verify Gemini API key.";
      setError(message);
      setStatus("Failed.");
    }
  };

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">API Key Tester</h1>
      <button 
        onClick={testKey}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Test API Key
      </button>
      <div className="mt-4">
        <p>Status: {status}</p>
        {error && <p className="text-red-500 mt-2">Error: {error}</p>}
      </div>
    </div>
  );
}
