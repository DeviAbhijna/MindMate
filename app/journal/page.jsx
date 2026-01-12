"use client";

import { SignedIn, SignedOut, SignInButton } from "@clerk/nextjs";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

function JournalContent() {
  const [entry, setEntry] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Save new entry ONLY
  const saveEntry = async () => {
    if (!entry.trim()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/journal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: entry }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setEntry(""); // clear textarea
        alert("Journal saved successfully ✅");
      } else {
        alert("Error saving entry");
      }
    } catch (err) {
      console.error("Save error:", err);
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-blue-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-4 text-blue-800">
          📝 Write Journal
        </h1>

        <Card>
          <CardContent className="p-6">
            <textarea
              rows={6}
              value={entry}
              onChange={(e) => setEntry(e.target.value)}
              placeholder="Write about your day..."
              className="w-full border border-blue-300 p-4 rounded-md focus:outline-none resize-none"
            />

            <div className="flex justify-end mt-4">
              <Button onClick={saveEntry} disabled={loading}>
                {loading ? "Saving..." : "Save Entry"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}

export default function JournalPage() {
  return (
    <>
      <SignedIn>
        <JournalContent />
      </SignedIn>

      <SignedOut>
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <p className="text-lg mb-4">
              Please sign in to access your journal ✨
            </p>
            <SignInButton mode="modal">
              <button className="px-4 py-2 bg-blue-600 text-white rounded-md">
                Sign In
              </button>
            </SignInButton>
          </div>
        </div>
      </SignedOut>
    </>
  );
}
