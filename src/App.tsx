import { useState, useEffect } from 'react';
import { ShieldCheck, LogOut, Menu, X } from 'lucide-react';
import { Sidebar, Role } from './components/Sidebar';
import { AdminDashboard } from './components/AdminDashboard';
import { FacultyDashboard } from './components/FacultyDashboard';
import { SecurityCenter } from './components/SecurityCenter';
import { VisitorRegistration } from './components/VisitorRegistration';
import { Placeholder } from './components/Placeholder';
import { Login } from './components/Login';
import { cn } from './lib/utils';

// Admin Components
import { UserPermissions } from './components/admin/UserPermissions';
import { VehicleArchives } from './components/admin/VehicleArchives';
import { ApprovalCenter } from './components/admin/ApprovalCenter';
import { ParkingManagement } from './components/admin/ParkingManagement';
import { EntryExitData } from './components/admin/EntryExitData';
import { SystemMaintenance } from './components/admin/SystemMaintenance';
import { FeedbackCenter, Feedback } from './components/admin/FeedbackCenter';

// Security Components
import { AccessControl } from './components/security/AccessControl';
import { RecordQuery } from './components/security/RecordQuery';
import { AlertProcessing } from './components/security/AlertProcessing';
import { NotificationCenter } from './components/security/NotificationCenter';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activeRole, setActiveRole] = useState<Role>('admin');
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [currentTime, setCurrentTime] = useState(new Date());
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([
    {
      id: 1,
      sender: '李四 (教职工)',
      time: '2024-05-20 09:15',
      content: '北门入口的道闸识别有点慢，希望能优化一下。',
      status: 'unread'
    }
  ]);

  const handleAddFeedback = (content: string) => {
    setFeedbacks(prev => [{
      id: Date.now(),
      sender: '张三 (校内人员)',
      time: new Date().toLocaleString('zh-CN', { hour12: false }),
      content,
      status: 'unread'
    }, ...prev]);
  };

  const handleMarkAsRead = (id: number) => {
    setFeedbacks(prev => prev.map(f => f.id === id ? { ...f, status: 'read' } : f));
  };

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogin = (role: Role) => {
    setActiveRole(role);
    const defaultTab = role === 'admin' ? 'dashboard' : role === 'security' ? 'monitor' : role === 'faculty' ? 'workbench' : 'home';
    setActiveTab(defaultTab);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
    setIsMobileMenuOpen(false);
  };

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    // Visitor Terminal (Mobile Style)
    if (activeRole === 'visitor') {
      return <VisitorRegistration activeTab={activeTab} />;
    }

    // Admin Terminal
    if (activeRole === 'admin') {
      switch (activeTab) {
        case 'dashboard': return <AdminDashboard />;
        case 'users': return <UserPermissions />;
        case 'vehicles': return <VehicleArchives />;
        case 'approval': return <ApprovalCenter />;
        case 'parking': return <ParkingManagement />;
        case 'data': return <EntryExitData />;
        case 'feedback': return <FeedbackCenter feedbacks={feedbacks} onMarkAsRead={handleMarkAsRead} />;
        case 'maintenance': return <SystemMaintenance />;
        default: return <AdminDashboard />;
      }
    }

    // Security Terminal
    if (activeRole === 'security') {
      switch (activeTab) {
        case 'monitor': return <SecurityCenter />;
        case 'gate': return <AccessControl />;
        case 'history': return <RecordQuery />;
        case 'alerts': return <AlertProcessing />;
        case 'notifications': return <NotificationCenter />;
        default: return <SecurityCenter />;
      }
    }

    // Faculty/Student Terminal
    if (activeRole === 'faculty') {
      switch (activeTab) {
        case 'workbench': return <FacultyDashboard activeTab="workbench" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
        case 'vehicles': return <FacultyDashboard activeTab="vehicles" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
        case 'parking': return <FacultyDashboard activeTab="parking" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
        case 'visitor': return <FacultyDashboard activeTab="visitor" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
        case 'tracking': return <FacultyDashboard activeTab="tracking" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
        case 'settings': return <FacultyDashboard activeTab="settings" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
        default: return <FacultyDashboard activeTab="workbench" setActiveTab={setActiveTab} onSendFeedback={handleAddFeedback} />;
      }
    }

    return <AdminDashboard />;
  };

  const formatTime = (date: Date) => {
    return date.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    });
  };

  return (
    <div className="flex min-h-screen bg-surface font-sans text-on-surface">
      {/* Sidebar for PC terminals */}
      {activeRole !== 'visitor' && (
        <>
          {/* Mobile Menu Overlay */}
          {isMobileMenuOpen && (
            <div 
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setIsMobileMenuOpen(false)}
            />
          )}
          
          <div className={cn(
            "fixed inset-y-0 left-0 z-50 transform transition-transform duration-300 lg:translate-x-0",
            isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
          )}>
            <Sidebar 
              activeRole={activeRole} 
              activeTab={activeTab} 
              setActiveTab={handleTabChange} 
              onLogout={handleLogout}
            />
          </div>
        </>
      )}

      <main className={cn(
        "flex-1 flex flex-col min-h-screen transition-all duration-300",
        activeRole !== 'visitor' ? "lg:ml-64" : "max-w-md mx-auto w-full shadow-2xl bg-white min-h-screen relative overflow-hidden"
      )}>
        {/* Top Header with Real-time Info (PC Only) */}
        {activeRole !== 'visitor' && (
          <header className="h-16 lg:h-20 bg-white border-b border-outline-variant/10 flex items-center justify-between px-4 lg:px-8 sticky top-0 z-30 backdrop-blur-md bg-white/80">
            <div className="flex items-center gap-3">
              <button 
                className="p-2 -ml-2 lg:hidden text-on-surface hover:bg-surface-container rounded-lg"
                onClick={() => setIsMobileMenuOpen(true)}
              >
                <Menu size={24} />
              </button>
              <div className="flex flex-col">
                <h1 className="text-base lg:text-lg font-black text-primary tracking-tight flex items-center gap-2">
                  <span className="hidden sm:inline">广应科校园车辆出入管理系统</span>
                  <span className="sm:hidden">车辆出入管理</span>
                  <span className="text-outline-variant font-light hidden sm:inline">|</span> 
                  <span className="text-on-surface-variant font-bold text-sm lg:text-base">
                    {activeRole === 'admin' ? '管理员' : activeRole === 'security' ? '值班监控' : '校内服务'}
                  </span>
                </h1>
                <div className="hidden sm:flex items-center gap-4 mt-0.5">
                  <span className="text-xs font-mono text-outline">{formatTime(currentTime)}</span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
                    <span className="text-[10px] font-bold text-emerald-600 uppercase">系统运行正常</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 lg:gap-6">
              <div className="hidden lg:flex flex-col items-end">
                <span className="text-[10px] font-bold text-outline uppercase tracking-widest">全校剩余车位</span>
                <span className="text-xl font-black text-primary">1,245 <span className="text-xs font-medium text-on-surface-variant">/ 3,500</span></span>
              </div>
              <div className="hidden lg:block h-10 w-px bg-outline-variant/20"></div>
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-on-surface">
                    {activeRole === 'admin' ? '系统管理员' : activeRole === 'security' ? '安保主管' : '张三 (校内人员)'}
                  </p>
                  <p className="text-[10px] text-on-surface-variant font-medium">工号: 2024001</p>
                </div>
                <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-primary-container flex items-center justify-center text-primary font-bold shadow-inner text-sm lg:text-base">
                  {activeRole === 'admin' ? 'A' : activeRole === 'security' ? 'S' : '张'}
                </div>
              </div>
            </div>
          </header>
        )}

        <div className="flex-1 flex flex-col overflow-x-hidden">
          {renderContent()}
        </div>
      </main>

      {/* Role Switcher for Demo (Floating) */}
      {activeRole === 'visitor' && (
        <div className="fixed top-4 right-4 z-[100] flex flex-col gap-2">
          <button 
            onClick={handleLogout}
            className="bg-primary text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform"
            title="退出访客端"
          >
            <LogOut size={20} />
          </button>
        </div>
      )}
    </div>
  );
}
