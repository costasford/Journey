// Demo data for the GitHub Pages deployment
// This provides mock data when the backend is not available

export const demoUser = {
  _id: "demo123",
  name: "Demo User",
  email: "demo@journey.app"
};

// Same fields as models/behavior.js and models/graph.js, so the pages can read
// sample data and real data the same way. One behavior per measurement type.
export const demoBehaviors = [
  {
    _id: "behavior1",
    behaviorName: "Hand Raising",
    recording: "Frequency",
    startDate: "2024-01-15",
    goalDate: "2024-03-15",
    user: "demo123"
  },
  {
    _id: "behavior2",
    behaviorName: "Homework Time",
    recording: "Duration",
    startDate: "2024-01-16",
    goalDate: "2024-03-16",
    user: "demo123"
  },
  {
    _id: "behavior3",
    behaviorName: "Playing With Classmates",
    recording: "Interval Recording",
    startDate: "2024-01-17",
    goalDate: "2024-03-17",
    user: "demo123"
  },
  {
    _id: "behavior4",
    behaviorName: "Washing Hands When Asked",
    recording: "Latency Recording",
    startDate: "2024-01-18",
    goalDate: "2024-03-18",
    user: "demo123"
  }
];

// time is in seconds
export const demoRecordings = [
  { _id: "recording1", behavior: "behavior1", occurrences: 5, time: 900, user: "demo123" },
  { _id: "recording2", behavior: "behavior1", occurrences: 8, time: 1200, user: "demo123" },
  { _id: "recording3", behavior: "behavior2", occurrences: 1, time: 2700, user: "demo123" },
  { _id: "recording4", behavior: "behavior2", occurrences: 1, time: 1800, user: "demo123" },
  { _id: "recording5", behavior: "behavior3", occurrences: 2, time: 600, user: "demo123" },
  { _id: "recording6", behavior: "behavior4", occurrences: 1, time: 8, user: "demo123" }
];

export const demoGraphData = {
  "behavior1": [
    { date: "2024-01-15", frequency: 3 },
    { date: "2024-01-16", frequency: 4 },
    { date: "2024-01-17", frequency: 6 },
    { date: "2024-01-18", frequency: 5 },
    { date: "2024-01-19", frequency: 7 },
    { date: "2024-01-20", frequency: 5 },
    { date: "2024-01-21", frequency: 8 }
  ],
  "behavior2": [
    { date: "2024-01-15", frequency: 2 },
    { date: "2024-01-16", frequency: 2 }, 
    { date: "2024-01-17", frequency: 3 },
    { date: "2024-01-18", frequency: 1 },
    { date: "2024-01-19", frequency: 4 },
    { date: "2024-01-20", frequency: 3 },
    { date: "2024-01-21", frequency: 4 }
  ],
  "behavior3": [
    { date: "2024-01-15", frequency: 1 },
    { date: "2024-01-16", frequency: 0 },
    { date: "2024-01-17", frequency: 2 },
    { date: "2024-01-18", frequency: 1 },
    { date: "2024-01-19", frequency: 3 },
    { date: "2024-01-20", frequency: 2 },
    { date: "2024-01-21", frequency: 2 }
  ]
};

// Addresses that serve only the built front end, with no API behind it.
// If the custom domain in public/CNAME changes, change it here too.
const DEMO_HOSTS = ['journey.costasford.com'];

// Check if we're in demo mode (no backend available). Any other address, and
// local development, talks to the real API.
export const isDemoMode = () => {
  const host = window.location.hostname;
  return process.env.NODE_ENV === 'production'
    && (DEMO_HOSTS.includes(host) || host.endsWith('.github.io'));
};

// What the visitor adds lives in memory only, so a reload brings back the samples
let behaviors = [...demoBehaviors];
let recordings = [...demoRecordings];

// Demo API functions that return promises with the same shapes as the real API
export const demoApi = {
  // User authentication
  login: (credentials) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ 
          user: demoUser,
          token: 'demo-token-' + Date.now()
        });
      }, 800); // Simulate network delay
    });
  },

  signup: (userData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          user: demoUser,
          token: 'demo-token-' + Date.now()
        });
      }, 1000);
    });
  },

  // Behaviors API
  getAllBehaviors: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ behaviors });
      }, 500);
    });
  },

  createBehavior: (behaviorData) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newBehavior = {
          _id: 'behavior' + Date.now(),
          ...Object.fromEntries(behaviorData), // the form sends FormData
          user: demoUser._id
        };
        behaviors = [...behaviors, newBehavior];
        resolve({ behaviors: newBehavior });
      }, 600);
    });
  },

  // Recordings API  
  getAllRecordings: () => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ records: recordings });
      }, 400);
    });
  },

  createRecording: (recordingData, behaviorId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        const newRecording = {
          _id: 'recording' + Date.now(),
          ...Object.fromEntries(recordingData),
          behavior: behaviorId,
          user: demoUser._id
        };
        recordings = [...recordings, newRecording];
        resolve({ record: newRecording });
      }, 700);
    });
  },

  // Graph data
  getGraphData: (behaviorId) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(demoGraphData[behaviorId] || []);
      }, 300);
    });
  }
};