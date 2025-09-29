const API_BASE = "http://localhost:5000/api";

export async function fetchStats() {
  const res = await fetch(`${API_BASE}/stats`);
  if (!res.ok) throw new Error("Failed to fetch stats");
  return res.json();
}

export async function fetchEngagement() {
  const res = await fetch(`${API_BASE}/engagement`);
  if (!res.ok) throw new Error("Failed to fetch engagement");
  return res.json();
}

export async function fetchAudience() {
  const res = await fetch(`${API_BASE}/audience`);
  if (!res.ok) throw new Error("Failed to fetch audience");
  return res.json();
}

export async function fetchPosts() {
  const res = await fetch(`${API_BASE}/posts`);
  if (!res.ok) throw new Error("Failed to fetch posts");
  return res.json();
}

// TODO: Swap fetch implementations to call real authenticated endpoints later.

