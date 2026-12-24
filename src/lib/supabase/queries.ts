import { createClient } from "./server";
import { DEFAULT_CAMPAIGN_METRICS, type CampaignMetrics } from "./types";

export async function getCampaignMetrics(): Promise<{
  metrics: CampaignMetrics;
  connected: boolean;
}> {
  const supabase = await createClient();

  if (!supabase) {
    return { metrics: DEFAULT_CAMPAIGN_METRICS, connected: false };
  }

  try {
    const { data, error } = await supabase
      .from("campaign_metrics")
      .select(
        "id, warm_things_given, warm_things_goal, lives_touched, meals_served, members_count, rupees_raised_and_spent, updated_at"
      )
      .eq("id", "default")
      .maybeSingle();

    if (error || !data) {
      return { metrics: DEFAULT_CAMPAIGN_METRICS, connected: false };
    }

    return {
      metrics: {
        ...data,
        rupees_raised_and_spent: Number(data.rupees_raised_and_spent ?? 0),
      },
      connected: true,
    };
  } catch {
    return { metrics: DEFAULT_CAMPAIGN_METRICS, connected: false };
  }
}
