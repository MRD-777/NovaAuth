import React, { useState } from 'react';
import { Activity, Users, Key, Clock, MoreHorizontal, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';
import useScrollAnimation from '../../hooks/useScrollAnimation';

const DashboardPreview = () => {
  const [activeTab, setActiveTab] = useState('overview');

  // Generate static chart data once
  const [chartData] = useState(() => 
    Array.from({ length: 24 }, () => ({
      height: 30 + Math.random() * 60,
      value: Math.floor(Math.random() * 1000)
    }))
  );

  const { ref, isVisible } = useScrollAnimation();

  return (
    <section ref={ref} className="py-24 bg-transparent relative overflow-hidden">
      <div className={`container mx-auto px-6 dashboard-content transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <div className="text-center mb-12 gsap-reveal">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4">Beautiful Dashboard</h2>
          <p className="text-text-muted">Monitor everything in real-time</p>
        </div>

        <div className="glass-card gsap-reveal rounded-2xl border border-white/10 shadow-2xl overflow-hidden relative max-w-6xl mx-auto">
          {/* Mac-style Chrome */}
          <div className="bg-[#0F1419] px-4 py-3 flex items-center gap-4 border-b border-white/5">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500/80 hover:bg-red-500 cursor-pointer transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:bg-yellow-500 cursor-pointer transition-colors"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/80 hover:bg-green-500 cursor-pointer transition-colors"></div>
            </div>
            <div className="flex-1 bg-background/50 h-6 rounded text-xs flex items-center px-3 text-text-muted font-mono max-w-full">
              https://app.novaauth.com/dashboard
            </div>
          </div>

          {/* Dashboard Content */}
          <div className="bg-background p-6 md:p-8">
            
            {/* Tabs */}
            <div className="flex gap-2 mb-6 border-b border-white/5 pb-4">
              {['Overview', 'Analytics', 'Users'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab.toLowerCase())}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.toLowerCase()
                      ? 'bg-accent-1/10 text-accent-1 shadow-lg'
                      : 'text-text-muted hover:text-white hover:bg-white/5'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Header */}
            <div className="flex justify-between items-end mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white">Overview</h3>
                <p className="text-text-muted text-sm">Welcome back, Admin</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 text-xs bg-accent-1/10 text-accent-1 rounded hover:bg-accent-1/20 transition-colors">
                  Last 24h
                </button>
                <button className="px-3 py-1.5 text-xs bg-white/5 text-text-muted rounded hover:bg-white/10 transition-colors">
                  Export
                </button>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              {[
                { label: "Total Sessions", value: "24.5k", change: "+12%", icon: Activity, color: "text-accent-1", trend: "up" },
                { label: "Active Users", value: "8,234", change: "+5%", icon: Users, color: "text-green-400", trend: "up" },
                { label: "API Keys", value: "142", change: "+2", icon: Key, color: "text-yellow-400", trend: "up" },
                { label: "Avg Latency", value: "45ms", change: "-12ms", icon: Clock, color: "text-purple-400", trend: "down" },
              ].map((stat, i) => (
                <div 
                  key={i} 
                  className="bg-card p-4 rounded-xl border border-white/5 hover:border-accent-1/20 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer group"
                >
                  <div className="flex justify-between items-start mb-2">
                    <stat.icon className={`w-5 h-5 ${stat.color} group-hover:scale-110 transition-transform`} />
                    <span className={`text-xs px-1.5 py-0.5 rounded flex items-center gap-1 ${
                      stat.trend === 'up' ? 'text-green-400 bg-green-400/10' : 'text-purple-400 bg-purple-400/10'
                    }`}>
                      <TrendingUp className="w-3 h-3" />
                      {stat.change}
                    </span>
                  </div>
                  <div className="text-2xl font-bold text-white mb-1 group-hover:text-accent-1 transition-colors">
                    {stat.value}
                  </div>
                  <div className="text-xs text-text-muted">{stat.label}</div>
                </div>
              ))}
            </div>

            {/* Chart and Activity */}
            <div className="grid md:grid-cols-3 gap-6">
              
              {/* Chart */}
              <div className="md:col-span-2 bg-card rounded-xl border border-white/5 p-4 hover:border-accent-1/20 transition-all group">
                <div className="flex justify-between mb-4">
                  <h4 className="font-medium text-sm text-text-muted">API Requests Over Time</h4>
                  <MoreHorizontal className="w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer" />
                </div>
                <div className="h-48 flex items-end gap-2">
                  {chartData.map((data, i) => (
                    <div 
                      key={i} 
                      className="flex-1 bg-accent-1/20 hover:bg-accent-1/40 transition-all rounded-t-sm relative group/bar cursor-pointer"
                      style={{ height: `${data.height}%` }}
                    >
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 bg-black/90 text-xs px-2 py-1 rounded opacity-0 group-hover/bar:opacity-100 transition-opacity pointer-events-none whitespace-nowrap backdrop-blur-sm">
                        {data.value} reqs
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Activity */}
              <div className="bg-card rounded-xl border border-white/5 p-4 hover:border-accent-1/20 transition-all">
                <h4 className="font-medium text-sm text-text-muted mb-4">Recent Activity</h4>
                <div className="space-y-4 max-h-48 overflow-y-auto scrollbar-thin">
                  {[
                    { user: "dev@example.com", action: "Created API Key", time: "2m ago", type: "success" },
                    { user: "admin@corp.com", action: "Updated Roles", time: "15m ago", type: "info" },
                    { user: "test@user.com", action: "Failed Login", time: "1h ago", type: "error" },
                    { user: "system", action: "Token Rotation", time: "2h ago", type: "success" },
                    { user: "api@service.io", action: "Key Revoked", time: "3h ago", type: "warning" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm hover:bg-white/5 p-2 rounded-lg transition-colors cursor-pointer">
                      <div className={`mt-0.5 ${
                        item.type === 'error' ? 'text-red-500' : 
                        item.type === 'warning' ? 'text-yellow-500' : 
                        'text-accent-1'
                      }`}>
                        {item.type === 'error' ? <AlertCircle className="w-4 h-4" /> : <CheckCircle className="w-4 h-4" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-white truncate font-medium">{item.user}</div>
                        <div className="text-xs text-text-muted">{item.action}</div>
                      </div>
                      <div className="text-xs text-text-muted whitespace-nowrap">{item.time}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DashboardPreview;
