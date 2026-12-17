import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { isAuthorizedCron } from "@/lib/cronAuth";

// Supabase's free plan pauses a database after about a week with no activity,
// which takes the whole app down (every login and calendar load fails). Vercel
// Cron hits this once a day (see vercel.json) with a trivial query so the
// database never goes idle long enough to be paused.
export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  if (!isAuthorizedCron(request.headers.get("authorization"), process.env.CRON_SECRET)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.$queryRaw`SELECT 1`;
    return NextResponse.json({ ok: true, at: new Date().toISOString() });
  } catch (err) {
    console.error("keep-alive: database query failed", err);
    return NextResponse.json({ ok: false }, { status: 503 });
  }
}
