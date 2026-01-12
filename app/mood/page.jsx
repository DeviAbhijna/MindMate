"use client";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import { useAuth } from "@clerk/nextjs";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const moodsList = [
  { emoji: "😃", value: "happy" },
  { emoji: "🙂", value: "calm" },
  { emoji: "😐", value: "neutral" },
  { emoji: "😟", value: "anxious" },
  { emoji: "😢", value: "sad" },
];

export default function MoodTrackerPage() {
  const [mood, setMood] = useState("happy");
  const [note, setNote] = useState("");
  const [entries, setEntries] = useState([]);
  const { getToken } = useAuth();

  // Helper → call API with JWT
  const fetchWithAuth = async (url, options = {}) => {
    const token = await getToken();
    return fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  };

  const fetchMoods = async () => {
    const res = await fetchWithAuth("/api/mood");
    const data = await res.json();
    setEntries(data.entries || []);
  };

  const addMood = async () => {
    await fetchWithAuth("/api/mood", {
      method: "POST",
      body: JSON.stringify({ mood, note }),
    });
    setNote("");
    fetchMoods();
  };

  const deleteMood = async (id) => {
    await fetchWithAuth("/api/mood", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchMoods();
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  const chartData = {
    labels: moodsList.map((m) => m.value),
    datasets: [
      {
        label: "Mood Counts",
        data: moodsList.map(
          (m) => entries.filter((e) => e.mood === m.value).length
        ),
        backgroundColor: ["#4ade80", "#60a5fa", "#fbbf24", "#f87171", "#a78bfa"],
      },
    ],
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">😊 Mood Tracker</h1>

      <div className="p-4 bg-blue-50 rounded-xl shadow">
        <p className="mb-2 font-medium">How are you feeling today?</p>
        <div className="flex gap-3 mb-3">
          {moodsList.map((m) => (
            <button
              key={m.value}
              className={`text-3xl ${
                mood === m.value ? "ring-2 ring-blue-500 rounded-full" : ""
              }`}
              onClick={() => setMood(m.value)}
            >
              {m.emoji}
            </button>
          ))}
        </div>
        <textarea
          className="w-full p-2 border rounded-md"
          placeholder="Add a note about your day..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <button
          onClick={addMood}
          className="mt-2 bg-black text-white px-4 py-2 rounded-lg"
        >
          Save Today's Mood
        </button>
      </div>

      <h2 className="text-xl mt-6 mb-2 font-semibold">Mood History</h2>
      {entries.length === 0 ? (
        <p className="text-gray-500">No mood entries yet.</p>
      ) : (
        <ul className="space-y-2">
          {entries.map((entry) => (
            <li
              key={entry.id}
              className="p-3 bg-white border rounded-lg flex justify-between"
            >
              <span>
                {moodsList.find((m) => m.value === entry.mood)?.emoji} -{" "}
                {entry.note || "No note"} <br />
                <span className="text-xs text-gray-500">
                  {new Date(entry.created_at).toLocaleString()}
                </span>
              </span>
              <button
                onClick={() => deleteMood(entry.id)}
                className="text-red-500"
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}

      <h2 className="text-xl mt-6 mb-2 font-semibold">Mood Stats</h2>
      <Bar data={chartData} />
    </div>
  );
}
