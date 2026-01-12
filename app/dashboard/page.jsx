"use client";

import { useUser } from "@clerk/nextjs";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Bot, NotebookText, Smile, Lightbulb, Brain } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const { user } = useUser();

  const [journal, setJournal] = useState(null);
  const [tip, setTip] = useState(null);
  const [fitness, setFitness] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const resJournal = await fetch("/api/journal");
        const dataJournal = resJournal.ok ? await resJournal.json() : {};
        setJournal(dataJournal.entries?.[0] || null);

        const resTip = await fetch("/api/tips");
        const dataTip = resTip.ok ? await resTip.json() : {};
        setTip(dataTip.tip || null);

        const resFitness = await fetch("/api/fitness");
        const dataFitness = resFitness.ok ? await resFitness.json() : {};
        setFitness(dataFitness.fitness?.[0] || null);
      } catch (err) {
        console.error("Dashboard fetch error:", err);
      }
    };

    loadData();
  }, []);

  const tools = [
    { label: "Chatbot", href: "/chatbot", icon: <Bot className="h-6 w-6 text-blue-600" /> },
    { label: "Write Journal", href: "/journal", icon: <NotebookText className="h-6 w-6 text-pink-500" /> },
    { label: "Mood Tracker", href: "/mood-tracker", icon: <Smile className="h-6 w-6 text-yellow-500" /> },
    { label: "Daily Tip", href: "/tips", icon: <Lightbulb className="h-6 w-6 text-green-600" /> },
    { label: "Mental Fitness", href: "/mental-fitness", icon: <Brain className="h-6 w-6 text-purple-600" /> },
  ];

  return (
    <main className="min-h-screen px-6 py-12 bg-blue-50">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold">
          Welcome, {user?.firstName || "User"} 👋
        </h1>
        <p className="text-muted-foreground mt-2">
          Here's your snapshot for today.
        </p>
      </div>

      {/* Quick Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto mb-16">
        {tools.map((tool, index) => (
          <Link key={index} href={tool.href}>
            <Card className="hover:shadow-lg transition cursor-pointer h-full">
              <CardContent className="p-6 flex flex-col items-center space-y-3">
                {tool.icon}
                <h3 className="text-lg font-semibold">{tool.label}</h3>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">

        {/* Journal Summary (UNCHANGED) */}
        <Card>
          <CardContent className="p-6">
            <h4 className="text-xl font-semibold mb-2">📝 Journal</h4>

            {journal ? (
              <>
                <p className="text-muted-foreground mb-2">
                  {journal.content.length > 100
                    ? journal.content.slice(0, 100) + "..."
                    : journal.content}
                </p>
                <p className="text-sm text-gray-500">
                  {new Date(journal.created_at).toLocaleString()}
                </p>
              </>
            ) : (
              <p className="text-muted-foreground">
                No journal written today.
              </p>
            )}

            <div className="flex gap-4 mt-4">
              <Link href="/journal_entries">
                <Button variant="link" className="px-0 text-indigo-600">
                  View Entries →
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* ❌ Mood Summary REMOVED COMPLETELY */}
      </div>
    </main>
  );
}
