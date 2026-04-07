
import React, { useEffect, useState } from 'react';
import { analytics } from '../analytics';
import { DashboardData } from '../analytics/provider';

export const AnalyticsDashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        // Calling the correct method to fetch dashboard data from the analytics service
        const dashboardData = await analytics.getDashboardData();
        setData(dashboardData);
      } catch (err: any) {
        console.error('Analytics fetch failed', err);
        setError(err.message || 'Failed to fetch analytics data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 space-y-6">
        <div className="w-12 h-12 border-4 border-lime-accent border-t-transparent rounded-full animate-spin"></div>
        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Syncing with Provider...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-red-50 border border-red-100 rounded-[2.5rem] p-12 text-center">
        <div className="text-4xl mb-6">⚠️</div>
        <h3 className="text-xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">Connection Failed</h3>
        <p className="text-slate-500 text-sm font-medium mb-8 max-w-md mx-auto">
          We couldn't reach your analytics provider. Ensure your API keys and domain settings are correctly configured in the environment.
        </p>
        <div className="text-[10px] font-mono text-red-400 bg-white p-4 rounded-xl border border-red-50">
          {error || 'Unknown Error'}
        </div>
      </div>
    );
  }

  // Simple SVG Chart Logic
  const chartHeight = 160;
  const chartWidth = 800;
  const maxVal = Math.max(...data.visitorHistory.map(h => h.value), 10);
  const points = data.visitorHistory.map((h, i) => {
    const x = (i / (data.visitorHistory.length - 1)) * chartWidth;
    const y = chartHeight - (h.value / maxVal) * chartHeight;
    return `${x},${y}`;
  }).join(' ');

  const stats = [
    { label: 'Total Visitors', value: data.totalVisitors.toLocaleString(), icon: '👥', color: 'text-blue-500' },
    { label: 'App Opens', value: data.appOpens.toLocaleString(), icon: '🎾', color: 'text-lime-500' },
    { label: 'PWA Installs', value: data.pwaInstalls.toLocaleString(), icon: '📲', color: 'text-slate-900' },
    { label: 'Conversion Rate', value: `${data.conversionRate.toFixed(1)}%`, icon: '📈', color: 'text-purple-500' },
  ];

  const isMock = data.totalVisitors === 1240 && data.conversionRate === 36.2; // Detection for mock data

  return (
    <div className="animate-in fade-in slide-in-from-bottom-8 duration-700">
      <div className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tighter uppercase italic">Analytics Hub</h2>
          <p className="text-slate-500 font-medium mt-2 italic flex items-center gap-2 uppercase text-xs tracking-widest">
            <span className="w-2 h-2 rounded-full bg-lime-accent" /> Performance metrics from the last 30 days
          </p>
        </div>
        {isMock && (
          <div className="px-4 py-2 bg-slate-900 text-lime-accent rounded-xl text-[10px] font-black uppercase tracking-widest flex items-center gap-3">
             <span className="w-2 h-2 rounded-full bg-lime-accent animate-pulse" />
             Demo Mode (No Provider Configured)
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group overflow-hidden relative">
            <div className="absolute top-0 right-0 w-24 h-24 bg-slate-50 rounded-full translate-x-12 -translate-y-12 group-hover:bg-lime-accent/10 transition-colors" />
            <div className="text-3xl mb-6 relative z-10">{stat.icon}</div>
            <h3 className={`text-4xl font-black ${stat.color} tracking-tighter mb-1 relative z-10`}>{stat.value}</h3>
            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest relative z-10">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[3rem] p-10 md:p-12 border border-slate-100 shadow-sm">
        <div className="flex justify-between items-center mb-10">
          <h3 className="text-xl font-black italic uppercase tracking-tighter text-slate-900">Traffic History</h3>
          <div className="flex gap-2">
            <span className="flex items-center gap-2 text-[10px] font-black uppercase text-slate-400">
              <span className="w-2 h-2 rounded-full bg-lime-accent" /> Visitors
            </span>
          </div>
        </div>

        <div className="relative h-[200px] w-full">
          <svg 
            viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
            className="w-full h-full overflow-visible"
            preserveAspectRatio="none"
          >
            {/* Grid lines */}
            {[0, 0.25, 0.5, 0.75, 1].map((p, i) => (
              <line 
                key={i}
                x1="0" 
                y1={chartHeight * p} 
                x2={chartWidth} 
                y2={chartHeight * p} 
                stroke="#f1f5f9" 
                strokeWidth="1" 
              />
            ))}
            
            {/* Area under curve */}
            <path
              d={`M 0,${chartHeight} L ${points} L ${chartWidth},${chartHeight} Z`}
              fill="url(#gradient)"
              opacity="0.2"
            />
            
            {/* Line */}
            <polyline
              fill="none"
              stroke="#bef264"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              points={points}
            />

            <defs>
              <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#bef264" />
                <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        
        <div className="mt-6 flex justify-between px-2">
          {data.visitorHistory.filter((_, i) => i % 5 === 0).map((h, i) => (
            <span key={i} className="text-[8px] font-black text-slate-300 uppercase tracking-widest">
              {h.date.split('-').slice(1).join('/')}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
