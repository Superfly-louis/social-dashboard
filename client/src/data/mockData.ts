// Mock data for a mid-sized social media brand
// Note: Values are intentionally realistic and coherent across sections.

// -----------------------------
// Dashboard
// -----------------------------
export const mockDashboardData = {
  totalFollowers: 128_450,
  totalEngagement: 6_940, // likes + comments + shares in recent period
  impressions: 482_300,
  growthRate: 3.8, // percentage, one decimal typical (kept as number)
  topPosts: [
    { id: 'ig_2403', platform: 'Instagram', likes: 860, comments: 124, shares: 56 },
    { id: 'li_9841', platform: 'LinkedIn', likes: 640, comments: 88, shares: 41 },
    { id: 'tw_7720', platform: 'Twitter/X', likes: 520, comments: 67, shares: 73 },
    { id: 'yt_5512', platform: 'YouTube', likes: 910, comments: 132, shares: 48 },
    { id: 'fb_6611', platform: 'Facebook', likes: 740, comments: 95, shares: 52 },
  ],
};

// -----------------------------
// Analytics
// -----------------------------
export const mockAnalyticsData = {
  followersOverTime: Array.from({ length: 12 }).map((_, i) => {
    const base = 112_000; // starting followers ~ 4-6 months ago
    const monthlyGrowth = 1_400; // steady climb per month
    const date = new Date();
    date.setMonth(date.getMonth() - (11 - i));
    return {
      date: date.toISOString().slice(0, 10),
      followers: base + monthlyGrowth * i + Math.floor(Math.random() * 300),
    };
  }),
  engagementOverTime: Array.from({ length: 12 }).map((_, i) => {
    const date = new Date();
    date.setMonth(date.getMonth() - (11 - i));
    // monthly engagement fluctuates around 550–700
    const engagement = 550 + Math.floor(Math.random() * 180);
    return { date: date.toISOString().slice(0, 10), engagement };
  }),
  platformEngagement: [
    { platform: 'Instagram', likes: 4_200, comments: 620, shares: 380 },
    { platform: 'LinkedIn', likes: 3_300, comments: 540, shares: 460 },
    { platform: 'Twitter/X', likes: 2_850, comments: 430, shares: 690 },
    { platform: 'Facebook', likes: 3_050, comments: 510, shares: 420 },
    { platform: 'YouTube', likes: 3_760, comments: 580, shares: 390 },
    { platform: 'TikTok', likes: 3_980, comments: 450, shares: 770 },
  ],
  sentiment: [
    { type: 'positive' as const, value: 64 },
    { type: 'neutral' as const, value: 26 },
    { type: 'negative' as const, value: 10 },
  ],
};

// -----------------------------
// Settings
// -----------------------------
export const mockSettingsData = {
  connectedAccounts: [
    { platform: 'Instagram', username: '@databytes_gh', status: 'connected' as const },
    { platform: 'Twitter/X', username: '@databytes_tw', status: 'connected' as const },
    { platform: 'Facebook', username: '@databytes_fb', status: 'connected' as const },
    { platform: 'LinkedIn', username: 'Databytes Ghana', status: 'connected' as const },
    { platform: 'TikTok', username: '@databytes_tt', status: 'disconnected' as const },
    { platform: 'YouTube', username: '@databytes', status: 'connected' as const },
  ],
  preferences: {
    theme: 'light' as 'light' | 'dark',
    notifications: true,
  },
};

export type MockDashboardData = typeof mockDashboardData;
export type MockAnalyticsData = typeof mockAnalyticsData;
export type MockSettingsData = typeof mockSettingsData;




