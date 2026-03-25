import React, { useState, useEffect } from 'react';
import { 
  Edit3, 
  ShieldCheck, 
  UserPlus, 
  Car, 
  User, 
  Phone, 
  Calendar,
  Send,
  ClipboardList,
  CheckCircle2,
  Loader2,
  AlertCircle
} from 'lucide-react';

// ==========================================
// 类型定义 (Types)
// ==========================================

export interface VisitorFormData {
  licensePlate: string;
  visitorName: string;
  phoneNumber: string;
  visitReason: string;
  plannedVisitDate: string;
}

export interface ApplicationStatus {
  id: string;
  licensePlate: string;
  visitorName: string;
  visitReason: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  submitTime: string;
}

// ==========================================
// RESTful API 接口预留 (API Stubs)
// ==========================================

const VisitorAPI = {
  /**
   * 提交访客入校申请
   * @method POST
   * @endpoint /api/v1/visitors/applications
   * @param data 访客表单数据
   */
  submitApplication: async (data: VisitorFormData): Promise<{ success: boolean; data?: ApplicationStatus; message?: string }> => {
    // TODO: 替换为真实的后端请求
    // return await fetch('/api/v1/visitors/applications', { 
    //   method: 'POST', 
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(data) 
    // }).then(res => res.json());
    
    console.log('[API Call] POST /api/v1/visitors/applications', data);
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ success: true, message: '申请提交成功' });
      }, 1000); // 模拟网络延迟
    });
  },

  /**
   * 获取当前用户的申请状态
   * @method GET
   * @endpoint /api/v1/visitors/applications/current
   */
  getCurrentStatus: async (): Promise<{ success: boolean; data: ApplicationStatus }> => {
    // TODO: 替换为真实的后端请求
    // return await fetch('/api/v1/visitors/applications/current').then(res => res.json());
    
    console.log('[API Call] GET /api/v1/visitors/applications/current');
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          success: true,
          data: {
            id: 'APP-20260324-001',
            licensePlate: '粤A·88888',
            visitorName: '张三',
            visitReason: '商务洽谈',
            status: 'PENDING', // 模拟状态：PENDING (审批中) 或 APPROVED (已通过)
            submitTime: '10:15'
          }
        });
      }, 800);
    });
  }
};

// ==========================================
// 主组件 (Main Component)
// ==========================================

