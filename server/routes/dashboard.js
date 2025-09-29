const express = require("express");

const router = express.Router();

// GET /api/stats - mock KPI widgets data
router.get("/stats", (req, res) => {
  // TODO: Replace with real aggregated stats from Facebook/Instagram/X/LinkedIn APIs
  res.json({
    followers: 12840,
    reach: 452100,
    engagementRate: 4.2,
    postsThisWeek: 18,
  });
});

// GET /api/engagement - mock time-series data for charts
router.get("/engagement", (req, res) => {
  // TODO: Replace with real engagement metrics over time
  const days = 14;
  const today = new Date();
  const series = Array.from({ length: days }).map((_, i) => {
    const d = new Date(today);
    d.setDate(today.getDate() - (days - 1 - i));
    return {
      date: d.toISOString().slice(0, 10),
      likes: Math.floor(50 + Math.random() * 150),
      comments: Math.floor(10 + Math.random() * 40),
      shares: Math.floor(5 + Math.random() * 25),
    };
  });
  res.json(series);
});

// GET /api/audience - mock audience demographics
router.get("/audience", (req, res) => {
  // TODO: Replace with demographics pulled from platform insights
  res.json({
    gender: {
      female: 56,
      male: 42,
      other: 2,
    },
    age: [
      { range: "13-17", percent: 6 },
      { range: "18-24", percent: 24 },
      { range: "25-34", percent: 33 },
      { range: "35-44", percent: 20 },
      { range: "45-54", percent: 11 },
      { range: "55+", percent: 6 },
    ],
  });
});

// GET /api/posts - mock recent posts with stats
router.get("/posts", (req, res) => {
  // TODO: Replace with recent posts pulled from platform APIs
  res.json([
    {
      id: "p1",
      platform: "Instagram",
      content: "New product teaser",
      date: new Date(Date.now() - 86400000 * 1).toISOString(),
      impressions: 12840,
      likes: 640,
      comments: 72,
      shares: 31,
    },
    {
      id: "p2",
      platform: "LinkedIn",
      content: "Hiring: Frontend Engineer",
      date: new Date(Date.now() - 86400000 * 2).toISOString(),
      impressions: 22110,
      likes: 430,
      comments: 58,
      shares: 44,
    },
    {
      id: "p3",
      platform: "X",
      content: "Tips: Optimize your data workflows",
      date: new Date(Date.now() - 86400000 * 3).toISOString(),
      impressions: 15890,
      likes: 290,
      comments: 41,
      shares: 19,
    },
  ]);
});

module.exports = router;


