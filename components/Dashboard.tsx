import React, { useMemo } from 'react';
import { GlassCard } from './GlassCard';
import { StoredFile, FileType } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { HardDrive, Cloud, ShieldCheck, Zap } from 'lucide-react';

interface DashboardProps {
  files: StoredFile[];
}

export const Dashboard: React.FC<DashboardProps> = ({ files }) => {
  const stats = useMemo(() => {
    const totalFiles = files.length;
    const pdfCount = files.filter(f => f.type === FileType.PDF).length;
    const imgCount = files.filter(f => f.type === FileType.IMAGE).length;
    const totalSize = files.length * 2.5; // Mock calculation MB

    return { totalFiles, pdfCount, imgCount, totalSize };
  }, [files]);

  const chartData = [
    { name: 'PDF Documents', value: stats.pdfCount, color: '#60A5FA' }, // Blue 400
    { name: 'Images', value: stats.imgCount, color: '#C084FC' }, // Purple 400
    { name: 'Others', value: stats.totalFiles - stats.pdfCount - stats.imgCount, color: '#F472B6' }, // Pink 400
  ];

  return (
    <div className="space-y-8 animate-in fade-in zoom-in duration-500">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-light tracking-tight text-white">
            System <span className="font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Overview</span>
          </h2>
          <p className="text-white/40 mt-1">Real-time neural storage metrics.</p>
        </div>
        <div className="px-4 py-2 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-medium flex items-center gap-2">
           <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
          System Online
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { icon: HardDrive, label: 'Used Storage', value: `${stats.totalSize} MB`, sub: 'of 50 GB' },
          { icon: Cloud, label: 'Total Files', value: stats.totalFiles, sub: 'Synced' },
          { icon: ShieldCheck, label: 'Security Level', value: 'Titanium', sub: 'Encrypted' },
          { icon: Zap, label: 'AI Tokens', value: '420k', sub: 'Available' },
        ].map((stat, i) => (
          <GlassCard key={i} className="p-6 flex items-start justify-between" hoverEffect>
            <div>
              <p className="text-white/40 text-sm font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1 text-white">{stat.value}</h3>
              <p className="text-white/20 text-xs mt-2">{stat.sub}</p>
            </div>
            <div className="p-3 rounded-2xl bg-white/5 text-white/60 border border-white/10">
              <stat.icon size={20} />
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart */}
        <GlassCard className="lg:col-span-2 p-8 h-[400px]">
          <h3 className="text-xl font-light mb-6">Storage Distribution</h3>
          <ResponsiveContainer width="100%" height="85%">
            <PieChart>
              <Pie
                data={chartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
                stroke="none"
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} style={{ filter: 'drop-shadow(0px 0px 10px rgba(255,255,255,0.2))' }} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(0,0,0,0.8)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)', backdropFilter: 'blur(10px)' }}
                itemStyle={{ color: '#fff' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Recent Activity / Quick Actions */}
        <div className="space-y-6">
          <GlassCard className="p-6 min-h-[180px] bg-gradient-to-br from-blue-600/20 to-purple-600/20">
             <h3 className="text-lg font-medium mb-2">Gemini Analysis</h3>
             <p className="text-white/60 text-sm mb-4">Your AI assistant is ready to process new PDF uploads.</p>
             <button className="w-full py-3 rounded-xl bg-white text-black font-semibold hover:bg-blue-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.3)]">
               Start Analysis
             </button>
          </GlassCard>
          
          <GlassCard className="p-6 flex-1">
            <h3 className="text-lg font-medium mb-4">Recent Syncs</h3>
            <div className="space-y-4">
              {files.slice(0, 3).map(f => (
                <div key={f.id} className="flex items-center gap-3">
                   <div className="w-2 h-2 rounded-full bg-blue-400" />
                   <span className="text-sm text-white/80 truncate">{f.name}</span>
                   <span className="ml-auto text-xs text-white/40">{f.size}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
};