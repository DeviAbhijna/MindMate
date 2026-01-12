"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";

export default function JournalEntriesPage() {
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEntries = async () => {
      try {
        const res = await fetch("/api/journal");
        const data = await res.json();

        // ✅ VERY IMPORTANT SAFETY
        setEntries(data.entries || []);
      } catch (error) {
        console.error("Failed to fetch journal entries:", error);
        setEntries([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEntries();
  }, []);

  if (loading) {
    return <p className="p-6">Loading journal entries...</p>;
  }

  return (
    <main className="min-h-screen bg-blue-50 px-6 py-10">
      <h1 className="text-3xl font-bold mb-6">📚 Journal Entries</h1>

      {entries.length === 0 ? (
        <p className="text-muted-foreground">No journal entries found.</p>
      ) : (
        <div className="grid gap-4">
          {entries.map((entry) => (
            <Card key={entry.id}>
              <CardContent className="p-4">
                <p className="mb-2">{entry.content}</p>
                <p className="text-sm text-gray-500">
                  {new Date(entry.created_at).toLocaleString()}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
}
