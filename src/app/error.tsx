"use client";

import { useEffect } from "react";
import { AlertTriangle, RotateCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0a0a0a] px-4">
      <div className="glass p-8 rounded-[32px] max-w-md w-full text-center border border-red-500/20 shadow-2xl shadow-red-500/10">
        <div className="inline-flex items-center justify-center p-4 bg-red-500/10 rounded-2xl mb-6">
          <AlertTriangle className="w-12 h-12 text-red-500" />
        </div>
        
        <h2 className="text-2xl font-bold text-white mb-2">Something went wrong</h2>
        <p className="text-zinc-400 mb-8 text-sm">
          {error.message || "An unexpected error occurred while loading the page."}
        </p>

        <button
          onClick={() => reset()}
          className="w-full flex items-center justify-center gap-2 bg-white text-black font-bold py-4 rounded-2xl hover:bg-zinc-200 transition-colors"
        >
          <RotateCcw className="w-5 h-5" />
          Try again
        </button>
      </div>
    </div>
  );
}
