import { createSupabaseAdmin } from "@/lib/supabase/server";

export interface VisitorAnalytics {
  totalPageViews: number;
  uniqueVisitors: number;
  pageViewsToday: number;
  uniqueVisitorsToday: number;
  pageViewsLast7Days: number;
  uniqueVisitorsLast7Days: number;
  visitsByDay: {
    date: string;
    pageViews: number;
    uniqueVisitors: number;
  }[];
  topPages: { path: string; views: number }[];
}

const EMPTY_ANALYTICS: VisitorAnalytics = {
  totalPageViews: 0,
  uniqueVisitors: 0,
  pageViewsToday: 0,
  uniqueVisitorsToday: 0,
  pageViewsLast7Days: 0,
  uniqueVisitorsLast7Days: 0,
  visitsByDay: [],
  topPages: [],
};

function startOfTodayIST(): Date {
  const now = new Date();
  const istOffsetMs = 5.5 * 60 * 60 * 1000;
  const istNow = new Date(now.getTime() + istOffsetMs);
  const start = new Date(
    Date.UTC(
      istNow.getUTCFullYear(),
      istNow.getUTCMonth(),
      istNow.getUTCDate()
    ) - istOffsetMs
  );
  return start;
}

function dayKeyIST(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" });
}

export async function recordVisit(params: {
  visitorId: string;
  path: string;
  referrer?: string;
  userAgent?: string;
}): Promise<{ recorded: boolean }> {
  const supabase = createSupabaseAdmin();

  const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
  const { data: recent } = await supabase
    .from("site_visits")
    .select("id")
    .eq("visitor_id", params.visitorId)
    .eq("path", params.path)
    .gte("visited_at", fiveMinutesAgo)
    .limit(1);

  if (recent?.length) {
    return { recorded: false };
  }

  const { error } = await supabase.from("site_visits").insert({
    visitor_id: params.visitorId,
    path: params.path,
    referrer: params.referrer ?? null,
    user_agent: params.userAgent ?? null,
  });

  if (error) {
    if (error.code === "42P01") {
      console.warn(
        "site_visits table missing — run supabase/site-visits.sql in Supabase SQL Editor"
      );
      return { recorded: false };
    }
    throw error;
  }

  return { recorded: true };
}

export async function getVisitorAnalytics(): Promise<VisitorAnalytics> {
  const supabase = createSupabaseAdmin();
  const todayStart = startOfTodayIST();
  const weekStart = new Date(todayStart);
  weekStart.setDate(weekStart.getDate() - 6);

  const { data: weekRows, error: weekError } = await supabase
    .from("site_visits")
    .select("visitor_id, path, visited_at")
    .gte("visited_at", weekStart.toISOString());

  if (weekError) {
    if (weekError.code === "42P01") {
      console.warn("site_visits table missing — run supabase/site-visits.sql");
      return EMPTY_ANALYTICS;
    }
    throw weekError;
  }

  const rows = weekRows ?? [];
  const todayKey = dayKeyIST(todayStart.toISOString());

  const allVisitorIds = new Set<string>();
  const todayVisitorIds = new Set<string>();
  const weekVisitorIds = new Set<string>();
  const dayBuckets = new Map<
    string,
    { pageViews: number; visitors: Set<string> }
  >();
  const pathCounts = new Map<string, number>();

  let pageViewsToday = 0;

  for (let i = 0; i < 7; i++) {
    const d = new Date(weekStart);
    d.setDate(weekStart.getDate() + i);
    dayBuckets.set(dayKeyIST(d.toISOString()), {
      pageViews: 0,
      visitors: new Set(),
    });
  }

  for (const row of rows) {
    const key = dayKeyIST(row.visited_at);
    weekVisitorIds.add(row.visitor_id);

    const bucket = dayBuckets.get(key);
    if (bucket) {
      bucket.pageViews += 1;
      bucket.visitors.add(row.visitor_id);
    }

    pathCounts.set(row.path, (pathCounts.get(row.path) ?? 0) + 1);

    if (key === todayKey) {
      pageViewsToday += 1;
      todayVisitorIds.add(row.visitor_id);
    }
  }

  const { count: totalPageViews, error: totalError } = await supabase
    .from("site_visits")
    .select("*", { count: "exact", head: true });

  if (totalError && totalError.code !== "42P01") {
    throw totalError;
  }

  const { data: allVisitorRows, error: uniqueError } = await supabase
    .from("site_visits")
    .select("visitor_id");

  if (uniqueError && uniqueError.code !== "42P01") {
    throw uniqueError;
  }

  for (const row of allVisitorRows ?? []) {
    allVisitorIds.add(row.visitor_id);
  }

  const visitsByDay = Array.from(dayBuckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, bucket]) => ({
      date: new Date(`${date}T12:00:00`).toLocaleDateString("en-IN", {
        weekday: "short",
        day: "numeric",
        month: "short",
      }),
      pageViews: bucket.pageViews,
      uniqueVisitors: bucket.visitors.size,
    }));

  const topPages = Array.from(pathCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([path, views]) => ({ path, views }));

  return {
    totalPageViews: totalPageViews ?? rows.length,
    uniqueVisitors: allVisitorIds.size,
    pageViewsToday,
    uniqueVisitorsToday: todayVisitorIds.size,
    pageViewsLast7Days: rows.length,
    uniqueVisitorsLast7Days: weekVisitorIds.size,
    visitsByDay,
    topPages,
  };
}
