"use client";

import { useEffect, useState, useRef } from "react";
import { useUser } from "@clerk/nextjs";
import { Chart } from "chart.js/auto";

export default function MoodTrackerPage() {
  const { user } = useUser();
  const userId = user?.id;

  const chartRef = useRef(null);
  const chartInstanceRef = useRef(null);

  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState("");
  const [range, setRange] = useState(30);
  const [recentEntries, setRecentEntries] = useState([]);

  const moodEmojis = [
    { mood: 2, emoji: "😄", title: "Great" },
    { mood: 1, emoji: "🙂", title: "Good" },
    { mood: 0, emoji: "😐", title: "Neutral" },
    { mood: -1, emoji: "🙁", title: "Sad" },
    { mood: -2, emoji: "😢", title: "Very Sad" },
  ];

  const STORAGE_KEY = userId ? `mindmate_mood_entries_${userId}` : null;

  const getEntries = () => {
    if (!STORAGE_KEY) return [];
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  };

  const saveEntries = (entries) => {
    if (!STORAGE_KEY) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
    setRecentEntries([...entries].sort((a, b) => new Date(b.date) - new Date(a.date)));
  };

  const formatDate = (dateStr) =>
    new Date(dateStr).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });

  const saveEntry = () => {
    if (selectedMood === null) {
      alert("Please select your mood for today.");
      return;
    }

    const today = new Date().toISOString().split("T")[0];
    const entries = getEntries();
    const existingIdx = entries.findIndex((e) => e.date === today);

    const newEntry = { date: today, mood: selectedMood, note };

    if (existingIdx >= 0) {
      if (!confirm("You already logged a mood today. Replace it?")) return;
      entries[existingIdx] = newEntry;
    } else {
      entries.push(newEntry);
    }

    saveEntries(entries);
    setNote("");
    setSelectedMood(null);
    drawChart(entries);
  };

  const deleteEntry = (date) => {
    if (!confirm("Are you sure you want to delete this entry?")) return;
    const updated = getEntries().filter((e) => e.date !== date);
    saveEntries(updated);
    drawChart(updated);
  };

  const drawChart = (entries = getEntries()) => {
    if (!chartRef.current) return;

    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - (range - 1));

    const labels = [];
    const data = [];

    for (let i = 0; i < range; i++) {
      const d = new Date(cutoff);
      d.setDate(cutoff.getDate() + i);
      const dateStr = d.toISOString().split("T")[0];
      labels.push(formatDate(dateStr));

      const found = entries.find((e) => e.date === dateStr);
      data.push(found ? found.mood : null);
    }

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    chartInstanceRef.current = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Mood (higher = happier)",
            data,
            spanGaps: true,
            tension: 0.25,
            pointRadius: 4,
            borderWidth: 2,
          },
        ],
      },
      options: {
        plugins: {
          legend: { display: false },
        },
        scales: {
          y: {
            min: -2,
            max: 2,
            ticks: {
              callback: (val) =>
                moodEmojis.find((m) => m.mood === val)?.emoji || val,
            },
          },
          x: {
            grid: { display: false },
          },
        },
      },
    });
  };

  useEffect(() => {
    if (!userId) return;
    const entries = getEntries();
    setRecentEntries([...entries].sort((a, b) => new Date(b.date) - new Date(a.date)));
    drawChart(entries);
  }, [userId, range]);

  return (
    <main className="min-h-screen bg-blue-50 px-6 py-10">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold text-blue-700 mb-4">😊 Mood Tracker</h1>

        <div className="bg-white p-6 rounded-xl shadow space-y-4 mb-6">
          <h2 className="text-xl font-semibold">How are you feeling today?</h2>

          <div className="flex gap-4">
            {moodEmojis.map((mood) => (
              <button
                key={mood.mood}
                title={mood.title}
                onClick={() => setSelectedMood(mood.mood)}
                className={`text-2xl w-12 h-12 flex items-center justify-center rounded-full border-2 transition ${
                  selectedMood === mood.mood
                    ? "border-blue-500 shadow"
                    : "border-transparent"
                }`}
              >
                {mood.emoji}
              </button>
            ))}
          </div>

          <textarea
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note about your day..."
            className="w-full mt-2 border border-gray-300 rounded p-3 resize-none"
          />

          <button
            onClick={saveEntry}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Save Today's Mood
          </button>
        </div>

        <div className="bg-white p-6 rounded-xl shadow mb-6">
          <div className="flex items-center gap-4 mb-4">
            <label className="font-medium">View:</label>
            <select
              value={range}
              onChange={(e) => setRange(Number(e.target.value))}
              className="border px-3 py-1 rounded"
            >
              <option value="7">Last 7 Days</option>
              <option value="30">Last 30 Days</option>
              <option value="90">Last 90 Days</option>
            </select>
          </div>

          <canvas ref={chartRef} height={300} />
        </div>

        <div className="bg-white p-6 rounded-xl shadow">
          <h2 className="text-xl font-semibold mb-4">📚 Recent Entries</h2>
          <ul className="space-y-1">
            {recentEntries.slice(0, 15).map((entry, idx) => (
              <li
                key={idx}
                className="text-sm text-gray-700 flex justify-between items-center"
              >
                <div>
                  <strong>{formatDate(entry.date)}:</strong>{" "}
                  {moodEmojis.find((m) => m.mood === entry.mood)?.emoji}
                  {entry.note && (
                    <em className="text-gray-500"> — {entry.note}</em>
                  )}
                </div>
                <button
                  onClick={() => deleteEntry(entry.date)}
                  className="text-red-500 hover:underline text-xs"
                >
                  Delete
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </main>
  );
}