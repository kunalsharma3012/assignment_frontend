"use client";

import { useEffect, useState } from "react";
import type { Campaign, CampaignStatus } from "@/types/campaign";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

const STATUSES: CampaignStatus[] = ["Active", "Paused"];

export default function CampaignTable() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [statusFilter, setStatusFilter] = useState<CampaignStatus | "All">("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchCampaigns() {
      try {
        setLoading(true);
        setError(null);

        const params =
          statusFilter === "All" ? "" : `?status=${encodeURIComponent(statusFilter)}`;

        const res = await fetch(`${API_BASE_URL}/campaigns${params}`);
        if (!res.ok) {
          throw new Error("Failed to fetch campaigns");
        }
        const data: Campaign[] = await res.json();
        setCampaigns(data);
      } catch (err: any) {
        setError(err.message ?? "Something went wrong");
      } finally {
        setLoading(false);
      }
    }

    fetchCampaigns();
  }, [statusFilter]);

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-linear-to-bl from-gray-800/60 to-gray-900/60 border border-gray-700 rounded-2xl shadow-2xl p-8">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight">Campaign Analytics</h1>
            <p className="mt-1 text-sm text-gray-300">
              Overview of campaign performance — clicks, cost and impressions.
            </p>
          </div>

        
          <div className="flex items-center gap-3">
            <label className="text-sm font-medium text-gray-300">Filter:</label>
            <select
              className="bg-gray-800 text-gray-100 border border-gray-700 rounded-lg px-3 py-2 text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as CampaignStatus | "All")}
            >
              <option value="All">All</option>
              {STATUSES.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
        </div>

        
        <div className="rounded-lg overflow-hidden border border-gray-800 bg-linear-to-tr from-gray-900/40 to-gray-800/30">
         
          <div className="p-6">
            {loading && <p className="text-sm text-gray-400">Loading campaigns...</p>}
            {error && <p className="text-sm text-red-400">{error}</p>}
          </div>

         
          {!loading && !error && (
            <div className="overflow-x-auto">
              <table className="min-w-full text-sm">
                <thead>
                  <tr className="bg-gray-900/60">
                    <th className="px-6 py-3 text-left text-gray-300 font-medium tracking-wide">Campaign</th>
                    <th className="px-6 py-3 text-left text-gray-300 font-medium tracking-wide">Status</th>
                    <th className="px-6 py-3 text-right text-gray-300 font-medium tracking-wide">Clicks</th>
                    <th className="px-6 py-3 text-right text-gray-300 font-medium tracking-wide">Cost</th>
                    <th className="px-6 py-3 text-right text-gray-300 font-medium tracking-wide">Impressions</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns.map((c) => (
                    <tr
                      key={c.id}
                      className="border-t border-gray-800 hover:bg-gray-800/50 transition-colors"
                    >
                      <td className="px-6 py-4 align-middle">
                        <div className="font-medium text-gray-100">{c.name}</div>
                        <div className="text-xs text-gray-400 mt-0.5">ID: {c.id}</div>
                      </td>
                      <td className="px-6 py-4 align-middle">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                            c.status === "Active"
                              ? "bg-green-900/60 text-green-300"
                              : "bg-yellow-900/40 text-yellow-300"
                          }`}
                        >
                          {c.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right align-middle text-gray-200">{c.clicks}</td>
                      <td className="px-6 py-4 text-right align-middle text-gray-200">
                        ₹{c.cost.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-right align-middle text-gray-200">{c.impressions}</td>
                    </tr>
                  ))}

                  {campaigns.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-6 py-10 text-center text-gray-400">
                        No campaigns found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="mt-6 text-xs text-gray-500 text-right">
          Data updates in real-time. Showing {statusFilter === "All" ? "all" : statusFilter} campaigns.
        </div>
      </div>
    </div>
  );
}
