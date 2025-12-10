
export type CampaignStatus = "Active" | "Paused";

export interface Campaign {
  id: number;
  name: string;
  status: CampaignStatus;
  clicks: number;
  cost: number;
  impressions: number;
}
