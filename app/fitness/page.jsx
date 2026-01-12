"use client";

import { useAuth, SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function FitnessContent() {
  const { getToken } = useAuth();
  const [activity, setActivity] = useState("");
  const [duration, setDuration] = useState("");
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch fitness logs
  useEffect(() => {
    const loadLogs = async () => {
      try {
        const token = await getToken({ template: "default" });
        if (!token) return;

        const res = await fetch("/api/fitness", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!res.ok) return;
        const data = await res.json();
        if (data.fitness) setLogs(data.fitness);
      } catch (err) {
        console.error("⚠️ Error fetching fitness logs:", err);
      }
    };
    loadLogs();
  }, [getToken]);

  const saveLog = async () => {
    if (!activity.trim() || !duration.trim()) return;

    setLoading(true);
    try {
      const token = await getToken({ template: "default" });
      if (!token) return;

      const res = await fetch("/api/fitness", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ activity, duration }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        setLogs([data.data[0], ...logs]);
        setActivity("");
        setDuration("");
      }
    } catch (err) {
      console.error("⚠️ Error saving log:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-purple-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-purple-800">💪 Mental Fitness</h1>

        <Card className="mb-6">
          <CardContent className="p-6 space-y-4">
            <input
              type="text"
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              placeholder="Enter activity (e.g., meditation, workout)"
              className="w-full border border-purple-300 p-3 rounded-md focus:outline-none"
            />
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="Enter duration (e.g., 30 min)"
              className="w-full border border-purple-300 p-3 rounded-md focus:outline-none"
            />
            <div className="flex justify-end">
              <Button onClick={saveLog} disabled={loading}>
                {loading ? "Saving..." : "Save Log"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {logs.length > 0 ? (
          <div className="space-y-4">
            {logs.map((log) => (
              <Card key={log.id}>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-500 mb-2">
                    {new Date(log.created_at).toLocaleString()}
                  </p>
                  <p>
                    <strong>{log.activity}</strong> — {log.duration}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No fitness logs yet.</p>
        )}
      </div>
    </main>
  );
}

export default function FitnessPage() {
  return (
    <>
      <SignedIn>
        <FitnessContent />
      </SignedIn>
      <SignedOut>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <p className="text-lg mb-4">Please sign in to track your fitness ✨</p>
            <SignInButton mode="modal">
              <button className="px-4 py-2 bg-purple-600 text-white rounded-md">
                Sign In
              </button>
            </SignInButton>
          </div>
        </div>
      </SignedOut>
    </>
  );
}
