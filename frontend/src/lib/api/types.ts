export type Platform = "codeforces" | "atcoder" | "leetcode" | "codechef" | "quera";
export type SolveStatus = "solved" | "attempted" | "unsolved" | "revising";

export interface User {
  id: number; username: string; email: string; display_name: string;
  profile?: Profile;
}
export interface Profile {
  bio: string; timezone: string; public_profile: boolean;
  current_rating: number; joined: string;
}
export interface AuthTokens { access: string; refresh: string; }

export interface Problem {
  id: number; platform: Platform; external_id: string; title: string;
  url: string; rating: number; tags: string[]; difficulty_band: string;
}
export interface SolveRecord {
  id: number; problem: Problem; status: SolveStatus; bookmarked: boolean;
  attempts: number; time_spent_minutes: number; notes: string;
  solution_url: string; date_added: string; date_solved: string | null;
}
export interface Contest {
  id: number; platform: Platform; name: string; start_time: string | null; url: string;
}
export interface Participation {
  id: number; contest: Contest; rank: number; rating_before: number;
  rating_after: number; rating_change: number;
  problems_solved: number; problems_total: number; notes: string; lessons: string;
}
export interface Goal {
  id: number; title: string; category: string; target: number;
  current: number; deadline: string | null; completed: boolean; progress: number;
}
export interface ReviewItem {
  id: number; problem: Problem; priority: "high" | "medium" | "low";
  stage: number; last_reviewed: string | null; next_review: string;
}
export interface Integration {
  id: number; platform: Platform; username: string;
  state: "disconnected" | "connected" | "syncing" | "error";
  method: "api" | "manual"; last_sync: string | null; last_error: string;
}
export interface OverviewMetrics {
  problems_solved: number; total_tracked: number; success_rate: number;
  current_rating: number; contests_entered: number;
}
export interface Paginated<T> { count: number; results: T[]; }
export class ApiError extends Error {
  constructor(public status: number, message: string, public detail?: unknown) {
    super(message);
  }
}
