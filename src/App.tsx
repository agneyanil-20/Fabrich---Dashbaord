import React, { useState } from 'react';
import { 
  LayoutGrid, 
  Settings, 
  ChevronRight, 
  ChevronDown,
  MoreVertical,
  Filter,
  Power,
  TrendingUp,
  Users,
  Target,
  MapPin,
  ShoppingBag,
  DollarSign,
  Calendar
} from 'lucide-react';
import { 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import { mockDashboardData } from './mockData';

const Sidebar = () => (
  <aside className="hidden md:flex w-20 h-screen sticky top-0 bg-white border-r border-[#E8E2D9]/50 flex-col items-center py-8 gap-8">
    <div className="w-10 h-10 bg-black rounded-2xl flex items-center justify-center text-white font-bold text-xl">
      L
    </div>
    <nav className="flex flex-col gap-4 flex-1">
      <button className="sidebar-icon active" title="Dashboard"><LayoutGrid className="w-5 h-5" /></button>
      <button className="sidebar-icon" title="Settings"><Settings className="w-5 h-5" /></button>
    </nav>
    <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-md">
      <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
    </div>
  </aside>
);

const MobileNav = () => (
  <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-[#E8E2D9]/50 px-6 py-4 flex justify-around items-center z-50">
    <button className="sidebar-icon active"><LayoutGrid className="w-5 h-5" /></button>
    <button className="sidebar-icon"><Settings className="w-5 h-5" /></button>
    <div className="w-8 h-8 rounded-full overflow-hidden border border-[#E8E2D9]">
      <img src="https://picsum.photos/seed/user/100/100" alt="User" referrerPolicy="no-referrer" />
    </div>
  </nav>
);

const StatusPill = ({ icon: Icon, label, value, active = false, onClick }: { icon?: any, label: string, value: string, active?: boolean, onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className={`pill transition-all duration-300 ${active ? 'bg-white text-black shadow-sm' : 'bg-white/20 text-white backdrop-blur-md hover:bg-white/30'}`}
  >
    {Icon && <Icon className="w-3 h-3" />}
    <span className="opacity-70">{label}</span>
    <span className="font-bold">{value}</span>
  </button>
);

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white p-4 rounded-2xl border border-[#E8E2D9] shadow-xl">
        <p className="text-[10px] font-bold text-[#A39684] uppercase mb-2 tracking-widest">{label}</p>
        {payload.map((entry: any, index: number) => (
          <div key={index} className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
            <span className="text-xs font-bold text-[#2C2924]">{entry.name}:</span>
            <span className="text-xs text-[#5C5449]">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

export default function App() {
  const data = mockDashboardData;
  const [timeRange, setTimeRange] = useState<'month' | 'cumulative'>('month');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All Platforms');

  const getMetric = (metric: { current: number; cumulative: number }) => 
    timeRange === 'month' ? metric.current : metric.cumulative;

  const chartData = timeRange === 'month' 
    ? data.timeSeries 
    : data.timeSeries.reduce((acc: any[], curr, i) => {
        const prev = acc[i - 1] || { views: 0, leads: 0 };
        acc.push({
          ...curr,
          views: prev.views + curr.views,
          leads: prev.leads + curr.leads
        });
        return acc;
      }, []);

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#F2F2F2]">
      <Sidebar />
      <MobileNav />
      
      <main className="flex-1 p-4 md:p-8 max-w-[1600px] mx-auto space-y-6 md:space-y-8 pb-24 md:pb-8">
        
        {/* Top Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          
          {/* Hero Section (Top Left) */}
          <div className="col-span-12 lg:col-span-8 relative h-[300px] md:h-[450px] rounded-3xl md:rounded-[2.5rem] overflow-hidden shadow-2xl group">
            <img 
              src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=1200&q=80" 
              alt="Interior" 
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Status Bar */}
            <div className="absolute top-4 md:top-6 left-4 md:left-6 right-4 md:right-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex gap-2">
                <StatusPill label="Live" value="" active />
                <div className="relative group/dropdown">
                  <button 
                    className="pill bg-white/20 text-white backdrop-blur-md hover:bg-white/30 flex items-center gap-2"
                  >
                    <Filter className="w-3 h-3" />
                    <span className="opacity-70">Platform</span>
                    <span className="font-bold">{selectedPlatform}</span>
                    <ChevronDown className="w-3 h-3" />
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-2xl shadow-xl border border-[#E8E2D9] opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all z-50 overflow-hidden">
                    {['All Platforms', 'Instagram', 'Facebook', 'Meta Ads'].map((p) => (
                      <button 
                        key={p}
                        onClick={() => setSelectedPlatform(p)}
                        className="w-full px-4 py-3 text-left text-xs font-bold hover:bg-[#F5F2ED] transition-colors border-b border-[#E8E2D9] last:border-0"
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <StatusPill 
                  label="Range" 
                  value={timeRange === 'month' ? 'Past Month' : 'Cumulative'} 
                  onClick={() => setTimeRange(timeRange === 'month' ? 'cumulative' : 'month')}
                />
                <StatusPill label="Spend" value={`₹${(getMetric({ current: data.metaAds.totalSpend, cumulative: data.metaAds.totalSpend * 3 }) / 1000).toFixed(0)}k`} />
                <StatusPill label="Leads" value={getMetric(data.conversions.leads).toString()} />
                <StatusPill label="ROI" value={`${data.conversions.roi}x`} />
              </div>
            </div>

            {/* Content Overlay */}
            <div className="absolute bottom-6 md:bottom-10 left-6 md:left-10 right-6 md:right-10 max-w-lg">
              <h2 className="text-2xl md:text-4xl font-display font-bold text-white mb-2 md:mb-4 leading-tight">
                Premium Collection Strategy
              </h2>
              <p className="text-white/80 text-[10px] md:text-sm leading-relaxed font-medium line-clamp-2 md:line-clamp-none">
                {data.workSummary}
              </p>
            </div>
          </div>

          {/* Platforms List (Top Right) */}
          <div className="col-span-12 lg:col-span-4 soft-card p-6 md:p-8 flex flex-col">
            <div className="flex justify-between items-center mb-6 md:mb-8">
              <div>
                <h3 className="text-lg font-bold">Platforms</h3>
                <p className="text-[10px] text-[#A39684] font-bold uppercase">{timeRange === 'month' ? 'Past Month' : 'Cumulative'}</p>
              </div>
              <div className="flex gap-2">
                <button className="p-2 hover:bg-[#F5F2ED] rounded-xl transition-colors"><Filter className="w-4 h-4 text-[#A39684]" /></button>
                <button className="p-2 hover:bg-[#F5F2ED] rounded-xl transition-colors"><MoreVertical className="w-4 h-4 text-[#A39684]" /></button>
              </div>
            </div>
            
            <div className="space-y-3 md:space-y-4 flex-1">
              {[
                { name: 'Instagram', count: getMetric(data.instagram.followers), icon: TrendingUp, color: 'from-[#F58529] to-[#DD2A7B]', active: true },
                { name: 'Facebook', count: getMetric(data.facebook.followers), icon: Users, color: 'from-[#1877F2] to-[#0D65D9]' },
                { name: 'Meta Ads', count: data.metaAds.campaigns.length, icon: Target, color: 'from-[#2C2924] to-[#5C5449]' },
                { name: 'Conversions', count: getMetric(data.conversions.sales), icon: ShoppingBag, color: 'from-[#8C7E6A] to-[#A39684]' },
              ].map((platform, i) => (
                <div 
                  key={i} 
                  className={`flex items-center justify-between p-4 rounded-2xl transition-all duration-300 cursor-pointer ${platform.active ? 'bg-[#F5F2ED] shadow-sm' : 'hover:bg-[#F5F2ED]/50'}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${platform.color} flex items-center justify-center text-white`}>
                      <platform.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold">{platform.name}</p>
                      <p className="text-[11px] text-[#A39684]">{platform.count} {platform.name === 'Meta Ads' ? 'campaigns' : 'metrics'}</p>
                    </div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${platform.active ? 'text-black' : 'text-[#A39684]'}`} />
                </div>
              ))}
            </div>

            <button className="mt-8 w-full py-4 bg-black text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:bg-zinc-800 transition-all">
              <Calendar className="w-4 h-4" /> SCHEDULE REVIEW
            </button>
          </div>

        </div>

        {/* Social Performance Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          {/* Instagram Card */}
          <div className="col-span-12 md:col-span-6 soft-card p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  Instagram <ChevronRight className="w-4 h-4 text-[#A39684]" />
                </h3>
                <p className="text-xs text-[#A39684]">Organic Growth & Engagement • <span className="text-black font-bold uppercase">{timeRange === 'month' ? 'Past Month' : 'Cumulative'}</span></p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-tr from-[#F58529] to-[#DD2A7B] rounded-full flex items-center justify-center text-white">
                <TrendingUp className="w-5 h-5" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Followers</p>
                <p className="text-lg font-bold">{getMetric(data.instagram.followers).toLocaleString()}</p>
              </div>
              <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Views</p>
                <p className="text-lg font-bold">{(getMetric(data.instagram.organicViews) / 1000).toFixed(1)}k</p>
              </div>
              <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Eng. Rate</p>
                <p className="text-lg font-bold">{getMetric(data.instagram.engagementRate)}%</p>
              </div>
            </div>
          </div>

          {/* Facebook Card */}
          <div className="col-span-12 md:col-span-6 soft-card p-6 md:p-8 space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  Facebook <ChevronRight className="w-4 h-4 text-[#A39684]" />
                </h3>
                <p className="text-xs text-[#A39684]">Community Reach • <span className="text-black font-bold uppercase">{timeRange === 'month' ? 'Past Month' : 'Cumulative'}</span></p>
              </div>
              <div className="w-10 h-10 bg-gradient-to-tr from-[#1877F2] to-[#0D65D9] rounded-full flex items-center justify-center text-white">
                <Users className="w-5 h-5" />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Followers</p>
                <p className="text-lg font-bold">{getMetric(data.facebook.followers).toLocaleString()}</p>
              </div>
              <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Views</p>
                <p className="text-lg font-bold">{(getMetric(data.facebook.organicViews) / 1000).toFixed(1)}k</p>
              </div>
              <div className="bg-[#F5F2ED] p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Eng. Rate</p>
                <p className="text-lg font-bold">{getMetric(data.facebook.engagementRate)}%</p>
              </div>
            </div>
          </div>
        </div>

        {/* Middle Grid - Performance Trends */}
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          <div className="col-span-12 soft-card p-6 md:p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
              <div>
                <h3 className="text-lg font-bold">Performance Trends</h3>
                <p className="text-xs text-[#A39684]">Organic Views & Lead Generation</p>
              </div>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#2C2924]" />
                  <span className="text-[10px] font-bold text-[#A39684] uppercase">Views</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#8C7E6A]" />
                  <span className="text-[10px] font-bold text-[#A39684] uppercase">Leads</span>
                </div>
              </div>
            </div>
            <div className="h-[250px] md:h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                  <defs>
                    <linearGradient id="colorViews" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2C2924" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#2C2924" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#8C7E6A" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#8C7E6A" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8E2D9" />
                  <XAxis 
                    dataKey="date" 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#A39684', fontSize: 10, fontWeight: 600 }}
                    dy={10}
                  />
                  <YAxis 
                    axisLine={false} 
                    tickLine={false} 
                    tick={{ fill: '#A39684', fontSize: 10, fontWeight: 600 }}
                  />
                  <Tooltip content={<CustomTooltip />} />
                  <Area 
                    type="monotone" 
                    dataKey="views" 
                    name="Organic Views"
                    stroke="#2C2924" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorViews)" 
                  />
                  <Area 
                    type="monotone" 
                    dataKey="leads" 
                    name="Leads"
                    stroke="#8C7E6A" 
                    strokeWidth={3}
                    fillOpacity={1} 
                    fill="url(#colorLeads)" 
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Bottom Grid */}
        <div className="grid grid-cols-12 gap-4 md:gap-8">
          
          {/* Meta Ads Card (Bottom Left) */}
          <div className="col-span-12 lg:col-span-5 soft-card p-6 md:p-8 space-y-6 md:space-y-8">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  Meta Ads <ChevronRight className="w-4 h-4 text-[#A39684]" />
                </h3>
                <p className="text-xs text-[#A39684]">Campaign Performance • <span className="text-black font-bold uppercase">{timeRange === 'month' ? 'Past Month' : 'Cumulative'}</span></p>
              </div>
              <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center text-white">
                <Power className="w-4 h-4" />
              </div>
            </div>

            <div className="flex justify-center py-2 md:py-4">
              <div className="relative w-40 h-40 md:w-48 md:h-48">
                <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
                  <span className="text-2xl md:text-3xl font-bold">₹{(data.metaAds.campaigns.reduce((acc, c) => acc + getMetric(c.spend), 0) / 1000).toFixed(0)}k</span>
                  <span className="text-[10px] text-[#A39684] uppercase font-bold tracking-widest">Budget</span>
                </div>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={data.metaAds.campaigns}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={75}
                      paddingAngle={8}
                      dataKey={timeRange === 'month' ? 'spend.current' : 'spend.cumulative'}
                      stroke="none"
                    >
                      {data.metaAds.campaigns.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={['#2C2924', '#8C7E6A', '#A39684'][index % 3]} />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2 md:gap-4">
              <div className="bg-[#F5F2ED] p-3 md:p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default group">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Reach</p>
                <p className="text-xs md:text-sm font-bold">
                  {(data.metaAds.campaigns.reduce((acc, c) => acc + getMetric(c.reach), 0) / 1000).toFixed(0)}k
                </p>
              </div>
              <div className="bg-[#F5F2ED] p-3 md:p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default group">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Avg CPM</p>
                <p className="text-xs md:text-sm font-bold">
                  ₹{(data.metaAds.campaigns.reduce((acc, c) => acc + getMetric(c.cpm), 0) / data.metaAds.campaigns.length).toFixed(0)}
                </p>
              </div>
              <div className="bg-[#F5F2ED] p-3 md:p-4 rounded-2xl text-center hover:bg-[#E8E2D9] transition-colors cursor-default group">
                <p className="text-[10px] text-[#A39684] font-bold uppercase mb-1">Leads</p>
                <p className="text-xs md:text-sm font-bold">{getMetric(data.conversions.leads)}</p>
              </div>
            </div>

            {/* Detailed Campaign Breakdown */}
            <div className="space-y-4 pt-4 border-t border-[#E8E2D9]">
              <h4 className="text-[10px] font-bold text-[#A39684] uppercase tracking-widest">Campaign Breakdown</h4>
              <div className="space-y-3">
                {data.metaAds.campaigns.map((campaign, idx) => (
                  <div key={idx} className="bg-[#F5F2ED]/50 p-4 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-bold">{campaign.name}</span>
                      <span className="text-xs font-bold text-[#8C7E6A]">₹{(getMetric(campaign.spend) / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1">
                      <div className="text-center">
                        <p className="text-[7px] text-[#A39684] font-bold uppercase">Impr.</p>
                        <p className="text-[9px] font-bold">{(getMetric(campaign.impressions) / 1000).toFixed(0)}k</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[7px] text-[#A39684] font-bold uppercase">Reach</p>
                        <p className="text-[9px] font-bold">{(getMetric(campaign.reach) / 1000).toFixed(0)}k</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[7px] text-[#A39684] font-bold uppercase">CPM</p>
                        <p className="text-[9px] font-bold">₹{getMetric(campaign.cpm)}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[7px] text-[#A39684] font-bold uppercase">CPR</p>
                        <p className="text-[9px] font-bold">₹{getMetric(campaign.cpr)}</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[7px] text-[#A39684] font-bold uppercase">Leads</p>
                        <p className="text-[9px] font-bold">{getMetric(campaign.leads)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Districts Card (Bottom Middle) */}
          <div className="col-span-12 lg:col-span-3 soft-card p-6 md:p-8 flex flex-col bg-[#A39684]/10">
            <div className="flex justify-between items-start mb-6 md:mb-8">
              <div>
                <h3 className="text-lg font-bold flex items-center gap-2">
                  Districts <ChevronRight className="w-4 h-4 text-[#A39684]" />
                </h3>
                <p className="text-xs text-[#A39684]">Target Performance • <span className="text-black font-bold uppercase">{timeRange === 'month' ? 'Past Month' : 'Cumulative'}</span></p>
              </div>
              <button className="p-2 hover:bg-white/50 rounded-xl transition-colors"><MoreVertical className="w-4 h-4 text-[#A39684]" /></button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center space-y-6 md:space-y-8">
              <div className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full flex items-center justify-center shadow-xl relative group cursor-pointer">
                <MapPin className="w-8 h-8 md:w-10 md:h-10 text-[#2C2924] group-hover:scale-110 transition-transform" />
                <div className="absolute -bottom-2 bg-black text-white text-[10px] px-2 py-1 rounded-full font-bold whitespace-nowrap">
                  3 LOCATIONS
                </div>
              </div>
              
              <div className="w-full space-y-4">
                {data.metaAds.districts.map((district, i) => (
                  <div key={i} className="bg-white/50 p-4 rounded-2xl space-y-3 hover:bg-white transition-colors cursor-default">
                    <div className="flex justify-between items-center">
                      <span className="text-xs font-bold">{district.name.split(' ')[0]}</span>
                      <span className="text-xs font-bold text-[#8C7E6A]">₹{(getMetric(district.spend) / 1000).toFixed(1)}k</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 border-t border-[#E8E2D9]/30 pt-2">
                      <div className="text-center">
                        <p className="text-[8px] text-[#A39684] font-bold uppercase">Reach</p>
                        <p className="text-[10px] font-bold">{(getMetric(district.reach) / 1000).toFixed(0)}k</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[8px] text-[#A39684] font-bold uppercase">Impr.</p>
                        <p className="text-[10px] font-bold">{(getMetric(district.impressions) / 1000).toFixed(0)}k</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[8px] text-[#A39684] font-bold uppercase">Leads</p>
                        <p className="text-[10px] font-bold">{getMetric(district.leads)}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 md:mt-8 flex items-center justify-between bg-white p-4 rounded-2xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-[#F5F2ED] rounded-full flex items-center justify-center">
                  <Target className="w-4 h-4 text-[#8C7E6A]" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-[#A39684]">TOTAL REACH</p>
                  <p className="text-sm font-bold">{(data.metaAds.districts.reduce((acc, d) => acc + getMetric(d.reach), 0)).toLocaleString()}</p>
                </div>
              </div>
              <div className="w-12 h-6 bg-[#F5F2ED] rounded-full flex items-center px-1">
                <div className="w-4 h-4 bg-white rounded-full shadow-sm ml-auto" />
              </div>
            </div>
          </div>

          {/* ROI/Conversions Card (Bottom Right) */}
          <div className="col-span-12 lg:col-span-4 soft-card p-6 md:p-8 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold">ROI & Conversions</h3>
                <p className="text-xs text-[#A39684]">Verified by Lakshmi • <span className="text-black font-bold uppercase">{timeRange === 'month' ? 'Past Month' : 'Cumulative'}</span></p>
              </div>
              <button className="p-2 hover:bg-[#F5F2ED] rounded-xl transition-colors"><MoreVertical className="w-4 h-4 text-[#A39684]" /></button>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative w-40 h-40 md:w-48 md:h-48 flex items-center justify-center">
                <div className="absolute inset-0 border-[10px] md:border-[12px] border-[#F5F2ED] rounded-full" />
                <div className="absolute inset-0 border-[10px] md:border-[12px] border-black rounded-full" style={{ clipPath: 'polygon(50% 50%, 50% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 50%)' }} />
                <div className="text-center">
                  <p className="text-[10px] text-[#A39684] font-bold uppercase tracking-widest">ROI</p>
                  <p className="text-3xl md:text-4xl font-display font-bold">{data.conversions.roi}x</p>
                </div>
              </div>
              
              <div className="w-full mt-6 md:mt-8 grid grid-cols-2 gap-3 md:gap-4">
                <div className="flex items-center gap-3 p-3 bg-[#F5F2ED] rounded-2xl hover:bg-[#E8E2D9] transition-colors cursor-default">
                  <ShoppingBag className="w-4 h-4 text-[#8C7E6A]" />
                  <div>
                    <p className="text-[10px] font-bold text-[#A39684]">VISITS</p>
                    <p className="text-sm font-bold">{getMetric(data.conversions.shopVisits)}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-3 bg-[#F5F2ED] rounded-2xl hover:bg-[#E8E2D9] transition-colors cursor-default">
                  <DollarSign className="w-4 h-4 text-[#8C7E6A]" />
                  <div>
                    <p className="text-[10px] font-bold text-[#A39684]">SALES</p>
                    <p className="text-sm font-bold">{getMetric(data.conversions.sales)}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Deliverables Footer */}
        <div className="glass-card p-6 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-bold">Total Quote</p>
              <p className="text-xs text-[#A39684]">Includes Customized Monthly Reporting (+₹5k)</p>
            </div>
          </div>
          <div className="flex items-center gap-8">
            <div className="text-right">
              <p className="text-2xl font-bold">₹30,000</p>
              <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-widest">Approved</p>
            </div>
            <button className="px-8 py-4 bg-black text-white rounded-2xl font-bold hover:bg-zinc-800 transition-all active:scale-95">
              DOWNLOAD REPORT
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
