export type SupporterIntent =
  | "member"
  | "volunteer"
  | "meal"
  | "help"
  | "drop_01";

export type LedgerCategory =
  | "little_ones"
  | "xopun"
  | "aita_koka"
  | "ekhaj"
  | "ghor"
  | "kombol"
  | "operations";

export type Database = {
  public: {
    Tables: {
      campaign_metrics: {
        Row: {
          id: string;
          warm_things_given: number;
          warm_things_goal: number;
          lives_touched: number;
          meals_served: number;
          members_count: number;
          rupees_raised_and_spent: number;
          updated_at: string;
        };
        Insert: {
          id?: string;
          warm_things_given?: number;
          warm_things_goal?: number;
          lives_touched?: number;
          meals_served?: number;
          members_count?: number;
          rupees_raised_and_spent?: number;
          updated_at?: string;
        };
        Update: {
          id?: string;
          warm_things_given?: number;
          warm_things_goal?: number;
          lives_touched?: number;
          meals_served?: number;
          members_count?: number;
          rupees_raised_and_spent?: number;
          updated_at?: string;
        };
        Relationships: [];
      };
      supporters: {
        Row: {
          id: string;
          name: string;
          phone: string;
          place: string;
          intent: SupporterIntent;
          created_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          phone: string;
          place: string;
          intent: SupporterIntent;
          created_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          phone?: string;
          place?: string;
          intent?: SupporterIntent;
          created_at?: string;
        };
        Relationships: [];
      };
      impact_ledger: {
        Row: {
          id: string;
          entry_date: string;
          title: string;
          category: LedgerCategory;
          entry_type: "in" | "out";
          amount_inr: number;
          receipt_url: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          entry_date?: string;
          title: string;
          category: LedgerCategory;
          entry_type: "in" | "out";
          amount_inr: number;
          receipt_url?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          entry_date?: string;
          title?: string;
          category?: LedgerCategory;
          entry_type?: "in" | "out";
          amount_inr?: number;
          receipt_url?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};

export type CampaignMetrics =
  Database["public"]["Tables"]["campaign_metrics"]["Row"];

export const DEFAULT_CAMPAIGN_METRICS: CampaignMetrics = {
  id: "default",
  warm_things_given: 0,
  warm_things_goal: 1000,
  lives_touched: 0,
  meals_served: 0,
  members_count: 0,
  rupees_raised_and_spent: 0,
  updated_at: "",
};

export const SUPPORTER_INTENT_OPTIONS: ReadonlyArray<{
  value: SupporterIntent;
  label: string;
}> = [
  { value: "member", label: "Become a member (₹99 a month)" },
  { value: "volunteer", label: "Volunteer" },
  { value: "meal", label: "Buy a meal for someone" },
  { value: "help", label: "Ask for a little help" },
  { value: "drop_01", label: "Notify me when Drop 01 is out" },
];
