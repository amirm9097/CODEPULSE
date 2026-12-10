import { http } from "./http";
import {
  Problem, SolveRecord, Contest, Participation, Goal, ReviewItem,
  Integration, OverviewMetrics, Paginated,
} from "./types";

const results = <T>(p: Paginated<T> | T[]): T[] =>
  Array.isArray(p) ? p : p.results;

export const apiServices = {
  problems: {
    list: (q = "") => http.get<Paginated<Problem>>(`/problems/?search=${encodeURIComponent(q)}`).then(results),
  },
  records: {
    list: (params = "") => http.get<Paginated<SolveRecord>>(`/records/${params}`).then(results),
    create: (body: Partial<SolveRecord> & { problem_id: number }) =>
      http.post<SolveRecord>("/records/", body),
    update: (id: number, body: Partial<SolveRecord>) => http.patch<SolveRecord>(`/records/${id}/`, body),
    remove: (id: number) => http.delete(`/records/${id}/`),
  },
  contests: {
    list: () => http.get<Paginated<Contest>>("/contests/").then(results),
    participations: () => http.get<Paginated<Participation>>("/participations/").then(results),
  },
  goals: {
    list: () => http.get<Paginated<Goal>>("/goals/").then(results),
    create: (body: Partial<Goal>) => http.post<Goal>("/goals/", body),
    update: (id: number, body: Partial<Goal>) => http.patch<Goal>(`/goals/${id}/`, body),
    remove: (id: number) => http.delete(`/goals/${id}/`),
  },
  reviews: {
    list: () => http.get<Paginated<ReviewItem>>("/reviews/").then(results),
    rate: (id: number, rating: "easy" | "medium" | "difficult") =>
      http.post<ReviewItem & { interval_days: number }>(`/reviews/${id}/rate/`, { rating }),
  },
  integrations: {
    list: () => http.get<Paginated<Integration>>("/integrations/").then(results),
    sync: (id: number) => http.post<Integration>(`/integrations/${id}/sync/`),
  },
  analytics: {
    overview: () => http.get<OverviewMetrics>("/analytics/overview/"),
    difficulty: () => http.get("/analytics/difficulty/"),
    topics: () => http.get("/analytics/topics/"),
    insights: () => http.get<{ type: string; text: string }[]>("/analytics/insights/"),
  },
};
export type ApiServices = typeof apiServices;
