import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Key, Users, Settings, FileText,
  Search, Menu, ChevronRight, Plus, BarChart3, Shield,
  Sun, Moon, Bell
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, path, active, badge }) => (
  <Link 
    to={path}
    className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group relative ${
      active 
        ? 'bg-black text-white font-medium' 
        : 'text-text-muted hover:text-white hover:bg-white/5'
    }`}
  >
    <Icon className={`w-5 h-5 transition-colors ${active ? 'text-white' : 'group-hover:text-white'}`} />
    <span className="text-sm">{label}</span>
    {badge && (
      <span className="ml-auto text-xs font-medium px-2 py-0.5 bg-white/10 rounded-full">
        {badge}
      </span>
    )}
  </Link>
);

const ProjectItem = ({ color, label, path }) => {
  const location = useLocation();
  const active = location.pathname === path;
  
  return (
    <Link
      to={path}
      className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 group ${
        active ? 'bg-white/5' : 'hover:bg-white/5'
      }`}
    >
      <div 
        className={`w-2 h-2 rounded-full transition-all ${active ? 'scale-125' : ''}`}
        style={{ backgroundColor: color }}
      ></div>
      <span className={`text-sm flex-1 ${active ? 'text-white font-medium' : 'text-text-muted group-hover:text-white'}`}>
        {label}
      </span>
      <ChevronRight className={`w-4 h-4 text-text-muted opacity-0 group-hover:opacity-100 transition-opacity ${active ? 'opacity-100' : ''}`} />
    </Link>
  );
};

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const location = useLocation();

  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
    { icon: BarChart3, label: 'Analytics', path: '/dashboard/analytics', badge: 'New' },
    { icon: Key, label: 'API Keys', path: '/dashboard/keys', badge: '3' },
    { icon: FileText, label: 'Logs', path: '/dashboard/logs' },
    { icon: Users, label: 'Users', path: '/dashboard/users' },
  ];

  const projects = [
    { color: '#A78BFA', label: 'Production API', path: '/dashboard/projects/production' },
    { color: '#60A5FA', label: 'Dev Environment', path: '/dashboard/projects/dev' },
    { color: '#34D399', label: 'Testing Suite', path: '/dashboard/projects/testing' },
    { color: '#F472B6', label: 'Staging Server', path: '/dashboard/projects/staging' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] text-white flex font-sans">
      
      {/* Sidebar */}
      <aside 
        className={`fixed lg:static inset-y-0 left-0 z-40 bg-[#0A0E12] border-r border-white/5 flex flex-col transition-all duration-300 ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        } ${isCollapsed ? 'w-[72px]' : 'w-[280px]'}`}
      >
        <div className="h-full flex flex-col">
          
          {/* Header */}
          <div className={`h-16 flex items-center border-b border-white/5 px-4 ${isCollapsed ? 'justify-center' : 'justify-between'}`}>
            {!isCollapsed && (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center shadow-lg shadow-accent-1/20">
                  <Shield className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white">NovaAuth</span>
              </div>
            )}
            <button 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 hover:bg-white/5 rounded-lg transition-colors hidden lg:block"
            >
              <Menu className="w-5 h-5 text-text-muted" />
            </button>
          </div>

          {/* Navigation */}
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            
            {/* Main Navigation */}
            <div className="space-y-1">
              {!isCollapsed && (
                <div className="text-xs font-bold text-text-muted uppercase tracking-wider mb-3 px-3">
                  Navigation
                </div>
              )}
              {navItems.map((item) => (
                isCollapsed ? (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center justify-center p-3 rounded-lg transition-all duration-200 relative group ${
                      location.pathname === item.path
                        ? 'bg-black text-white'
                        : 'text-text-muted hover:text-white hover:bg-white/5'
                    }`}
                    title={item.label}
                  >
                    <item.icon className="w-5 h-5" />
                    {item.badge && (
                      <div className="absolute top-1 right-1 w-2 h-2 bg-accent-1 rounded-full"></div>
                    )}
                  </Link>
                ) : (
                  <SidebarItem 
                    key={item.path} 
                    {...item} 
                    active={location.pathname === item.path} 
                  />
                )
              ))}
            </div>

            {/* Projects Section */}
            {!isCollapsed && (
              <div className="space-y-2">
                <div className="flex items-center justify-between px-3 mb-3">
                  <span className="text-xs font-bold text-text-muted uppercase tracking-wider">
                    Projects
                  </span>
                  <button className="p-1 hover:bg-white/5 rounded transition-colors text-text-muted hover:text-white">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="space-y-1">
                  {projects.map((project, i) => (
                    <ProjectItem key={i} {...project} />
                  ))}
                </div>
              </div>
            )}

            {/* Settings (Bottom of collapsed) */}
            {isCollapsed && (
              <div className="space-y-1 pt-4 border-t border-white/5">
                <Link
                  to="/dashboard/settings"
                  className="flex items-center justify-center p-3 rounded-lg text-text-muted hover:text-white hover:bg-white/5 transition-all"
                  title="Settings"
                >
                  <Settings className="w-5 h-5" />
                </Link>
              </div>
            )}
          </div>

          {/* Footer Section */}
          <div className={`border-t border-white/5 p-4 space-y-3 ${isCollapsed ? 'items-center' : ''}`}>
            
            {/* Theme Toggle */}
            <div className={`flex items-center ${isCollapsed ? 'justify-center' : 'justify-between'} px-2`}>
              {!isCollapsed && (
                <span className="text-xs font-medium text-text-muted">Theme</span>
              )}
              <button 
                onClick={() => setIsDarkMode(!isDarkMode)}
                className={`flex items-center gap-2 ${isCollapsed ? 'p-2' : 'px-3 py-1.5'} bg-white/5 hover:bg-white/10 rounded-lg transition-colors`}
              >
                {isDarkMode ? (
                  <Moon className="w-4 h-4 text-accent-1" />
                ) : (
                  <Sun className="w-4 h-4 text-yellow-400" />
                )}
                {!isCollapsed && (
                  <span className="text-xs font-medium text-white">
                    {isDarkMode ? 'Dark' : 'Light'}
                  </span>
                )}
              </button>
            </div>

            {/* User Profile */}
            {!isCollapsed && (
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 cursor-pointer transition-colors border border-white/5">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center font-bold text-sm shadow-lg shadow-accent-1/20">
                  JW
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-white text-sm truncate">Jenny Wilson</div>
                  <div className="text-xs text-text-muted truncate">jenny@novaauth.com</div>
                </div>
                <ChevronRight className="w-4 h-4 text-text-muted" />
              </div>
            )}

            {/* Collapsed User Avatar */}
            {isCollapsed && (
              <div className="flex justify-center">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-accent-1 to-accent-2 flex items-center justify-center font-bold text-sm shadow-lg shadow-accent-1/20 cursor-pointer hover:scale-110 transition-transform">
                  JW
                </div>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
        
        {/* Top Header */}
        <header className="h-16 flex items-center justify-between px-6 bg-[#050505] border-b border-white/5 z-30">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="lg:hidden p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            
            {/* Search */}
            <div className="relative hidden md:flex items-center">
              <Search className="absolute left-3 w-4 h-4 text-text-muted" />
              <input 
                type="text" 
                placeholder="Search..." 
                className="bg-[#0A0E12] border border-white/5 rounded-lg py-2 pl-10 pr-4 text-sm text-white placeholder-text-muted focus:outline-none focus:border-accent-1/30 w-80 transition-colors"
              />
              <div className="absolute right-3 text-xs text-text-muted font-mono">
                ⌘K
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent-1 rounded-full"></span>
            </button>
            <button className="p-2 text-text-muted hover:text-white hover:bg-white/5 rounded-lg transition-colors">
              <Settings className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>

      {/* Mobile Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}
    </div>
  );
};

export default DashboardLayout;
