"use client";

import { useState, useEffect } from "react";
import { useUser } from "@clerk/nextjs";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const activities = [
  "Take 5 deep breaths",
  "Stretch for 2 minutes",
  "Write 3 things you're grateful for",
  "Drink a glass of water",
  "Go for a short walk",
  "Spend 5 minutes meditating",
];

const quotes = [
  "You are stronger than you think.",
  "Peace begins with a smile.",
  "Small steps every day lead to big results.",
  "Self-care is how you take your power back.",
  "Mental fitness is as important as physical fitness.",
  "Keep going. Everything you need will come to you at the perfect time."
];

export default function MentalFitnessPage() {
  const { user } = useUser();
  const userId = user?.id;

  const [todayActivity, setTodayActivity] = useState("");
  const [completed, setCompleted] = useState(false);
  const [quote, setQuote] = useState("");
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    if (!userId) return;

    const STORAGE_KEY = `mental_fitness_${userId}`;
    const today = new Date().toLocaleDateString();

    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));

    if (stored && stored.date === today) {
      setTodayActivity(stored.activity);
      setCompleted(stored.done);
      setStreak(stored.streak || 0);
    } else {
      const newActivity =
        activities[Math.floor(Math.random() * activities.length)];

      const lastDate = stored?.date;
      const lastStreak = stored?.streak || 0;

      const yesterday = new Date();
      yesterday.setDate(yesterday.getDate() - 1);

      const newStreak =
        lastDate === yesterday.toLocaleDateString()
          ? lastStreak + 1
          : 1;

      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          date: today,
          activity: newActivity,
          done: false,
          streak: newStreak,
        })
      );

      setTodayActivity(newActivity);
      setCompleted(false);
      setStreak(newStreak);
    }

    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, [userId]);

  const handleComplete = () => {
    if (!userId) return;

    const STORAGE_KEY = `mental_fitness_${userId}`;
    const today = new Date().toLocaleDateString();

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        date: today,
        activity: todayActivity,
        done: true,
        streak,
      })
    );

    setCompleted(true);
  };

  return (
    <main className="min-h-screen bg-blue-50 px-6 py-10">
      <div className="max-w-xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center text-blue-800">
          💪 Mental Fitness
        </h1>

        <Card className="mb-6">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Today's Activity</h2>
            <p className="text-lg mb-4">{todayActivity}</p>
            {!completed ? (
              <Button onClick={handleComplete}>Mark as Done</Button>
            ) : (
              <p className="text-green-600 font-semibold">✅ Completed!</p>
            )}
          </CardContent>
        </Card>

        <Card className="mb-6">
          <CardContent className="p-6 text-center">
            <h2 className="text-lg font-semibold mb-2">
              🌟 Motivational Quote
            </h2>
            <p className="italic text-muted-foreground">"{quote}"</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 text-center">
            <h2 className="text-lg font-semibold mb-2">🔥 Streak</h2>
            <p className="text-2xl font-bold text-blue-700">
              {streak} day{streak !== 1 && "s"}
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}