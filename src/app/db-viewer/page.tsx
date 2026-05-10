"use client";

import { useEffect, useState } from "react";
import { Database, RefreshCw } from "lucide-react";
import { toast } from "sonner";

export default function DBViewerPage() {
  const [data, setData] = useState<Record<string, unknown[]> | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTable, setActiveTable] = useState("users");

  const fetchData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/data");
      const json = await res.json();
      setData(json);
    } catch {
      toast.error("Failed to fetch database data");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let ignore = false;
    async function init() {
      const res = await fetch("/api/admin/data");
      const json = await res.json();
      if (!ignore) {
        setData(json);
        setLoading(false);
      }
    }
    init();
    return () => { ignore = true; };
  }, []);

  if (!data && loading) return <div className="text-center py-20 text-zinc-500">Connecting to PostgreSQL...</div>;

  const currentTableData = (data?.[activeTable] as Record<string, unknown>[]) || [];
  const columns = currentTableData.length > 0 ? Object.keys(currentTableData[0] as object) : [];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-amber-500/10 rounded-2xl">
            <Database className="w-8 h-8 text-amber-500" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-white tracking-tight">Supabase DB Viewer</h1>
            <p className="text-zinc-500 text-sm">Real-time data from PostgreSQL tables</p>
          </div>
        </div>
        <button
          onClick={fetchData}
          disabled={loading}
          className="btn-secondary flex items-center gap-2"
        >
          <RefreshCw className={loading ? "animate-spin w-4 h-4" : "w-4 h-4"} />
          Refresh
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {Object.keys(data || {}).map((table) => (
          <button
            key={table}
            onClick={() => setActiveTable(table)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTable === table
                ? "bg-amber-500 text-black shadow-lg shadow-amber-500/20"
                : "bg-zinc-900 text-zinc-400 hover:text-white border border-white/5"
            }`}
          >
            {table}
          </button>
        ))}
      </div>

      <div className="glass rounded-[32px] overflow-hidden border border-white/5 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 border-b border-white/10">
              <tr>
                {columns.map((col) => (
                  <th key={col} className="px-6 py-4 font-bold text-zinc-300 uppercase tracking-wider text-xs">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {currentTableData.map((row: Record<string, unknown>, i: number) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  {columns.map((col) => (
                    <td key={col} className="px-6 py-4 text-zinc-400 whitespace-nowrap">
                      {typeof row[col] === "object" ? JSON.stringify(row[col]) : String(row[col])}
                    </td>
                  ))}
                </tr>
              ))}
              {currentTableData.length === 0 && (
                <tr>
                  <td colSpan={10} className="px-6 py-12 text-center text-zinc-600 italic">
                    No records found in {activeTable}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
