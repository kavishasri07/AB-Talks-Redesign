/* ABTalks — mocked data. No backend, no auth. Edit this file to
   simulate different students / states. */

const ABTALKS_DATA = {
  student: {
    name: "Ananya Rathi",
    handle: "@ananya.builds",
    track: "Full-Stack Web",
    initials: "AR",
    joined: "Day 1 · 22 Jun 2026"
  },

  challenge: {
    totalDays: 60,
    today: 12,
    streak: {
      current: 6,          // days 7–11 done + freeze covers the gap logic below
      longest: 6,
      freezesTotal: 2,
      freezesUsed: 1
    }
  },

  // status: 'done' | 'frozen' | 'missed' | 'today' | 'upcoming'
  days: buildDays(),

  standing: {
    percentile: 82,          // "ahead of 82% of your batch"
    cohortSize: 1240,
    rank: 223,
    badges: [
      { id: "week1", label: "Week 1 finisher", earned: true },
      { id: "comeback", label: "Comeback: used a freeze", earned: true },
      { id: "10day", label: "10-day streak", earned: false, progress: "6/10" },
      { id: "halfway", label: "Halfway there", earned: false, progress: "12/30" }
    ]
  },

  // full brief for /day/12 (and any other day the strip links to)
  dayContent: {
    12: {
      title: "Build a protected route wrapper",
      track: "Full-Stack Web",
      estMinutes: 45,
      brief:
        "Most student projects leak private pages to logged-out users. Today you'll fix that properly instead of hiding a button and calling it done.",
      tasks: [
        "Create a <ProtectedRoute> (or middleware, if you're on Next.js) that checks auth state before rendering a page",
        "Redirect unauthenticated users to /login and remember where they were headed",
        "Add one loading state so the page doesn't flash private content for a frame",
        "Write a 3-line note in your README on the approach you chose and why"
      ],
      resources: [
        { label: "React Router — protected routes pattern", url: "#" },
        { label: "Reference repo from a past cohort", url: "#" }
      ]
    },
    7: {
      title: "Debounce a search input",
      track: "Full-Stack Web",
      estMinutes: 30,
      brief: "Auto-recovered with a streak freeze — this day's task is still here if you want to go back and do it.",
      tasks: ["Add a 300ms debounce to a search field", "Show a loading indicator while waiting"],
      resources: []
    }
  }
};

function buildDays(){
  const days = [];
  for (let i = 1; i <= 60; i++){
    let status = "upcoming";
    if (i < 12){
      status = i === 7 ? "frozen" : "done";
    } else if (i === 12){
      status = "today";
    }
    days.push({ day: i, status });
  }
  return days;
}

// Small helper used by both dashboard.html and day/12/index.html
function abtalksSubmission(day){
  try {
    const raw = localStorage.getItem("abtalks_submission_" + day);
    return raw ? JSON.parse(raw) : null;
  } catch(e){ return null; }
}
function abtalksSaveSubmission(day, data){
  try {
    localStorage.setItem("abtalks_submission_" + day, JSON.stringify(data));
  } catch(e){}
}
