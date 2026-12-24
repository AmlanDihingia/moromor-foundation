import { NextResponse } from "next/server";
import { getCampaignMetrics } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const result = await getCampaignMetrics();
  return NextResponse.json(result, { status: 200 });
}
