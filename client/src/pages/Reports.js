import React, { useState } from "react";
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import BarChart from '../components/BarChart';

// Mock Data
const platforms = ["Twitter", "Instagram", "LinkedIn"];
const dateRanges = ["Last 7 days", "Last 30 days", "Custom"];

const kpis = [
  { label: "Followers", value: 12400, growth: 2.3 },
  { label: "Engagement Rate", value: 5.1, growth: -0.8, isPercent: true },
  { label: "Impressions", value: 98000, growth: 1.2 },
  { label: "Reach", value: 87000, growth: 3.5 },
  { label: "Clicks", value: 3200, growth: -1.1 },
];

const engagementTrends = {
  labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
  likes: [120, 150, 170, 140, 180, 200, 220],
  comments: [30, 40, 35, 50, 45, 60, 55],
  shares: [10, 15, 12, 18, 20, 22, 25],
};

const demographics = {
  gender: [
    { label: "Male", value: 54 },
    { label: "Female", value: 44 },
    { label: "Other", value: 2 },
  ],
  age: [
    { group: "13-17", value: 5 },
    { group: "18-24", value: 22 },
    { group: "25-34", value: 38 },
    { group: "35-44", value: 20 },
    { group: "45-54", value: 10 },
    { group: "55+", value: 5 },
  ],
  geo: [
    { country: "USA", value: 40 },
    { country: "UK", value: 20 },
    { country: "Ghana", value: 15 },
    { country: "Nigeria", value: 10 },
    { country: "India", value: 8 },
    { country: "Other", value: 7 },
  ],
};

const topPosts = [
  {
    id: 1,
    platform: "Twitter",
    thumbnail: "https://placehold.co/60x60",
    caption: "Exciting launch! 🚀",
    likes: 320,
    comments: 45,
    shares: 18,
    ctr: 3.2,
  },
  {
    id: 2,
    platform: "Instagram",
    thumbnail: "https://placehold.co/60x60",
    caption: "Behind the scenes!",
    likes: 410,
    comments: 60,
    shares: 25,
    ctr: 4.1,
  },
  {
    id: 3,
    platform: "LinkedIn",
    thumbnail: "https://placehold.co/60x60",
    caption: "New partnership announced.",
    likes: 210,
    comments: 30,
    shares: 12,
    ctr: 2.7,
  },
];

const platformComparison = [
  { platform: "Twitter", engagement: 5.1 },
  { platform: "Instagram", engagement: 6.3 },
  { platform: "LinkedIn", engagement: 4.2 },
];

const trafficSources = [
  { label: "Organic", value: 52 },
  { label: "Paid", value: 18 },
  { label: "Social", value: 20 },
  { label: "Direct", value: 10 },
];

const hashtags = [
  { tag: "#launch", count: 120, engagement: 4.2 },
  { tag: "#socialmedia", count: 98, engagement: 3.8 },
  { tag: "#growth", count: 75, engagement: 4.5 },
  { tag: "#marketing", count: 60, engagement: 3.1 },
];

function Arrow({ value }) {
  return value > 0 ? (
    <span className="text-green-500 ml-1">▲</span>
  ) : (
    <span className="text-red-500 ml-1">▼</span>
  );
}

