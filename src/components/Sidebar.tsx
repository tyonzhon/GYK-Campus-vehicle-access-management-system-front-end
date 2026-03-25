import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  Car, 
  FileCheck, 
  ParkingCircle, 
  Database, 
  Wrench,
  Monitor,
  Lock,
  History,
  AlertTriangle,
  Bell,
  Home,
  UserPlus,
  MapPin,
  Settings,
  ShieldCheck,
  School,
  LogOut,
  MessageSquare
} from 'lucide-react';
import { cn } from '../lib/utils';

export type Role = 'faculty' | 'admin' | 'security' | 'visitor';

interface SidebarProps {
  activeRole: Role;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeRole, activeTab, setActiveTab, onLogout }) => {
  const adminModules = [
    { id: 'dashboard', label: '控制台', icon: LayoutDashboard },
    { id: 'users', label: '用户权限', icon: Users },
    { id: 'vehicles', label: '车辆档案', icon: Car },
    { id: 'approval', label: '审批中心', icon: FileCheck },
    { id: 'parking', label: '车位管理', icon: ParkingCircle },
    { id: 'data', label: '出入数据', icon: Database },
    { id: 'feedback', label: '用户反馈', icon: MessageSquare },
    { id: 'maintenance', label: '系统维护', icon: Wrench },
  ];

  const securityModules = [
    { id: 'monitor', label: '监控工作台', icon: Monitor },
    { id: 'gate', label: '出入控制', icon: Lock },
    { id: 'history', label: '记录查询', icon: History },
    { id: 'alerts', label: '预警处理', icon: AlertTriangle },
    { id: 'notifications', label: '通知中心', icon: Bell },
  ];

  const facultyModules = [
    { id: 'workbench', label: '个人工作台', icon: Home },
    { id: 'vehicles', label: '车辆管理', icon: Car },
    { id: 'parking', label: '停车服务', icon: ParkingCircle },
    { id: 'visitor', label: '访客预约', icon: UserPlus },
    { id: 'tracking', label: '通行追踪', icon: MapPin },
    { id: 'settings', label: '账号设置', icon: Settings },
  ];

  const currentModules = activeRole === 'admin' ? adminModules : activeRole === 'security' ? securityModules : facultyModules;

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 overflow-y-auto bg-surface-container flex flex-col p-4 gap-2 z-40 border-r border-outline-variant/10">
      <div className="mb-6 px-2">
        <h1 className="text-xl font-black text-primary tracking-tight">广应科大学</h1>
        <p className="text-xs font-medium text-on-surface-variant">智慧校园管理系统</p>
      </div>

      <div className="px-4 py-3 mb-4 mx-2 bg-primary-container/30 rounded-xl border border-primary/10 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center font-bold shadow-sm">
          {activeRole === 'admin' ? 'A' : activeRole === 'security' ? 'S' : '张'}
        </div>
        <div>
          <p className="text-sm font-bold text-on-surface">
            {activeRole === 'admin' ? '系统管理员' : activeRole === 'security' ? '安保主管' : '张三 (校内人员)'}
          </p>
          <p className="text-[10px] font-medium text-primary">
            {activeRole === 'admin' ? 'Admin' : activeRole === 'security' ? 'Security' : 'Personnel'}
          </p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        <div className="pt-4">
          <p className="px-4 text-[10px] font-bold text-outline uppercase tracking-widest mb-2">功能模块</p>
          {currentModules.map((module) => (
            <button
              key={module.id}
              onClick={() => setActiveTab(module.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all text-sm font-medium",
                activeTab === module.id
                  ? "bg-white text-primary shadow-sm border-l-4 border-primary"
                  : "text-on-surface-variant hover:text-primary hover:bg-surface-bright"
              )}
            >
              <module.icon size={18} />
              <span>{module.label}</span>
            </button>
          ))}
        </div>
      </nav>

      <div className="mt-auto pt-4 border-t border-outline-variant/10">
        <button 
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-on-surface-variant hover:text-error hover:bg-error/10 rounded-lg transition-all"
        >
          <LogOut size={18} />
          <span>退出登录</span>
        </button>
      </div>
    </aside>
  );
};
