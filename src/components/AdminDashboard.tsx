import React from 'react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  LayoutGrid, 
  ParkingCircle, 
  ArrowLeftRight, 
  ClipboardList, 
  TrendingUp, 
  LogIn, 
  LogOut, 
  AlertCircle,
  PlusCircle,
  CheckSquare,
  History,
  ShieldAlert,
  PieChart,
  HelpCircle,
  Clock
} from 'lucide-react';
import { motion } from 'motion/react';
import { cn } from '../lib/utils';

const trafficData = [
  { time: '00:00', inbound: 10, outbound: 5 },
  { time: '04:00', inbound: 5, outbound: 8 },
  { time: '08:00', inbound: 120, outbound: 40 },
  { time: '12:00', inbound: 80, outbound: 95 },
  { time: '16:00', inbound: 110, outbound: 70 },
  { time: '20:00', inbound: 45, outbound: 85 },
  { time: '23:59', inbound: 15, outbound: 20 },
];

export const AdminDashboard: React.FC = () => {
  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto w-full">
      {/* Top Display - Integrated into Header in App.tsx, but can add extra context here */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-primary/5 p-6 rounded-2xl border border-primary/10">
        <div>
          <h2 className="text-2xl font-black text-primary tracking-tight">数字化管理看板</h2>
          <p className="text-sm text-on-surface-variant mt-1">系统状态：<span className="text-emerald-600 font-bold">运行中</span></p>
        </div>
        <div className="flex gap-4">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-outline-variant/10 flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Clock size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-outline uppercase">最后更新</p>
              <p className="text-sm font-black text-on-surface">
                {new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' })}
              </p>
            </div>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-outline-variant/10 flex items-center gap-3">
            <div className="p-2 bg-emerald-100 rounded-lg text-emerald-600">
              <ParkingCircle size={20} />
            </div>
            <div>
              <p className="text-[10px] font-bold text-outline uppercase">全校余位</p>
              <p className="text-sm font-black text-on-surface">1,245</p>
            </div>
          </div>
        </div>
      </div>

      {/* Central Dashboard: Four Large Data Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[
          { label: '总车位数', value: '3,500', sub: '固定 3200 / 临时 300', icon: LayoutGrid, color: 'text-primary', bg: 'bg-primary/5' },
          { label: '可用车位', value: '1,245', sub: '实时空余率 35.6%', icon: ParkingCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: true },
          { label: '今日通行量', value: '2,184', sub: '入校 1102 / 出校 1082', icon: ArrowLeftRight, color: 'text-secondary', bg: 'bg-secondary/10' },
          { label: '待处理审批', value: '18', sub: '紧急待办 5 件', icon: ClipboardList, color: 'text-error', bg: 'bg-error/10', alert: true },
        ].map((metric, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={cn(
              "bg-surface-container-lowest p-6 rounded-2xl shadow-sm border border-outline-variant/5 flex flex-col justify-between group hover:shadow-md transition-all",
              metric.alert && "border-l-4 border-error"
            )}
          >
            <div className="flex justify-between items-start">
              <span className="text-xs font-bold text-on-surface-variant tracking-widest uppercase">{metric.label}</span>
              <div className={cn("p-2.5 rounded-xl transition-transform group-hover:scale-110", metric.bg)}>
                <metric.icon size={24} className={metric.color} />
              </div>
            </div>
            <div className="mt-6">
              <p className={cn("text-4xl font-black tracking-tighter", metric.color)}>{metric.value}</p>
              <div className="flex items-center gap-1.5 mt-2">
                {metric.trend && <TrendingUp size={14} className={metric.color} />}
                <span className={cn("text-xs font-bold", metric.trend ? metric.color : "text-on-surface-variant")}>{metric.sub}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </section>

      {/* Bottom Chart: Line Chart of Campus Traffic */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 bg-surface-container-lowest rounded-2xl p-8 shadow-sm border border-outline-variant/5">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="text-xl font-black text-primary tracking-tight">24小时出入校流量分析</h3>
              <p className="text-xs text-on-surface-variant mt-1">实时监测全校各出入口通行压力</p>
            </div>
          </div>
          
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trafficData}>
                <defs>
                  <linearGradient id="colorIn" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#002449" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#002449" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorOut" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#88a4d2" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#88a4d2" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#eceef1" />
                <XAxis 
                  dataKey="time" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#74777f', fontWeight: 600 }} 
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#74777f', fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', padding: '12px' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="inbound" 
                  name="入校"
                  stroke="#002449" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorIn)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="outbound" 
                  name="出校"
                  stroke="#88a4d2" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorOut)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="bg-surface-container-lowest rounded-2xl p-6 shadow-sm border border-outline-variant/5 flex flex-col">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-md font-black text-primary tracking-tight">最新通行动态</h3>
            <button className="text-[10px] font-bold text-primary hover:underline">查看全部</button>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto pr-2 custom-scrollbar">
            {[
              { plate: '粤A·88888', time: '14:30', desc: '校内人员 - 东门主入口', icon: LogIn, color: 'text-emerald-600', bg: 'bg-emerald-50', alert: false },
              { plate: '粤B·12345', time: '14:28', desc: '访客 - 西门出口', icon: LogOut, color: 'text-primary', bg: 'bg-primary/5', alert: false },
              { plate: '粤C·67890', time: '14:25', desc: '外部 - 北门入口', icon: LogIn, color: 'text-emerald-600', bg: 'bg-emerald-50', alert: true },
              { plate: '粤A·99999', time: '14:20', desc: '校内人员 - 东门出口', icon: LogOut, color: 'text-primary', bg: 'bg-primary/5', alert: false },
            ].map((log, i) => (
              <div key={i} className={cn("flex gap-4 p-3 hover:bg-surface-container-low rounded-xl transition-all cursor-pointer group", log.alert && "bg-error/5")}>
                <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform group-hover:scale-110", log.bg)}>
                  <log.icon size={20} className={log.color} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between">
                    <p className="text-sm font-black text-on-surface">{log.plate}</p>
                    <span className="text-[10px] font-bold text-outline">{log.time}</span>
                  </div>
                  <p className={cn("text-[11px] font-medium mt-0.5", log.alert ? "text-error" : "text-on-surface-variant")}>{log.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
