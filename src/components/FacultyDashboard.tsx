import React, { useState } from 'react';
import { Landmark, Home, BookOpen, Info, PlusCircle, UserPlus, ChevronRight, Car, CheckCircle2, Search, X, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface FacultyDashboardProps {
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
  onSendFeedback?: (content: string) => void;
}

export const FacultyDashboard: React.FC<FacultyDashboardProps> = ({ activeTab = 'workbench', setActiveTab, onSendFeedback }) => {
  const [reservedZone, setReservedZone] = useState<string | null>(null);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [isApplyModalOpen, setIsApplyModalOpen] = useState(false);
  const [selectedNews, setSelectedNews] = useState<{title: string, date: string, tag: string, content?: string} | null>(null);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [contactMessage, setContactMessage] = useState('');

  // Form states
  const [visitorForm, setVisitorForm] = useState({ name: '', plate: '', date: '' });
  const [visitorErrors, setVisitorErrors] = useState<{name?: string, plate?: string, date?: string}>({});
  const [applyVehicleForm, setApplyVehicleForm] = useState({ plate: '', type: '小型汽车' });
  const [applyVehicleErrors, setApplyVehicleErrors] = useState<{plate?: string}>({});

  const [settingsForm, setSettingsForm] = useState({ name: '张三', phone: '13812348888', department: '信息工程学院' });
  const [settingsErrors, setSettingsErrors] = useState<{name?: string, phone?: string, department?: string}>({});

  const handleSettingsSubmit = async () => {
    const errors: {name?: string, phone?: string, department?: string} = {};
    let isValid = true;

    if (!settingsForm.name.trim()) {
      errors.name = '请输入姓名';
      isValid = false;
    }
    if (!settingsForm.phone.trim()) {
      errors.phone = '请输入手机号';
      isValid = false;
    } else if (!/^1[3-9]\d{9}$/.test(settingsForm.phone)) {
      errors.phone = '请输入正确的手机号格式';
      isValid = false;
    }
    if (!settingsForm.department.trim()) {
      errors.department = '请输入所属部门';
      isValid = false;
    }

    setSettingsErrors(errors);
    if (isValid) {
      try {
        // API Stub: Update user settings
        // await fetch('/api/user/settings', { method: 'PUT', body: JSON.stringify(settingsForm) });
        await new Promise(resolve => setTimeout(resolve, 500));
        alert('个人设置保存成功！');
      } catch (error) {
        console.error('Failed to update settings:', error);
        alert('保存失败，请重试');
      }
    }
  };

  const handleVisitorSubmit = async () => {
    const errors: {name?: string, plate?: string, date?: string} = {};
    let isValid = true;

    if (!visitorForm.name.trim()) {
      errors.name = '请输入访客姓名';
      isValid = false;
    }
    if (!visitorForm.plate.trim()) {
      errors.plate = '请输入车牌号';
      isValid = false;
    } else if (!/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(visitorForm.plate.replace(/·|\s/g, ''))) {
      errors.plate = '请输入正确的车牌号格式';
      isValid = false;
    }
    if (!visitorForm.date) {
      errors.date = '请选择到访日期';
      isValid = false;
    }

    setVisitorErrors(errors);
    if (isValid) {
      try {
        // API Stub: Submit visitor invitation
        // await fetch('/api/faculty/visitor-invitation', { method: 'POST', body: JSON.stringify(visitorForm) });
        await new Promise(resolve => setTimeout(resolve, 500));
        alert('邀请提交成功！');
        setVisitorForm({ name: '', plate: '', date: '' });
      } catch (error) {
        console.error('Failed to submit invitation:', error);
        alert('提交失败，请重试');
      }
    }
  };

  const handleApplyVehicleSubmit = async () => {
    const errors: {plate?: string} = {};
    let isValid = true;

    if (!applyVehicleForm.plate.trim()) {
      errors.plate = '请输入车牌号';
      isValid = false;
    } else if (!/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(applyVehicleForm.plate.replace(/·|\s/g, ''))) {
      errors.plate = '请输入正确的车牌号格式';
      isValid = false;
    }

    setApplyVehicleErrors(errors);
    if (isValid) {
      try {
        // API Stub: Submit vehicle application
        // await fetch('/api/faculty/vehicle-application', { method: 'POST', body: JSON.stringify(applyVehicleForm) });
        await new Promise(resolve => setTimeout(resolve, 500));
        alert('申请提交成功！');
        setApplyVehicleForm({ plate: '', type: '小型汽车' });
        setIsApplyModalOpen(false);
      } catch (error) {
        console.error('Failed to submit vehicle application:', error);
        alert('提交失败，请重试');
      }
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'parking':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h3 className="text-xl font-bold text-primary">停车服务与预约</h3>
                <p className="text-sm text-on-surface-variant">全校各区域实时车位追踪及在线预约</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                </span>
                实时更新
              </div>
            </div>

            <div className="space-y-6">
              {[
                { name: '行政区', desc: '中央行政大楼区域', available: 12, total: 85, status: '即将满位', color: 'bg-error', statusColor: 'bg-error-container text-on-error-container', icon: Landmark },
                { name: '学生A区', desc: '西校区宿舍楼', available: 142, total: 300, status: '适中', color: 'bg-primary', statusColor: 'bg-primary-fixed text-on-primary-fixed', icon: Home },
                { name: '图书馆区', desc: '主图书馆及学习中心', available: 64, total: 80, status: '充足', color: 'bg-primary-container', statusColor: 'bg-primary-fixed text-on-primary-fixed', icon: BookOpen },
              ].map((zone, i) => (
                <div key={i} className={cn(
                  "p-6 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border transition-all",
                  reservedZone === zone.name ? "bg-primary/5 border-primary" : "bg-surface-container-low border-transparent"
                )}>
                  <div className="flex items-center gap-4">
                    <div className={cn(
                      "h-12 w-12 rounded-lg flex items-center justify-center shadow-sm",
                      reservedZone === zone.name ? "bg-primary text-white" : "bg-white text-primary"
                    )}>
                      <zone.icon size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-on-surface flex items-center gap-2">
                        {zone.name}
                        {reservedZone === zone.name && <CheckCircle2 size={16} className="text-primary" />}
                      </h4>
                      <p className="text-xs text-on-surface-variant">{zone.desc}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="text-right">
                      <div className="text-xl font-black text-primary">{zone.available} / {zone.total}</div>
                      <div className="text-[10px] font-bold text-on-surface-variant uppercase">可用车位</div>
                    </div>
                    <div className="hidden md:block w-24 h-2 bg-surface-container-high rounded-full overflow-hidden">
                      <div className={cn("h-full rounded-full", zone.color)} style={{ width: `${(zone.total - zone.available) / zone.total * 100}%` }}></div>
                    </div>
                    <span className={cn("px-3 py-1 text-[10px] font-black rounded-full", zone.statusColor)}>{zone.status}</span>
                    
                    <button 
                      onClick={() => setReservedZone(reservedZone === zone.name ? null : zone.name)}
                      disabled={zone.available === 0 && reservedZone !== zone.name}
                      className={cn(
                        "px-4 py-2 text-xs font-bold rounded-lg shadow-sm transition-all disabled:opacity-50 disabled:cursor-not-allowed",
                        reservedZone === zone.name 
                          ? "bg-surface-container-high text-on-surface hover:bg-surface-container-highest" 
                          : "bg-primary text-white hover:opacity-90"
                      )}
                    >
                      {reservedZone === zone.name ? '取消预约' : '预约车位'}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'visitor':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
            <h3 className="text-xl font-bold text-primary mb-6">邀请访客入校</h3>
            <div className="max-w-2xl">
              <div className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">访客姓名 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={visitorForm.name}
                    onChange={(e) => {
                      setVisitorForm(prev => ({ ...prev, name: e.target.value }));
                      if (visitorErrors.name) setVisitorErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${visitorErrors.name ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                    placeholder="请输入访客姓名" 
                  />
                  {visitorErrors.name && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {visitorErrors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">访客车牌号 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={visitorForm.plate}
                    onChange={(e) => {
                      setVisitorForm(prev => ({ ...prev, plate: e.target.value }));
                      if (visitorErrors.plate) setVisitorErrors(prev => ({ ...prev, plate: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${visitorErrors.plate ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                    placeholder="如：粤A 88888" 
                  />
                  {visitorErrors.plate && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {visitorErrors.plate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">到访日期 <span className="text-red-500">*</span></label>
                  <input 
                    type="date" 
                    value={visitorForm.date}
                    onChange={(e) => {
                      setVisitorForm(prev => ({ ...prev, date: e.target.value }));
                      if (visitorErrors.date) setVisitorErrors(prev => ({ ...prev, date: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${visitorErrors.date ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                  />
                  {visitorErrors.date && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {visitorErrors.date}</p>}
                </div>
                <button 
                  onClick={handleVisitorSubmit}
                  className="w-full mt-6 py-3 bg-primary text-white font-bold text-sm rounded-lg shadow-md hover:opacity-90 transition-opacity"
                >
                  提交邀请
                </button>
              </div>
            </div>
          </div>
        );
      case 'tracking':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10 flex flex-col h-full">
            <div className="flex flex-wrap gap-4 justify-between items-center mb-6">
              <h3 className="text-xl font-bold text-primary">通行记录查询</h3>
              <div className="relative w-64">
                <input 
                  type="text" 
                  placeholder="搜索日期、出入口或状态" 
                  className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                />
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" />
              </div>
            </div>
            <div className="overflow-x-auto flex-1">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-outline-variant/10">
                    <th className="py-4 text-xs font-bold text-outline uppercase">日期</th>
                    <th className="py-4 text-xs font-bold text-outline uppercase">时间</th>
                    <th className="py-4 text-xs font-bold text-outline uppercase">出入口</th>
                    <th className="py-4 text-xs font-bold text-outline uppercase">类型</th>
                    <th className="py-4 text-xs font-bold text-outline uppercase">状态</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {[
                    { date: '2024-05-20', time: '08:42 AM', gate: '校园北门', type: '入校', status: '正常' },
                    { date: '2024-05-19', time: '17:30 PM', gate: '校园北门', type: '出校', status: '正常' },
                    { date: '2024-05-19', time: '08:35 AM', gate: '校园西门', type: '入校', status: '正常' },
                    { date: '2024-05-18', time: '18:15 PM', gate: '校园北门', type: '出校', status: '正常' },
                  ].map((record, i) => (
                    <tr key={i} className="border-b border-outline-variant/5 hover:bg-surface-container-low transition-colors">
                      <td className="py-4 font-medium">{record.date}</td>
                      <td className="py-4 text-on-surface-variant">{record.time}</td>
                      <td className="py-4 font-semibold">{record.gate}</td>
                      <td className="py-4">
                        <span className={cn(
                          "px-2 py-0.5 rounded text-[10px] font-bold",
                          record.type === '入校' ? "bg-emerald-100 text-emerald-700" : "bg-blue-100 text-blue-700"
                        )}>{record.type}</span>
                      </td>
                      <td className="py-4 text-emerald-600 font-bold">{record.status}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        );
      case 'vehicles':
        return (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column */}
            <section className="lg:col-span-4 space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-lg font-bold text-primary">我的车辆卡片</h3>
                  <Car size={20} className="text-primary" />
                </div>
                <div className="aspect-video bg-surface-container-low rounded-lg mb-6 overflow-hidden relative flex items-center justify-center">
                  <img 
                    src="https://picsum.photos/seed/car/400/225" 
                    alt="Vehicle" 
                    className="object-cover w-full h-full opacity-90"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="px-2 py-1 bg-primary text-white text-[10px] font-bold rounded">粤A · 12345</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                    <span className="text-xs text-on-surface-variant font-medium">车辆 ID</span>
                    <span className="text-sm font-bold text-on-surface">GD A12345</span>
                  </div>
                  <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
                    <span className="text-xs text-on-surface-variant font-medium">状态</span>
                    <span className="px-2 py-0.5 bg-primary-fixed text-on-primary-fixed text-[10px] font-bold rounded-full">校内</span>
                  </div>
                  <div className="flex justify-between items-center py-2">
                    <span className="text-xs text-on-surface-variant font-medium">有效期至</span>
                    <span className="text-sm font-semibold text-on-surface">2024-12-31</span>
                  </div>
                </div>
                <button 
                  onClick={() => setIsManageModalOpen(true)}
                  className="w-full mt-6 py-3 bg-surface-container-high text-primary font-bold text-sm rounded-md hover:bg-surface-container-highest transition-colors"
                >
                  管理凭证
                </button>
              </div>

              <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="text-sm font-bold text-primary mb-4">当前入口</h3>
                <div className="h-32 rounded-lg bg-surface-container-low overflow-hidden">
                  <img 
                    src="https://picsum.photos/seed/map/400/200" 
                    alt="Map" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <p className="text-[10px] text-on-surface-variant mt-2 italic">校园北门 - 登记于 08:42 AM</p>
              </div>
            </section>

            {/* Right Column - Quick Stats or similar for my-vehicle */}
            <section className="lg:col-span-8 space-y-6">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="text-xl font-bold text-primary mb-6">车辆通行统计</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="p-4 bg-surface-container-low rounded-lg">
                    <p className="text-[10px] font-bold text-outline uppercase mb-1">本月入校</p>
                    <p className="text-2xl font-black text-primary">42 次</p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded-lg">
                    <p className="text-[10px] font-bold text-outline uppercase mb-1">平均停留</p>
                    <p className="text-2xl font-black text-primary">8.5 小时</p>
                  </div>
                  <div className="p-4 bg-surface-container-low rounded-lg">
                    <p className="text-[10px] font-bold text-outline uppercase mb-1">违规记录</p>
                    <p className="text-2xl font-black text-error">0 次</p>
                  </div>
                </div>
                
                <div className="mt-8 p-6 bg-surface-container-low rounded-xl border border-dashed border-outline-variant">
                  <div className="flex flex-col items-center text-center py-8">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-primary shadow-sm mb-4">
                      <Car size={32} />
                    </div>
                    <h4 className="font-bold text-on-surface">添加新车辆</h4>
                    <p className="text-xs text-on-surface-variant mt-1 max-w-xs">如果您有其他车辆需要入校，请点击下方按钮提交绑定申请。</p>
                    <button 
                      onClick={() => setIsApplyModalOpen(true)}
                      className="mt-6 px-6 py-2 bg-primary text-white rounded-lg font-bold text-sm shadow-md hover:opacity-90 transition-opacity"
                    >
                      立即申请
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </div>
        );
      case 'settings':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
            <h3 className="text-xl font-bold text-primary mb-6">个人设置</h3>
            <div className="space-y-6 max-w-2xl">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">姓名 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={settingsForm.name}
                    onChange={(e) => {
                      setSettingsForm(prev => ({ ...prev, name: e.target.value }));
                      if (settingsErrors.name) setSettingsErrors(prev => ({ ...prev, name: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${settingsErrors.name ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                  />
                  {settingsErrors.name && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {settingsErrors.name}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">工号</label>
                  <input type="text" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm" defaultValue="2024001" readOnly />
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">手机号 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={settingsForm.phone}
                    onChange={(e) => {
                      setSettingsForm(prev => ({ ...prev, phone: e.target.value }));
                      if (settingsErrors.phone) setSettingsErrors(prev => ({ ...prev, phone: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${settingsErrors.phone ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                  />
                  {settingsErrors.phone && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {settingsErrors.phone}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">所属部门 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={settingsForm.department}
                    onChange={(e) => {
                      setSettingsForm(prev => ({ ...prev, department: e.target.value }));
                      if (settingsErrors.department) setSettingsErrors(prev => ({ ...prev, department: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${settingsErrors.department ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                  />
                  {settingsErrors.department && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {settingsErrors.department}</p>}
                </div>
              </div>
              <div className="pt-6 border-t border-outline-variant/10">
                <button 
                  onClick={handleSettingsSubmit}
                  className="px-6 py-2.5 bg-primary text-white font-bold text-sm rounded-lg shadow-md hover:opacity-90 transition-opacity"
                >
                  保存修改
                </button>
              </div>
            </div>
          </div>
        );
      default: // workbench
        return (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-6">
              <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="text-lg font-bold text-primary mb-6">今日概览</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-6 bg-primary-container/10 rounded-xl border border-primary/10">
                    <p className="text-xs font-bold text-primary uppercase mb-1">当前车辆状态</p>
                    <p className="text-2xl font-black text-primary">已入校</p>
                    <p className="text-[10px] text-on-surface-variant mt-1">入校时间: 08:42</p>
                  </div>
                  <div className="p-6 bg-surface-container-low rounded-xl">
                    <p className="text-xs font-bold text-on-surface-variant uppercase mb-1">本月通行</p>
                    <p className="text-2xl font-black text-on-surface">42 次</p>
                    <p className="text-[10px] text-on-surface-variant mt-1">较上月 +5%</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-8 rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="text-lg font-bold text-primary mb-4">系统公告</h3>
                <div className="space-y-4">
                  {[
                    { title: '关于北门施工期间车辆绕行的通知', date: '2024-05-20', tag: '重要' },
                    { title: '智慧校园车辆管理系统升级公告', date: '2024-05-18', tag: '升级' },
                    { title: '校园停车位预约功能上线测试', date: '2024-05-15', tag: '新功能' },
                  ].map((news, i) => (
                    <div 
                      key={i} 
                      onClick={() => setSelectedNews({
                        ...news,
                        content: `这是关于“${news.title}”的详细内容。请各位教职工和学生注意相关安排，如有疑问请联系工作人员。`
                      })}
                      className="flex items-center justify-between p-4 bg-surface-container-low rounded-lg hover:bg-surface-container-high transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className={cn(
                          "px-2 py-0.5 text-[10px] font-bold rounded",
                          news.tag === '重要' ? "bg-error-container text-on-error-container" : "bg-primary-container text-on-primary-container"
                        )}>{news.tag}</span>
                        <span className="text-sm font-medium text-on-surface">{news.title}</span>
                      </div>
                      <span className="text-xs text-on-surface-variant">{news.date}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10">
                <h3 className="text-sm font-bold text-primary mb-4">快速链接</h3>
                <div className="grid grid-cols-2 gap-3">
                  <button 
                    onClick={() => setActiveTab?.('vehicles')}
                    className="p-4 bg-surface-container-low rounded-lg flex flex-col items-center gap-2 hover:bg-primary-container/20 transition-colors"
                  >
                    <Car size={20} className="text-primary" />
                    <span className="text-xs font-bold">车辆申请</span>
                  </button>
                  <button 
                    onClick={() => setActiveTab?.('visitor')}
                    className="p-4 bg-surface-container-low rounded-lg flex flex-col items-center gap-2 hover:bg-primary-container/20 transition-colors"
                  >
                    <UserPlus size={20} className="text-primary" />
                    <span className="text-xs font-bold">访客邀请</span>
                  </button>
                </div>
              </div>
              
              <div className="bg-primary p-6 rounded-xl shadow-lg text-white">
                <h3 className="font-bold mb-2">遇到问题？</h3>
                <p className="text-xs text-blue-100 mb-4 leading-relaxed">如果您在车辆入校或停车过程中遇到任何问题，请随时联系工作人员。</p>
                <button 
                  onClick={() => setIsContactModalOpen(true)}
                  className="w-full py-2 bg-white text-primary rounded-lg font-bold text-sm hover:bg-surface-container-lowest transition-colors"
                >
                  联系工作人员
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="p-8 max-w-7xl w-full mx-auto space-y-8">
      {/* Tab Content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, x: 10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.3 }}
      >
        {renderTabContent()}
      </motion.div>

      {/* Modals */}
      <AnimatePresence>
        {isManageModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <h3 className="text-lg font-bold text-primary">管理车辆凭证</h3>
                <button onClick={() => setIsManageModalOpen(false)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">车牌号</label>
                  <input type="text" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm" defaultValue="粤A 12345" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">车辆类型</label>
                  <select className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm">
                    <option>小型汽车</option>
                    <option>新能源汽车</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">凭证有效期至</label>
                  <input type="date" className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm" defaultValue="2024-12-31" />
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end gap-3">
                <button onClick={() => setIsManageModalOpen(false)} className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low rounded-lg transition-colors">取消</button>
                <button onClick={() => setIsManageModalOpen(false)} className="px-4 py-2 text-sm font-bold text-white bg-primary hover:opacity-90 rounded-lg transition-opacity shadow-sm">保存修改</button>
              </div>
            </motion.div>
          </div>
        )}

        {isApplyModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <h3 className="text-lg font-bold text-primary">申请车辆绑定</h3>
                <button onClick={() => setIsApplyModalOpen(false)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">车牌号 <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={applyVehicleForm.plate}
                    onChange={(e) => {
                      setApplyVehicleForm(prev => ({ ...prev, plate: e.target.value }));
                      if (applyVehicleErrors.plate) setApplyVehicleErrors(prev => ({ ...prev, plate: undefined }));
                    }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${applyVehicleErrors.plate ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                    placeholder="请输入车牌号" 
                  />
                  {applyVehicleErrors.plate && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {applyVehicleErrors.plate}</p>}
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">车辆类型 <span className="text-red-500">*</span></label>
                  <select 
                    value={applyVehicleForm.type}
                    onChange={(e) => setApplyVehicleForm(prev => ({ ...prev, type: e.target.value }))}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    <option>小型汽车</option>
                    <option>新能源汽车</option>
                    <option>大型汽车</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">行驶证照片</label>
                  <div className="w-full h-32 border-2 border-dashed border-outline-variant/30 rounded-lg flex flex-col items-center justify-center text-outline hover:bg-surface-container-low hover:border-primary/50 transition-colors cursor-pointer">
                    <PlusCircle size={24} className="mb-2" />
                    <span className="text-xs font-medium">点击上传行驶证正面</span>
                  </div>
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end gap-3">
                <button onClick={() => setIsApplyModalOpen(false)} className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low rounded-lg transition-colors">取消</button>
                <button onClick={handleApplyVehicleSubmit} className="px-4 py-2 text-sm font-bold text-white bg-primary hover:opacity-90 rounded-lg transition-opacity shadow-sm">提交申请</button>
              </div>
            </motion.div>
          </div>
        )}

        {selectedNews && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <span className={cn(
                    "px-2 py-0.5 text-[10px] font-bold rounded",
                    selectedNews.tag === '重要' ? "bg-error-container text-on-error-container" : "bg-primary-container text-on-primary-container"
                  )}>{selectedNews.tag}</span>
                  <h3 className="text-lg font-bold text-primary">系统公告</h3>
                </div>
                <button onClick={() => setSelectedNews(null)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <h4 className="font-bold text-on-surface text-lg leading-snug">{selectedNews.title}</h4>
                <p className="text-xs text-outline font-mono">{selectedNews.date}</p>
                <div className="w-full h-px bg-outline-variant/20"></div>
                <p className="text-sm text-on-surface-variant leading-relaxed">
                  {selectedNews.content}
                </p>
              </div>
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end">
                <button onClick={() => setSelectedNews(null)} className="px-6 py-2 text-sm font-bold text-white bg-primary hover:opacity-90 rounded-lg transition-opacity shadow-sm">我知道了</button>
              </div>
            </motion.div>
          </div>
        )}

        {isContactModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <h3 className="text-lg font-bold text-primary">联系工作人员</h3>
                <button onClick={() => setIsContactModalOpen(false)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-on-surface-variant">
                  请详细描述您遇到的问题，发送后消息将自动同步至管理员，我们会尽快为您处理。
                </p>
                <div>
                  <textarea 
                    rows={4}
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40" 
                    placeholder="请输入您的问题或建议..." 
                  />
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end gap-3">
                <button onClick={() => setIsContactModalOpen(false)} className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low rounded-lg transition-colors">取消</button>
                <button 
                  onClick={() => {
                    if (contactMessage.trim() && onSendFeedback) {
                      onSendFeedback(contactMessage);
                      setContactMessage('');
                      setIsContactModalOpen(false);
                      alert('消息已发送至管理员！');
                    }
                  }} 
                  disabled={!contactMessage.trim()}
                  className="px-4 py-2 text-sm font-bold text-white bg-primary hover:opacity-90 rounded-lg transition-opacity shadow-sm disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  发送消息
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