export const VisitorRegistration: React.FC<{ activeTab?: string }> = () => {
  // --- 状态管理 (State) ---
  const [view, setView] = useState<'apply' | 'status'>('apply');
  
  // 表单数据状态
  const [formData, setFormData] = useState<VisitorFormData>({
    licensePlate: '',
    visitorName: '',
    phoneNumber: '',
    visitReason: '商务洽谈',
    plannedVisitDate: ''
  });
  
  // 交互状态
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoadingStatus, setIsLoadingStatus] = useState(false);
  const [statusData, setStatusData] = useState<ApplicationStatus | null>(null);
  const [errors, setErrors] = useState<Partial<Record<keyof VisitorFormData, string>>>({});

  // --- 生命周期 (Lifecycle) ---
  useEffect(() => {
    // 当切换到“状态”页面时，自动拉取最新状态
    if (view === 'status') {
      fetchStatus();
    }
  }, [view]);

  // --- 事件处理 (Handlers) ---

  // 处理表单输入变化
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // 清除对应的错误提示
    if (errors[name as keyof VisitorFormData]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  // 表单验证逻辑
  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof VisitorFormData, string>> = {};
    let isValid = true;

    // 车牌号验证
    const plateRegex = /^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-Z0-9]{5,6}$/;
    const cleanPlate = formData.licensePlate.replace(/·|-|\s/g, '').toUpperCase();
    if (!cleanPlate) {
      newErrors.licensePlate = '请输入车牌号码';
      isValid = false;
    } else if (!plateRegex.test(cleanPlate)) {
      newErrors.licensePlate = '请输入正确的车牌号码 (例: 粤A88888)';
      isValid = false;
    }

    // 姓名验证
    if (!formData.visitorName.trim()) {
      newErrors.visitorName = '请输入访客姓名';
      isValid = false;
    } else if (formData.visitorName.trim().length < 2) {
      newErrors.visitorName = '姓名至少需要2个字符';
      isValid = false;
    }

    // 手机号验证
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = '请输入联系电话';
      isValid = false;
    } else if (!phoneRegex.test(formData.phoneNumber.trim())) {
      newErrors.phoneNumber = '请输入正确的11位手机号码';
      isValid = false;
    }

    // 日期验证
    if (!formData.plannedVisitDate) {
      newErrors.plannedVisitDate = '请选择计划进校日期';
      isValid = false;
    } else {
      const selectedDate = new Date(formData.plannedVisitDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.plannedVisitDate = '进校日期不能早于今天';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  // 处理表单提交
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // 执行表单验证
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      // 调用预留的 POST 接口
      const response = await VisitorAPI.submitApplication(formData);
      if (response.success) {
        setView('status'); // 提交成功后跳转到状态页
      } else {
        console.error('提交失败:', response.message);
      }
    } catch (error) {
      console.error('提交申请异常:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // 获取申请状态
  const fetchStatus = async () => {
    setIsLoadingStatus(true);
    try {
      // 调用预留的 GET 接口
      const response = await VisitorAPI.getCurrentStatus();
      if (response.success) {
        setStatusData(response.data);
      }
    } catch (error) {
      console.error('获取状态异常:', error);
    } finally {
      setIsLoadingStatus(false);
    }
  };

  // --- 渲染 (Render) ---
  return (
    <div className="flex-grow pt-16 pb-24 bg-surface">
      {/* Hero Section (头部区域) */}
      <section className="px-6 py-10 bg-surface-container-low">
        <div className="max-w-md mx-auto">
          <div className="relative overflow-hidden rounded-xl h-48 mb-8 signature-gradient flex flex-col justify-end p-6">
            <div className="absolute top-0 right-0 opacity-10 pointer-events-none">
              <School size={120} className="text-white" />
            </div>
            <h1 className="text-white text-2xl font-black mb-2 leading-tight">欢迎访问<br/>广州应用科技学院</h1>
            <p className="text-blue-100 text-sm font-medium">便捷、高效、智能的入校申请通道</p>
          </div>
          
          {/* Tab Switcher (标签切换) */}
          <div className="flex bg-surface-container-high p-1 rounded-xl mb-4">
            <button 
              onClick={() => setView('apply')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${view === 'apply' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'}`}
            >
              申请流程
            </button>
            <button 
              onClick={() => setView('status')}
              className={`flex-1 py-2 text-sm font-bold rounded-lg transition-colors ${view === 'status' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'}`}
            >
              申请状态
            </button>
          </div>
        </div>
      </section>

      {/* 申请流程视图 */}
      {view === 'apply' && (
        <>
          {/* 步骤指示器 */}
          <section className="px-6 py-4">
            <div className="max-w-md mx-auto">
              <h2 className="text-[#002449] text-sm font-bold tracking-widest uppercase mb-6 flex items-center gap-2">
                <span className="w-6 h-[2px] bg-primary"></span>
                申请步骤
              </h2>
              <div className="grid grid-cols-3 gap-2 relative">
                <div className="absolute top-8 left-[15%] right-[15%] h-[2px] bg-surface-container-high z-0"></div>
                <div className="flex flex-col items-center text-center z-10">
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
                    <Edit3 size={24} className="text-primary" />
                  </div>
                  <span className="text-xs font-bold text-on-surface">1. 填报信息</span>
                </div>
                <div className="flex flex-col items-center text-center z-10">
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
                    <ShieldCheck size={24} className="text-outline" />
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant">2. 审核批准</span>
                </div>
                <div className="flex flex-col items-center text-center z-10">
                  <div className="w-16 h-16 rounded-full bg-white shadow-sm flex items-center justify-center mb-3">
                    <Car size={24} className="text-outline" />
                  </div>
                  <span className="text-xs font-bold text-on-surface-variant">3. 车辆入校</span>
                </div>
              </div>
            </div>
          </section>

          {/* 申请表单 */}
          <section className="px-6 py-8 bg-white rounded-t-[2rem] shadow-2xl shadow-primary/5 mt-4">
            <div className="max-w-md mx-auto">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-xl font-black text-primary">访客入校登记</h3>
                  <p className="text-xs text-on-surface-variant">请如实填写您的访问信息</p>
                </div>
                <div className="bg-primary-fixed px-3 py-1 rounded-full text-on-primary-fixed text-[10px] font-bold">
                  V2.1 移动端
                </div>
              </div>
              
              <form className="space-y-6" onSubmit={handleSubmit} noValidate>
                {/* 车牌号码 */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant px-1">车牌号码 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input 
                      name="licensePlate"
                      value={formData.licensePlate}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container-low border-0 rounded-xl px-4 py-4 text-primary font-bold transition-shadow placeholder:text-outline-variant placeholder:font-normal ${errors.licensePlate ? 'ring-2 ring-red-500/50 focus:ring-red-500' : 'focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="例: 粤A·88888" 
                      type="text"
                    />
                    <Car size={20} className={`absolute right-4 top-1/2 -translate-y-1/2 ${errors.licensePlate ? 'text-red-500' : 'text-outline-variant'}`} />
                  </div>
                  {errors.licensePlate && (
                    <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {errors.licensePlate}
                    </p>
                  )}
                </div>
                
                {/* 访客姓名 */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant px-1">访客姓名 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input 
                      name="visitorName"
                      value={formData.visitorName}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container-low border-0 rounded-xl px-4 py-4 text-primary font-bold transition-shadow placeholder:text-outline-variant placeholder:font-normal ${errors.visitorName ? 'ring-2 ring-red-500/50 focus:ring-red-500' : 'focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="请输入姓名" 
                      type="text" 
                    />
                    <User size={20} className={`absolute right-4 top-1/2 -translate-y-1/2 ${errors.visitorName ? 'text-red-500' : 'text-outline-variant'}`} />
                  </div>
                  {errors.visitorName && (
                    <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {errors.visitorName}
                    </p>
                  )}
                </div>
                
                {/* 联系电话 */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant px-1">联系电话 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input 
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container-low border-0 rounded-xl px-4 py-4 text-primary font-bold transition-shadow placeholder:text-outline-variant placeholder:font-normal ${errors.phoneNumber ? 'ring-2 ring-red-500/50 focus:ring-red-500' : 'focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="11位手机号码" 
                      type="tel" 
                    />
                    <Phone size={20} className={`absolute right-4 top-1/2 -translate-y-1/2 ${errors.phoneNumber ? 'text-red-500' : 'text-outline-variant'}`} />
                  </div>
                  {errors.phoneNumber && (
                    <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {errors.phoneNumber}
                    </p>
                  )}
                </div>
                
                {/* 访问事由 */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-on-surface-variant px-1">访问事由 <span className="text-red-500">*</span></label>
                  <select 
                    name="visitReason"
                    value={formData.visitReason}
                    onChange={handleInputChange}
                    className="w-full bg-surface-container-low border-0 rounded-xl px-4 py-4 text-primary font-bold focus:ring-2 focus:ring-primary/40 appearance-none"
                  >
                    <option value="商务洽谈">商务洽谈</option>
                    <option value="学术交流">学术交流</option>
                    <option value="亲友探访">亲友探访</option>
                    <option value="校方活动">校方活动</option>
                    <option value="其他">其他</option>
                  </select>
                </div>
                
                {/* 计划进校日期 */}
                <div className="space-y-1.5 pb-4">
                  <label className="text-xs font-bold text-on-surface-variant px-1">计划进校日期 <span className="text-red-500">*</span></label>
                  <div className="relative">
                    <input 
                      name="plannedVisitDate"
                      value={formData.plannedVisitDate}
                      onChange={handleInputChange}
                      className={`w-full bg-surface-container-low border-0 rounded-xl px-4 py-4 text-primary font-bold transition-shadow cursor-pointer ${errors.plannedVisitDate ? 'ring-2 ring-red-500/50 focus:ring-red-500' : 'focus:ring-2 focus:ring-primary/40'}`} 
                      type="date" 
                      onClick={(e) => {
                        try {
                          if ('showPicker' in HTMLInputElement.prototype) {
                            e.currentTarget.showPicker();
                          }
                        } catch (err) {
                          // ignore
                        }
                      }}
                    />
                    <Calendar size={20} className={`absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none ${errors.plannedVisitDate ? 'text-red-500' : 'text-outline-variant'}`} />
                  </div>
                  {errors.plannedVisitDate && (
                    <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1">
                      <AlertCircle size={12} /> {errors.plannedVisitDate}
                    </p>
                  )}
                </div>
                
                {/* 提交按钮 */}
                <button 
                  disabled={isSubmitting}
                  className="signature-gradient text-white w-full py-4 rounded-xl font-bold shadow-lg shadow-[#002449]/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed transition-opacity" 
                  type="submit"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      提交中...
                    </>
                  ) : (
                    <>
                      提交申请
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
              <p className="text-[10px] text-center text-outline-variant mt-6 leading-relaxed">
                注：请在到达校门前完成申请。校内限速30km/h，请文明行车。
              </p>
            </div>
          </section>
        </>
      )}

      {/* 申请状态视图 */}
      {view === 'status' && (
        <section className="px-6 py-4">
          <div className="max-w-md mx-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-[#002449] text-sm font-bold tracking-widest uppercase flex items-center gap-2">
                <span className="w-6 h-[2px] bg-primary"></span>
                审批进度
              </h2>
              {/* 刷新按钮预留 */}
              <button 
                onClick={fetchStatus}
                disabled={isLoadingStatus}
                className="text-xs text-primary font-medium flex items-center gap-1 disabled:opacity-50"
              >
                {isLoadingStatus ? <Loader2 size={12} className="animate-spin" /> : null}
                刷新状态
              </button>
            </div>
            
            {isLoadingStatus && !statusData ? (
              <div className="bg-white p-12 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col items-center justify-center text-outline-variant">
                <Loader2 size={32} className="animate-spin mb-4 text-primary/50" />
                <p className="text-sm">正在加载申请状态...</p>
              </div>
            ) : statusData ? (
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-outline-variant/10">
                {/* 状态卡片头部 */}
                <div className="flex items-center gap-4 mb-6 pb-6 border-b border-outline-variant/10">
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center text-primary">
                    <Car size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-primary">{statusData.licensePlate || '未填写车牌'}</h3>
                    <p className="text-xs text-on-surface-variant mt-1">
                      申请人：{statusData.visitorName || '未知'} | {statusData.visitReason}
                    </p>
                  </div>
                </div>

                {/* 状态时间轴 */}
                <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-outline-variant/20 before:to-transparent">
                  
                  {/* 节点 1: 提交申请 (始终完成) */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
                    <div className="flex items-center justify-center w-10 h-10 rounded-full border-4 border-white bg-emerald-500 text-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                      <ShieldCheck size={16} />
                    </div>
                    <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-outline-variant/10 bg-surface-container-lowest shadow-sm">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-bold text-sm text-on-surface">提交申请</h4>
                        <span className="text-[10px] text-on-surface-variant">{statusData.submitTime}</span>
                      </div>
                      <p className="text-xs text-on-surface-variant">您的入校申请已成功提交。</p>
                    </div>
                  </div>
                  
                  {/* 节点 2: 审批中 */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${statusData.status === 'APPROVED' ? 'bg-emerald-500 text-white' : 'bg-primary text-white'}`}>
                      {statusData.status === 'APPROVED' ? (
                        <ShieldCheck size={16} />
                      ) : (
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      )}
                    </div>
                    <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border shadow-sm ${statusData.status === 'APPROVED' ? 'border-outline-variant/10 bg-surface-container-lowest' : 'border-primary/20 bg-primary/5'}`}>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-bold text-sm ${statusData.status === 'APPROVED' ? 'text-on-surface' : 'text-primary'}`}>审批中</h4>
                        <span className={`text-[10px] ${statusData.status === 'APPROVED' ? 'text-on-surface-variant' : 'text-primary/70'}`}>
                          {statusData.status === 'APPROVED' ? '已完成' : '处理中'}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant">受访部门正在审核您的申请，请耐心等待。</p>
                    </div>
                  </div>

                  {/* 节点 3: 申请通过 */}
                  <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group">
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 border-white shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 ${statusData.status === 'APPROVED' ? 'bg-emerald-500 text-white shadow' : 'bg-surface-container-high text-outline'}`}>
                      <CheckCircle2 size={16} />
                    </div>
                    <div className={`w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-outline-variant/10 ${statusData.status === 'APPROVED' ? 'bg-emerald-50/50 border-emerald-500/20' : 'bg-surface-container-lowest opacity-50'}`}>
                      <div className="flex items-center justify-between mb-1">
                        <h4 className={`font-bold text-sm ${statusData.status === 'APPROVED' ? 'text-emerald-600' : 'text-on-surface'}`}>申请通过</h4>
                        <span className={`text-[10px] ${statusData.status === 'APPROVED' ? 'text-emerald-600/70' : 'text-on-surface-variant'}`}>
                          {statusData.status === 'APPROVED' ? '已通过' : '待完成'}
                        </span>
                      </div>
                      <p className="text-xs text-on-surface-variant">审批通过后，您的车辆即可正常入校。</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-white p-12 rounded-2xl shadow-sm border border-outline-variant/10 flex flex-col items-center justify-center text-outline-variant">
                <p className="text-sm">暂无申请记录</p>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 底部导航栏 (Mobile Nav) */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/80 backdrop-blur-md h-16 flex items-center justify-center gap-16 px-6 z-50 border-t border-outline-variant/10">
        <button 
          onClick={() => setView('apply')}
          className={`flex flex-col items-center gap-1 w-20 ${view === 'apply' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <div className={view === 'apply' ? "bg-primary/10 px-4 py-1 rounded-full mb-[-4px]" : ""}>
            <UserPlus size={20} />
          </div>
          <span className="text-[10px]">申请</span>
        </button>
        <button 
          onClick={() => setView('status')}
          className={`flex flex-col items-center gap-1 w-20 ${view === 'status' ? 'text-primary font-bold' : 'text-on-surface-variant'}`}
        >
          <div className={view === 'status' ? "bg-primary/10 px-4 py-1 rounded-full mb-[-4px]" : ""}>
            <ClipboardList size={20} />
          </div>
          <span className="text-[10px] font-medium">状态</span>
        </button>
      </nav>
    </div>
  );
};

// ==========================================
// 辅助组件 (Helper Components)
// ==========================================

const School: React.FC<{ size?: number; className?: string }> = ({ size = 24, className }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="m4 6 8-4 8 4" />
    <path d="m4 6 8 4 8-4" />
    <path d="m4 10 8 4 8-4" />
    <path d="m12 14v7" />
    <path d="M16 18h-8" />
  </svg>
);
