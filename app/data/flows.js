// app/data/flows.js
export const guidedFlows = {
  anxiety: {
    title: "Managing Anxiety",
    steps: [
      {
        id: 1,
        message: "Let's take a deep breath together. Inhale... Exhale... How are you feeling now?",
        options: ["Better", "Still anxious", "Worse"]
      },
      {
        id: 2,
        message: "Thank you for sharing. Would you like to try a calming activity?",
        options: ["Yes", "No"]
      },
      {
        id: 3,
        message: "Great! Here's a simple grounding technique: Focus on 5 things you can see. Can you name one?",
        input: true
      },
      {
        id: 4,
        message: "You're doing great. Keep going at your pace. Would you like to end this session or continue?",
        options: ["End", "Continue"]
      }
    ]
  }
};
