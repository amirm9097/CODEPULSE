import { ApiServices } from "../services";
import {
  Problem, SolveRecord, Goal, ReviewItem, Integration, OverviewMetrics,
} from "../types";

const demoProblems: Problem[] = [
  { id: 1, platform: "codeforces", external_id: "1891F", title: "A Growing Tree",
    url: "", rating: 1700, tags: ["Trees", "DFS"], difficulty_band: "1700-1900" },
  { id: 2, platform: "atcoder", external_id: "ABC331F", title: "Palindrome Query",
    url: "", rating: 1600, tags: ["Hashing", "Strings"], difficulty_band: "1400-1600" },
];
const demoRecords: SolveRecord[] = demoProblems.map((p, i) => ({
  id: i + 1, problem: p, status: i === 0 ? "solved" : "revising", bookmarked: false,
  attempts: 2, time_spent_minutes: 46, notes: "Demo record.", solution_url: "",
  date_added: "2026-12-08", date_solved: i === 0 ? "2026-12-08" : null,
}));
const demoGoals: Goal[] = [
  { id: 1, title: "Solve 30 problems in December", category: "practice",
    target: 30, current: 18, deadline: "2026-12-31", completed: false, progress: 60 },
];
const demoReviews: ReviewItem[] = [
  { id: 1, problem: demoProblems[1], priority: "high", stage: 0,
    last_reviewed: "2026-12-07", next_review: "2026-12-10" },
];
const demoIntegrations: Integration[] = [
  { id: 1, platform: "codeforces", username: "armankian", state: "disconnected",
    method: "api", last_sync: null, last_error: "" },
];
const overview: OverviewMetrics = {
  problems_solved: 428, total_tracked: 612, success_rate: 69.9,
  current_rating: 1516, contests_entered: 64,
};

// Mirrors ApiServices so screens are source-identical in demo and live mode.
export const demoServices: ApiServices = {
  problems: { list: async () => demoProblems },
  records: {
    list: async () => demoRecords,
    create: async (b) => ({ ...demoRecords[0], id: Date.now(), ...b } as SolveRecord),
    update: async (_id, b) => ({ ...demoRecords[0], ...b }),
    remove: async () => undefined,
  },
  contests: { list: async () => [], participations: async () => [] },
  goals: {
    list: async () => demoGoals,
    create: async (b) => ({ ...demoGoals[0], id: Date.now(), ...b } as Goal),
    update: async (_id, b) => ({ ...demoGoals[0], ...b }),
    remove: async () => undefined,
  },
  reviews: {
    list: async () => demoReviews,
    rate: async (id, rating) => ({
      ...demoReviews[0], id,
      interval_days: rating === "easy" ? 3 : rating === "difficult" ? 1 : 7,
    }),
  },
  integrations: {
    list: async () => demoIntegrations,
    sync: async () => { throw new Error("Demo mode: sync is disabled."); },
  },
  analytics: {
    overview: async () => overview,
    difficulty: async () => [],
    topics: async () => [],
    insights: async () => [{ type: "strength", text: "Greedy is your strongest topic (demo)." }],
  },
};
