import { DashboardData } from './types';

export const mockDashboardData: DashboardData & { 
  timeSeries: { date: string; views: number; leads: number; visits: number }[] 
} = {
  month: "March 2026",
  timeSeries: [
    { date: 'Mar 01', views: 1200, leads: 5, visits: 2 },
    { date: 'Mar 05', views: 2100, leads: 8, visits: 3 },
    { date: 'Mar 10', views: 1800, leads: 12, visits: 4 },
    { date: 'Mar 15', views: 3200, leads: 15, visits: 6 },
    { date: 'Mar 20', views: 2800, leads: 10, visits: 5 },
    { date: 'Mar 25', views: 4500, leads: 22, visits: 8 },
    { date: 'Mar 30', views: 3900, leads: 18, visits: 7 },
  ],
  workSummary: "This month focused on high-quality video content highlighting the premium collection and targeted lead generation campaigns across Ernakulam, Thrissur, and Kottayam. We optimized the Meta Ads funnel to prioritize high-intent audiences in premium residential hubs.",
  contentList: [
    { title: "Spring Collection Showcase", platform: "Instagram", date: "Mar 05", link: "#" },
    { title: "Behind the Scenes: Craftsmanship", platform: "Instagram", date: "Mar 12", link: "#" },
    { title: "Customer Testimonial: The Perfect Fit", platform: "Facebook", date: "Mar 18", link: "#" },
    { title: "New Arrival: Minimalist Series", platform: "Instagram", date: "Mar 22", link: "#" },
    { title: "Store Walkthrough Experience", platform: "Facebook", date: "Mar 25", link: "#" },
  ],
  instagram: {
    followers: { current: 1240, cumulative: 8450 },
    organicViews: { current: 45200, cumulative: 185000 },
    engagementRate: { current: 4.8, cumulative: 4.2 }
  },
  facebook: {
    followers: { current: 850, cumulative: 5200 },
    organicViews: { current: 28400, cumulative: 92000 },
    engagementRate: { current: 3.2, cumulative: 3.5 }
  },
  metaAds: {
    campaigns: [
      {
        name: "Awareness",
        impressions: { current: 150000, cumulative: 450000 },
        reach: { current: 85000, cumulative: 240000 },
        cpm: { current: 120, cumulative: 125 },
        cpr: { current: 0, cumulative: 0 },
        spend: { current: 18000, cumulative: 54000 },
        leads: { current: 0, cumulative: 0 }
      },
      {
        name: "Lead Gen",
        impressions: { current: 85000, cumulative: 210000 },
        reach: { current: 42000, cumulative: 95000 },
        cpm: { current: 250, cumulative: 260 },
        cpr: { current: 185, cumulative: 190 },
        spend: { current: 22000, cumulative: 58000 },
        leads: { current: 118, cumulative: 312 }
      },
      {
        name: "Retargeting",
        impressions: { current: 35000, cumulative: 95000 },
        reach: { current: 12000, cumulative: 32000 },
        cpm: { current: 285, cumulative: 295 },
        cpr: { current: 145, cumulative: 150 },
        spend: { current: 10000, cumulative: 28000 },
        leads: { current: 68, cumulative: 192 }
      }
    ],
    districts: [
      { 
        name: "Ernakulam (Panampilly, Marine Drive)", 
        impressions: { current: 115000, cumulative: 320000 }, 
        reach: { current: 62000, cumulative: 180000 }, 
        spend: { current: 22000, cumulative: 65000 }, 
        leads: { current: 82, cumulative: 245 } 
      },
      { 
        name: "Thrissur (Round, Punkunnam)", 
        impressions: { current: 82000, cumulative: 240000 }, 
        reach: { current: 45000, cumulative: 135000 }, 
        spend: { current: 15000, cumulative: 42000 }, 
        leads: { current: 54, cumulative: 162 } 
      },
      { 
        name: "Kottayam (Kanjikuzhy, Devalokam)", 
        impressions: { current: 73000, cumulative: 210000 }, 
        reach: { current: 32000, cumulative: 95000 }, 
        spend: { current: 13000, cumulative: 38000 }, 
        leads: { current: 50, cumulative: 145 } 
      }
    ],
    totalSpend: 50000
  },
  conversions: {
    leads: { current: 186, cumulative: 504 },
    shopVisits: { current: 42, cumulative: 115 },
    sales: { current: 28, cumulative: 72 },
    roi: 4.2
  }
};
