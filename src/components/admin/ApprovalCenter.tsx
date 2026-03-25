import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, AlertCircle } from 'lucide-react';

export const ApprovalCenter: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'internal' | 'visitor'>('internal');
  const [rejectPrompt, setRejectPrompt] = useState<number | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [error, setError] = useState('');

  const handleReject = async (id: number) => {
    if (!rejectReason.trim()) {
      setError('请输入拒绝原因');
      return;
    }
    
    try {
      // Simulate API call
      console.log('[API Call] Reject Application', { id, reason: rejectReason });
      // await fetch(`/api/admin/approvals/${id}/reject`, { method: 'POST', body: JSON.stringify({ reason: rejectReason }) });
      await new Promise(resolve => setTimeout(resolve, 500));
      
      alert('已拒绝该申请！');
      setRejectPrompt(null);
      setRejectReason('');
      setError('');
    } catch (error) {
      console.error('Failed to reject application:', error);
      alert('操作失败，请重试');
    }
  };

  const handleApprove = async (id: number) => {
    try {
      // Simulate API call
      console.log('[API Call] Approve Application', { id });
      // await fetch(`/api/admin/approvals/${id}/approve`, { method: 'POST' });
      await new Promise(resolve => setTimeout(resolve, 500));
      
      alert('已同意放行！');
    } catch (error) {
      console.error('Failed to approve application:', error);
      alert('操作失败，请重试');
    }
  };

  const openRejectPrompt = (id: number) => {
    setRejectPrompt(id);
    setRejectReason('');
    setError('');
  };

  const internalRequests = [
    { id: 1, name: '李四', plate: '粤B·12345', identity: '信息工程学院 学生', reason: '申请长期走读车辆绑定', time: '2024-09-01 至 2025-07-01' },
  ];

  const visitorRequests = [
    { id: 2, name: '王五', plate: '粤C·67890', identity: '校外访客', reason: '参加学术研讨会', time: '2024-05-21 09:00 - 18:00' },
    { id: 3, name: '赵六', plate: '粤A·99999', identity: '校外访客', reason: '探访亲友 (张三老师)', time: '2024-05-22 14:00 - 20:00' },
  ];

  const currentRequests = activeTab === 'internal' ? internalRequests : visitorRequests;

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full">
      {/* Top Tabs */}
      <div className="flex gap-4 border-b border-outline-variant/20">
        <button 
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'internal' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}
          onClick={() => setActiveTab('internal')}
        >
          校内车辆绑定审批
        </button>
        <button 
          className={`pb-3 px-2 text-sm font-bold border-b-2 transition-colors ${activeTab === 'visitor' ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant hover:text-on-surface'}`}
          onClick={() => setActiveTab('visitor')}
        >
          外来访客申请审批
        </button>
      </div>

      {/* Card List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentRequests.map((req) => (
          <div key={req.id} className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex flex-col">
            <div className="p-5 border-b border-outline-variant/5">
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-lg font-black text-on-surface">{req.name}</h3>
                <span className="px-2 py-1 bg-surface-container-low text-primary font-bold text-xs rounded border border-outline-variant/10">{req.plate}</span>
              </div>
              <p className="text-xs text-on-surface-variant font-medium flex items-center gap-1 mb-3">
                <span className="w-2 h-2 rounded-full bg-blue-500"></span> {req.identity}
              </p>
              <div className="space-y-2">
                <div className="bg-surface-container-lowest p-3 rounded-lg border border-outline-variant/10">
                  <p className="text-[10px] font-bold text-outline uppercase mb-1">申请事由</p>
                  <p className="text-sm font-medium text-on-surface">{req.reason}</p>
                </div>
                <div className="flex items-center gap-2 text-xs text-on-surface-variant font-medium">
                  <Clock size={14} />
                  {req.time}
                </div>
              </div>
            </div>
            
            {rejectPrompt === req.id ? (
              <div className="p-4 bg-error/5 flex flex-col gap-3">
                <div>
                  <input 
                    type="text" 
                    placeholder="请输入拒绝原因... *" 
                    value={rejectReason}
                    onChange={(e) => {
                      setRejectReason(e.target.value);
                      if (error) setError('');
                    }}
                    className={`w-full px-3 py-2 text-sm border rounded-lg focus:outline-none transition-shadow bg-white ${error ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-error/20 focus:ring-2 focus:ring-error/40'}`} 
                    autoFocus 
                  />
                  {error && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {error}</p>}
                </div>
                <div className="flex gap-2">
                  <button className="flex-1 py-2 bg-error text-white text-xs font-bold rounded-lg hover:bg-error/90" onClick={() => handleReject(req.id)}>确认拒绝</button>
                  <button className="flex-1 py-2 bg-surface-container text-on-surface text-xs font-bold rounded-lg hover:bg-surface-container-high" onClick={() => setRejectPrompt(null)}>取消</button>
                </div>
              </div>
            ) : (
              <div className="p-4 flex gap-3 bg-surface-container-lowest">
                <button 
                  className="flex-1 py-2.5 bg-emerald-500 text-white text-sm font-bold rounded-lg hover:bg-emerald-600 transition-colors flex items-center justify-center gap-2 shadow-sm"
                  onClick={() => handleApprove(req.id)}
                >
                  <CheckCircle size={16} /> 同意放行
                </button>
                <button 
                  className="flex-1 py-2.5 bg-error text-white text-sm font-bold rounded-lg hover:bg-error/90 transition-colors flex items-center justify-center gap-2 shadow-sm"
                  onClick={() => openRejectPrompt(req.id)}
                >
                  <XCircle size={16} /> 拒绝申请
                </button>
              </div>
            )}
          </div>
        ))}
        {currentRequests.length === 0 && (
          <div className="col-span-full py-12 text-center text-on-surface-variant">
            暂无待审批记录
          </div>
        )}
      </div>
    </div>
  );
};