const Reports = () => {
  const [selectedPlatform, setSelectedPlatform] = useState("Twitter");
  const [selectedRange, setSelectedRange] = useState("Last 7 days");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Add error boundary to catch any rendering issues
  React.useEffect(() => {
    console.log('Reports component mounted successfully');
  }, []);

  // Simple chart mocks (replace with chart libs later)

  const renderPieChart = (data) => {
    const total = data.reduce((sum, d) => sum + d.value, 0);
    return (
      <div className="flex items-center gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className="w-8 h-8 rounded-full"
              style={{ background: `hsl(${i * 80}, 70%, 60%)` }}
            ></div>
            <span className="text-xs mt-1">{d.label || d.group}</span>
            <span className="text-xs text-gray-500">{d.value}%</span>
          </div>
        ))}
      </div>
    );
  };

  const renderBarChart = (data) => {
    const max = Math.max(...data.map((d) => d.value));
    return (
      <div className="flex items-end gap-2 h-32">
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className="w-6 rounded bg-blue-400"
              style={{ height: `${(d.value / max) * 100}%` }}
            ></div>
            <span className="text-xs mt-1">{d.group}</span>
          </div>
        ))}
      </div>
    );
  };

  const renderDonutChart = (data) => {
    const total = data.reduce((sum, d) => sum + d.value, 0);
    return (
      <div className="flex items-center gap-2">
        {data.map((d, i) => (
          <div key={i} className="flex flex-col items-center">
            <div
              className="w-10 h-10 rounded-full border-4"
              style={{ borderColor: `hsl(${i * 90}, 70%, 60%)`, borderTopColor: '#fff' }}
            ></div>
            <span className="text-xs mt-1">{d.label}</span>
            <span className="text-xs text-gray-500">{d.value}%</span>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileOpen={setIsMobileMenuOpen} />
      <div className="flex min-h-screen flex-1 flex-col md:ml-60">
        <Header onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="flex-1 p-3 sm:p-4 lg:p-6" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
          <div className="space-y-4 sm:space-y-6 lg:space-y-8 max-w-6xl mx-auto">
      {/* KPIs */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="rounded-lg border border-app bg-app-panel p-4 shadow-card flex flex-col items-start" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
            <span className="text-xs mb-2" style={{ color: 'var(--text)', opacity: 0.7, fontFamily:'Syne, system-ui, sans-serif' }}>{kpi.label}</span>
            <span className="text-2xl font-bold mb-2" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>{kpi.value}{kpi.isPercent ? "%" : ""}</span>
            <span className={`text-xs flex items-center ${kpi.growth > 0 ? "text-green-500" : "text-red-500"}`} style={{fontFamily:'Syne, system-ui, sans-serif'}}>
              <Arrow value={kpi.growth} />
              {Math.abs(kpi.growth)}%
            </span>
          </div>
        ))}
      </section>

      {/* Engagement Trends */}
      <section className="rounded-lg border border-app bg-app-panel p-3 sm:p-4 shadow-card">
        <div className="mb-3 text-sm font-semibold" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Engagement Trends</div>
        <div className="flex flex-wrap items-center justify-end mb-4 gap-2">
          <div className="flex gap-2">
            <select 
              className="border rounded px-2 py-1 text-sm" 
              style={{ background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)', fontFamily:'Syne, system-ui, sans-serif' }}
              value={selectedPlatform} 
              onChange={e => setSelectedPlatform(e.target.value)}
            >
              {platforms.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
            <select 
              className="border rounded px-2 py-1 text-sm" 
              style={{ background: 'var(--panel)', color: 'var(--text)', borderColor: 'var(--border)', fontFamily:'Syne, system-ui, sans-serif' }}
              value={selectedRange} 
              onChange={e => setSelectedRange(e.target.value)}
            >
              {dateRanges.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>
        </div>
        <BarChart values={engagementTrends.likes.map(like => like * 50 + 6000)} height={260} />
      </section>

      {/* Audience Demographics */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
          <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Gender Distribution</h2>
          {renderPieChart(demographics.gender)}
        </div>
        <div className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
          <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Age Groups</h2>
          {renderBarChart(demographics.age)}
        </div>
        <div className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
          <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Geographic Distribution</h2>
          <div className="flex flex-col gap-2">
            {demographics.geo.map((g, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span>{g.country}</span>
                <span>{g.value}%</span>
              </div>
            ))}
            <div className="text-xs text-gray-400 mt-2">(Map visualization coming soon)</div>
          </div>
        </div>
      </section>

      {/* Top Posts */}
      <section className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
        <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Top Posts</h2>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
            <thead>
              <tr style={{ background: 'var(--bg)' }}>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>Preview</th>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>Platform</th>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>Caption</th>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>Likes</th>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>Comments</th>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>Shares</th>
                <th className="py-2 px-3 text-left" style={{ color: 'var(--text)' }}>CTR</th>
              </tr>
            </thead>
            <tbody>
              {topPosts.map((post) => (
                <tr key={post.id} className="border-b" style={{ borderColor: 'var(--border)' }}>
                  <td className="py-2 px-3"><img src={post.thumbnail} alt="thumb" className="rounded w-12 h-12 object-cover" /></td>
                  <td className="py-2 px-3" style={{ color: 'var(--text)' }}>{post.platform}</td>
                  <td className="py-2 px-3" style={{ color: 'var(--text)' }}>{post.caption}</td>
                  <td className="py-2 px-3" style={{ color: 'var(--text)' }}>{post.likes}</td>
                  <td className="py-2 px-3" style={{ color: 'var(--text)' }}>{post.comments}</td>
                  <td className="py-2 px-3" style={{ color: 'var(--text)' }}>{post.shares}</td>
                  <td className="py-2 px-3" style={{ color: 'var(--text)' }}>{post.ctr}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Platform Comparison */}
      <section className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
        <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Platform Comparison</h2>
        <div className="flex gap-6">
          {platformComparison.map((p, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <span className="text-xs mb-1" style={{ color: 'var(--text)', opacity: 0.7 }}>{p.platform}</span>
              <div className="w-full h-20 bg-blue-100 rounded flex items-end">
                <div className="w-full bg-blue-500 rounded" style={{ height: `${p.engagement * 10 + 20}px` }}></div>
              </div>
              <span className="text-lg font-bold mt-2" style={{ color: 'var(--text)' }}>{p.engagement}%</span>
            </div>
          ))}
        </div>
      </section>

      {/* Traffic Sources */}
      <section className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
        <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Traffic Sources</h2>
        {renderDonutChart(trafficSources)}
      </section>

      {/* Hashtag & Keyword Analytics */}
      <section className="rounded-lg border border-app bg-app-panel p-4 sm:p-6 shadow-card">
        <h2 className="text-lg font-semibold mb-4" style={{ color: 'var(--text)', fontFamily:'Syne, system-ui, sans-serif' }}>Trending Hashtags & Keywords</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {hashtags.map((h, i) => (
            <div key={i} className="flex items-center gap-4 rounded p-3" style={{ background: 'var(--bg)' }}>
              <span className="font-mono text-blue-600" style={{fontFamily:'Syne, system-ui, sans-serif'}}>{h.tag}</span>
              <span className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>{h.count} uses</span>
              <span className="text-xs text-green-500">{h.engagement}% engagement</span>
            </div>
          ))}
        </div>
      </section>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Reports;
