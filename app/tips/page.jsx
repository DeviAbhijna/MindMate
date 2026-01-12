"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const TIPS = [
  "Start your day with deep breathing for 3 minutes.",
  "Write down 3 things you’re grateful for today.",
  "Go for a short walk and notice the world around you.",
  "Drink a glass of water and smile at yourself in the mirror.",
  "Take a 5-minute break from screens and stretch.",
  "Text or call a friend just to say hello.",
  "Say something kind to yourself right now.",
  "Listen to your favorite music for 5 minutes.",
  "Avoid multitasking – focus on one task at a time.",
  "Declutter one small area of your space.",
];

function getTodayKey() {
  const today = new Date().toISOString().split("T")[0];
  return `mindmate_daily_tip_${today}`;
}

export default function DailyTipPage() {
  const [tip, setTip] = useState("");

  useEffect(() => {
    const todayKey = getTodayKey();
    const savedTip = localStorage.getItem(todayKey);
    if (savedTip) {
      setTip(savedTip);
    } else {
      const randomTip = TIPS[Math.floor(Math.random() * TIPS.length)];
      localStorage.setItem(todayKey, randomTip);
      setTip(randomTip);
    }
  }, []);

  const refreshTip = () => {
    const confirmChange = confirm("Are you sure you want a new tip for today?");
    if (!confirmChange) return;

    const newTip = TIPS[Math.floor(Math.random() * TIPS.length)];
    const todayKey = getTodayKey();
    localStorage.setItem(todayKey, newTip);
    setTip(newTip);
  };

  return (
    <main className="min-h-screen bg-blue-50 px-6 py-12 flex items-center justify-center">
      <Card className="max-w-xl w-full shadow-lg">
        <CardContent className="p-8 text-center">
          <h1 className="text-3xl font-bold text-blue-800 mb-6">💡 Daily Tip</h1>
          <p className="text-lg text-gray-700 mb-4">{tip}</p>
          <Button variant="outline" onClick={refreshTip}>
            Refresh Tip
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
