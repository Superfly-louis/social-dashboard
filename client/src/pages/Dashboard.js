import React, { useEffect, useState } from 'react';
import { fetchStats, fetchEngagement, fetchPosts } from '../services/api';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import StatCard from '../components/StatCard';
import Chart from '../components/Chart';
import AnimatedChart from '../components/AnimatedChart';
import BarChart from '../components/BarChart';
import PostsTable from '../components/PostsTable';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [engagement, setEngagement] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    async function load() {
      try {
        const [s, e, p] = await Promise.all([
          fetchStats(),
          fetchEngagement(),
          fetchPosts(),
        ]);
        setStats(s);
        setEngagement(e);
        setPosts(p);
      } catch (err) {
        setError(err.message || String(err));
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg)', color: 'var(--text)' }}>
      <Sidebar isMobileOpen={isMobileMenuOpen} setIsMobileOpen={setIsMobileMenuOpen} />
      <div className="flex min-h-screen flex-1 flex-col md:ml-60">
        <Header onMobileMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)} />
        <main className="flex-1 p-3 sm:p-4 lg:p-6">
          {loading && <div>Loading...</div>}
          {error && <div className="text-red-500">Error: {error}</div>}
          {!loading && !error && (
            <>
              <div className="mb-4 sm:mb-6 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <StatCard type="followers" label="Followers" value={345604} trend={30} />
                <StatCard type="interactions" label="Interactions" value={45789} trend={-30} />
                <StatCard type="growth" label="Account Growth" value={1345604} trend={50} />
              </div>
              <div className="mb-4 sm:mb-6 grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-3" style={{fontFamily:'Syne, system-ui, sans-serif'}}>
                {/* Left side - Charts */}
                <div className="lg:col-span-2 space-y-4 sm:space-y-6">
                  <div className="rounded-lg border border-app bg-app-panel p-3 sm:p-4 shadow-card">
                    <div className="mb-3 text-sm font-semibold" style={{ color: 'var(--text)' }}>Annual Account Growth</div>
                    <BarChart values={engagement?.map(d=>d.likes*250 + 6000)} height={260} />
                  </div>
                  <div className="rounded-lg border border-app bg-app-panel p-3 sm:p-4 shadow-card">
                    <div className="mb-3 text-sm font-semibold" style={{ color: 'var(--text)' }}>Activity Trends</div>
                    <AnimatedChart height={300} />
                  </div>
                </div>

                {/* Right side - Recent Activities and Recent Posts */}
                <div className="lg:col-span-1 space-y-4 sm:space-y-6">
                  <div className="rounded-lg border border-app bg-app-panel p-3 sm:p-4 shadow-card">
                    <div className="mb-4 text-sm font-semibold" style={{ color: 'var(--text)' }}>Recent Activities</div>
                    <div className="mb-4 inline-flex rounded-full p-1" style={{ background: 'rgba(0,0,0,0.05)' }}>
                      {['Likes','Inbox','Followed'].map((t,i)=> (
                        <button key={t} className={`rounded-full px-3 py-1 text-xs ${i===0?'bg-yellow-50':''}`} style={i===0?{boxShadow:'inset 0 0 0 1px var(--brand-primary)', color:'#111827'}:{color:'#747474'}}>{t}</button>
                      ))}
                    </div>
                    <ul className="space-y-4">
                      <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--text)' }}>
                        <span className="h-10 w-10 rounded-full flex-shrink-0" style={{ background: 'rgba(0,0,0,0.1)' }} />
                        <div className="flex-1">
                          <div><b>@Ashtonnorton</b> likes your reels</div>
                          <div className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>10 minutes ago</div>
                        </div>
                      </li>
                      <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--text)' }}>
                        <span className="h-10 w-10 rounded-full flex-shrink-0" style={{ background: 'rgba(0,0,0,0.1)' }} />
                        <div className="flex-1">
                          <div><b>@Ireneriiley_</b> likes your photo</div>
                          <div className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>22 minutes ago</div>
                        </div>
                      </li>
                      <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--text)' }}>
                        <span className="h-10 w-10 rounded-full flex-shrink-0" style={{ background: 'rgba(0,0,0,0.1)' }} />
                        <div className="flex-1">
                          <div><b>@Tatepaul98</b> likes your photo</div>
                          <div className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>36 minutes ago</div>
                        </div>
                      </li>
                      <li className="flex items-center gap-3 text-sm" style={{ color: 'var(--text)' }}>
                        <span className="h-10 w-10 rounded-full flex-shrink-0" style={{ background: 'rgba(0,0,0,0.1)' }} />
                        <div className="flex-1">
                          <div><b>@Sky_Mann</b> likes your story</div>
                          <div className="text-xs" style={{ color: 'var(--text)', opacity: 0.7 }}>1 hour ago</div>
                        </div>
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-app bg-app-panel p-3 sm:p-4 shadow-card">
                    <div className="mb-4 text-sm font-semibold" style={{ color: 'var(--text)' }}>Recent Posts</div>
                    <PostsTable posts={posts} />
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>
    </div>
  );
}


