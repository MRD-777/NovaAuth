import React from 'react';
import DashboardLayout from '../components/dashboard/DashboardLayout';
import { 
  ArrowUpRight, TrendingUp, TrendingDown, Activity, Shield, Users, Zap,
  Key, Clock, Database, Globe, Lock, CheckCircle, AlertTriangle,
  BarChart3, PieChart, FileText, Settings
} from 'lucide-react';
import SEO from '../components/home/SEO';

// Simple Bar Chart
const BarChart = ({ data }) => {
  const maxValue = Math.max(...data.map(d => d.value));
  
  return (
    <div className="flex items-end justify-between gap-3 h-full px-2">
      {data.map((item, i) => (
        <div key={i} className="flex flex-col items-center gap-2 flex-1 group">
          <div className="w-full flex flex-col justify-end h-full">
            <div 
              className="w-full bg-gradient-to-t from-accent-1 to-accent-1/60 rounded-t-lg hover:from-accent-1/90 hover:to-accent-1/50 transition-all duration-300 relative overflow-hidden"
              style={{ height: `${(item.value / maxValue) * 100}%`, minHeight: '20px' }}
            >
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          </div>
          <span className="text-xs text-text-muted font-medium">{item.label}</span>
        </div>
      ))}
    </div>
  );
};

// Simple Pie Chart (CSS-based)
const SimplePieChart = ({ data }) => {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  let currentAngle = 0;

  return (
    <div className="relative w-44 h-44 mx-auto">
      <svg viewBox="0 0 100 100" className="transform -rotate-90">
        {data.map((item, i) => {
          const percentage = (item.value / total) * 100;
          const angle = (percentage / 100) * 360;
          const startAngle = currentAngle;
          currentAngle += angle;
          
          const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
          const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
          const x2 = 50 + 40 * Math.cos((currentAngle * Math.PI) / 180);
          const y2 = 50 + 40 * Math.sin((currentAngle * Math.PI) / 180);
          
          const largeArc = angle > 180 ? 1 : 0;
          
          return (
            <path
              key={i}
              d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
              fill={item.color}
              className="hover:opacity-80 transition-opacity cursor-pointer"
            />
          );
        })}
        <circle cx="50" cy="50" r="25" fill="#0A0E12" />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-bold text-white">{total}</div>
          <div className="text-xs text-text-muted">Total</div>
        </div>
      </div>
    </div>
  );
};

