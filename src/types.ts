export interface MetricValue {
  current: number;
  cumulative: number;
}

export interface SocialMetrics {
  followers: MetricValue;
  organicViews: MetricValue;
  engagementRate: MetricValue;
}

export interface AdCampaignMetrics {
  name: string;
  impressions: MetricValue;
  reach: MetricValue;
  cpm: MetricValue;
  cpr: MetricValue;
  spend: MetricValue;
  leads: MetricValue;
}

export interface DistrictMetrics {
  name: string;
  impressions: MetricValue;
  reach: MetricValue;
  spend: MetricValue;
  leads: MetricValue;
}

export interface ConversionMetrics {
  leads: MetricValue;
  shopVisits: MetricValue;
  sales: MetricValue;
  roi: number;
}

export interface ContentItem {
  title: string;
  platform: 'Instagram' | 'Facebook';
  date: string;
  link: string;
}

export interface DashboardData {
  month: string;
  workSummary: string;
  contentList: ContentItem[];
  instagram: SocialMetrics;
  facebook: SocialMetrics;
  metaAds: {
    campaigns: AdCampaignMetrics[];
    districts: DistrictMetrics[];
    totalSpend: number;
  };
  conversions: ConversionMetrics;
}