const DashboardPage = () => {
  const weeklyData = [
    { label: 'Mon', value: 2800 },
    { label: 'Tue', value: 3500 },
    { label: 'Wed', value: 2900 },
    { label: 'Thu', value: 4200 },
    { label: 'Fri', value: 3800 },
    { label: 'Sat', value: 2100 },
    { label: 'Sun', value: 1900 },
  ];

  const statusData = [
    { label: 'Success', value: 7524, color: '#4AB8FF' },
    { label: 'Failed', value: 1200, color: '#EF4444' },
    { label: 'Pending', value: 876, color: '#F59E0B' },
  ];

  const categoryIcons = [
    { icon: Lock, label: 'Login', count: '4.2K', active: true },
    { icon: Key, label: 'API Keys', count: '892' },
    { icon: Users, label: 'Signup', count: '1.5K' },
    { icon: Shield, label: '2FA', count: '3.1K' },
    { icon: Database, label: 'Sessions', count: '8.4K' },
    { icon: Globe, label: 'OAuth', count: '2.8K' },
  ];

  return (
    <DashboardLayout>
      <SEO title="Dashboard - NovaAuth" />
      
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-1">Dashboard</h1>
            <p className="text-text-muted">Monitor your authentication service</p>
          </div>
          <div className="flex gap-3">
            <button className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-white hover:bg-white/10 transition-colors flex items-center gap-2">
              <FileText className="w-4 h-4" />
              Export
            </button>
            <button className="px-4 py-2 bg-gradient-to-r from-accent-1 to-accent-2 rounded-xl text-sm font-bold text-white hover:opacity-90 transition-opacity flex items-center gap-2 shadow-lg shadow-accent-1/20">
              <Key className="w-4 h-4" />
              New API Key
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            { 
              title: 'Total Requests', 
              value: '2,690', 
              change: '+12.5%',
              trend: 'up',
              period: 'This Week',
              gradient: 'from-blue-500 to-blue-600',
              icon: Activity 
            },
            { 
              title: 'Active Users', 
              value: '12,450', 
              change: '+8.2%',
              trend: 'up',
              period: 'This Month',
              gradient: 'from-purple-500 to-purple-600',
              icon: Users 
            },
            { 
              title: 'API Calls', 
              value: '18,240', 
              change: '+15.3%',
              trend: 'up',
              period: 'This Week',
              gradient: 'from-cyan-500 to-cyan-600',
              icon: Zap 
            },
            { 
              title: 'Security Score', 
              value: '99.2%', 
              change: '+0.8%',
              trend: 'up',
              period: 'This Month',
              gradient: 'from-green-500 to-green-600',
              icon: Shield 
            },
          ].map((stat, i) => (
            <div 
              key={i}
              className={`bg-gradient-to-br ${stat.gradient} rounded-2xl p-6 text-white relative overflow-hidden group hover:scale-[1.02] transition-transform duration-300 shadow-lg`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-8">
                  <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                    <stat.icon className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1 bg-white/20 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold">
                    {stat.change}
                    {stat.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                  </div>
                </div>
                
                <div className="space-y-1">
                  <div className="text-3xl font-bold">{stat.value}</div>
                  <div className="text-sm opacity-90 font-medium">{stat.title}</div>
                  <div className="text-xs opacity-70">{stat.period}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Analytics Chart */}
          <div className="lg:col-span-2 bg-[#0A0E12] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-accent-1" />
                  Weekly Analytics
                </h2>
                <p className="text-sm text-text-muted">Authentication requests per day</p>
              </div>
              <div className="flex gap-2">
                <button className="px-3 py-1.5 bg-accent-1/10 border border-accent-1/20 rounded-lg text-xs font-medium text-accent-1">
                  Week
                </button>
                <button className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs font-medium text-text-muted hover:text-white transition-colors">
                  Month
                </button>
              </div>
            </div>
            
            <div className="h-64 mb-4">
              <BarChart data={weeklyData} />
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-accent-1"></div>
                <span className="text-sm text-text-muted">Total Requests</span>
              </div>
              <span className="text-sm font-bold text-white">21,100</span>
            </div>
          </div>

          {/* Status Distribution */}
          <div className="bg-[#0A0E12] border border-white/5 rounded-2xl p-6">
            <div className="mb-6">
              <h2 className="text-xl font-bold text-white mb-1 flex items-center gap-2">
                <PieChart className="w-5 h-5 text-accent-1" />
                Request Status
              </h2>
              <p className="text-sm text-text-muted">Response distribution</p>
            </div>

            <div className="mb-6">
              <SimplePieChart data={statusData} />
            </div>

            <div className="space-y-3">
              {statusData.map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-white/[0.02] rounded-xl border border-white/5 hover:bg-white/[0.04] transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                    <span className="text-sm font-medium text-white">{item.label}</span>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-white">{item.value.toLocaleString()}</div>
                    <div className="text-xs text-text-muted">
                      {Math.round((item.value / statusData.reduce((sum, d) => sum + d.value, 0)) * 100)}%
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Category Analytics */}
        <div className="bg-[#0A0E12] border border-white/5 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-accent-1" />
              Category Analytics
            </h2>
            <button className="text-sm text-accent-1 hover:text-accent-1/80 transition-colors flex items-center gap-1">
              View details
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
            {categoryIcons.map((category, i) => (
              <button
                key={i}
                className={`p-4 rounded-xl border transition-all duration-300 hover:scale-105 ${
                  category.active 
                    ? 'bg-accent-1/10 border-accent-1/30 shadow-lg shadow-accent-1/10' 
                    : 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04] hover:border-white/10'
                }`}
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 mx-auto ${
                  category.active ? 'bg-accent-1/20' : 'bg-white/5'
                }`}>
                  <category.icon className={`w-6 h-6 ${category.active ? 'text-accent-1' : 'text-text-muted'}`} />
                </div>
                <div className="text-sm font-medium text-white mb-1">{category.label}</div>
                <div className={`text-xs font-bold ${category.active ? 'text-accent-1' : 'text-text-muted'}`}>
                  {category.count}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* Recent Activity */}
          <div className="bg-[#0A0E12] border border-white/5 rounded-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Clock className="w-5 h-5 text-accent-1" />
                Recent Activity
              </h2>
            </div>
            <div className="divide-y divide-white/5">
              {[
                { icon: CheckCircle, title: 'User login successful', user: 'john@example.com', time: '2 mins ago', status: 'success' },
                { icon: Key, title: 'API key generated', user: 'Production env', time: '15 mins ago', status: 'success' },
                { icon: AlertTriangle, title: 'Failed login attempt', user: '192.168.1.1', time: '1 hour ago', status: 'warning' },
                { icon: Lock, title: 'Password reset', user: 'sarah@company.io', time: '3 hours ago', status: 'success' },
                { icon: Users, title: 'New user signup', user: 'mike@startup.com', time: '5 hours ago', status: 'success' },
              ].map((event, i) => (
                <div key={i} className="p-4 hover:bg-white/[0.02] transition-colors group cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      event.status === 'success' 
                        ? 'bg-green-500/10 text-green-400' 
                        : 'bg-yellow-500/10 text-yellow-400'
                    }`}>
                      <event.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-sm font-medium text-white group-hover:text-accent-1 transition-colors">
                          {event.title}
                        </h3>
                        <span className="text-xs text-text-muted">{event.time}</span>
                      </div>
                      <p className="text-sm text-text-muted truncate">{event.user}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* System Status */}
          <div className="bg-[#0A0E12] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Settings className="w-5 h-5 text-accent-1" />
                System Status
              </h2>
              <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 border border-green-500/20 rounded-lg">
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
                <span className="text-xs font-bold text-green-400">All Systems Operational</span>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { name: 'Authentication API', uptime: '99.99%', status: 'operational' },
                { name: 'Database Cluster', uptime: '99.98%', status: 'operational' },
                { name: 'OAuth Provider', uptime: '100%', status: 'operational' },
                { name: 'Session Manager', uptime: '99.97%', status: 'operational' },
              ].map((service, i) => (
                <div key={i} className="p-4 bg-white/[0.02] rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm font-medium text-white">{service.name}</span>
                    <span className="text-xs px-2 py-1 bg-green-500/10 text-green-400 rounded-lg font-bold border border-green-500/20">
                      {service.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-text-muted">Uptime</span>
                    <span className="text-sm font-mono font-bold text-accent-1">{service.uptime}</span>
                  </div>
                  <div className="mt-2 w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-accent-1 to-green-400 h-full rounded-full" 
                      style={{ width: service.uptime }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default DashboardPage;
