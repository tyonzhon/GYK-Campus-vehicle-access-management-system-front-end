import React, { useState } from 'react';
import { AlertTriangle, Plus, ShieldOff, AlertCircle } from 'lucide-react';

export const AlertProcessing: React.FC = () => {
  const [plate, setPlate] = useState('');
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState<{plate?: string, reason?: string}>({});

  const [blacklist, setBlacklist] = useState([
    { id: 1, plate: '粤A·88888', reason: '多次违停' },
    { id: 2, plate: '粤B·12345', reason: '超速行驶' },
  ]);

  const [alerts, setAlerts] = useState([
    { id: 1, plate: '粤A·88888', msg: '黑名单车辆尝试从东门入校', time: '14:30:15' },
    { id: 2, plate: '粤C·67890', msg: '未授权车辆尾随入校', time: '13:15:00' },
  ]);

  const validateForm = () => {
    const newErrors: {plate?: string, reason?: string} = {};
    let isValid = true;

    if (!plate.trim()) {
      newErrors.plate = '请输入车牌号';
      isValid = false;
    } else if (!/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(plate.replace(/·/g, ''))) {
      newErrors.plate = '请输入正确的车牌号格式';
      isValid = false;
    }

    if (!reason.trim()) {
      newErrors.reason = '请输入违规原因';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleAddBlacklist = async () => {
    if (!validateForm()) return;
    
    try {
      // Simulate API call
      console.log('[API Call] Add to Blacklist', { plate, reason });
      // await fetch('/api/security/blacklist', { method: 'POST', body: JSON.stringify({ plate, reason }) });
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBlacklist([...blacklist, { id: Date.now(), plate, reason }]);
      setPlate('');
      setReason('');
      setErrors({});
      alert('已成功添加到黑名单！');
    } catch (error) {
      console.error('Failed to add to blacklist:', error);
      alert('操作失败，请重试');
    }
  };

  const handleRemoveBlacklist = async (id: number) => {
    try {
      // Simulate API call
      console.log('[API Call] Remove from Blacklist', { id });
      // await fetch(`/api/security/blacklist/${id}`, { method: 'DELETE' });
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setBlacklist(blacklist.filter(item => item.id !== id));
      alert('已解除限制！');
    } catch (error) {
      console.error('Failed to remove from blacklist:', error);
      alert('操作失败，请重试');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex gap-6 h-full">
      {/* 左侧：录入区与黑名单库 */}
      <div className="w-1/3 flex flex-col gap-6">
        {/* 手动添加黑名单 */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-error/20 flex flex-col gap-4">
          <h3 className="font-bold text-error flex items-center gap-2">
            <ShieldOff size={18} />
            手动添加黑名单
          </h3>
          <div className="space-y-3">
            <div>
              <input 
                type="text" 
                placeholder="输入车牌号 *" 
                value={plate}
                onChange={(e) => {
                  setPlate(e.target.value);
                  if (errors.plate) setErrors(prev => ({ ...prev, plate: undefined }));
                }}
                className={`w-full px-4 py-2 bg-surface-container-low border rounded-lg text-sm focus:outline-none transition-shadow ${errors.plate ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-error/40'}`}
              />
              {errors.plate && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.plate}</p>}
            </div>
            <div>
              <textarea 
                placeholder="违规原因简述 *" 
                value={reason}
                onChange={(e) => {
                  setReason(e.target.value);
                  if (errors.reason) setErrors(prev => ({ ...prev, reason: undefined }));
                }}
                className={`w-full px-4 py-2 bg-surface-container-low border rounded-lg text-sm focus:outline-none transition-shadow resize-none h-24 ${errors.reason ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-error/40'}`}
              />
              {errors.reason && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.reason}</p>}
            </div>
            <button 
              onClick={handleAddBlacklist}
              className="w-full py-2 bg-error text-white text-sm font-bold rounded-lg hover:bg-error/90 transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={16} /> 添加黑名单
            </button>
          </div>
        </div>

        {/* 黑名单库 */}
        <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 flex-1 flex flex-col overflow-hidden">
          <div className="p-4 border-b border-outline-variant/10 bg-surface-container-lowest">
            <h3 className="font-bold text-on-surface">当前黑名单库</h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {blacklist.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-surface-container-lowest border border-outline-variant/10 rounded-lg">
                <div>
                  <p className="font-black text-on-surface text-sm">{item.plate}</p>
                  <p className="text-xs text-on-surface-variant font-medium mt-0.5">{item.reason}</p>
                </div>
                <button 
                  onClick={() => handleRemoveBlacklist(item.id)}
                  className="px-3 py-1.5 bg-surface-container-high text-on-surface text-xs font-bold rounded hover:bg-surface-container-highest transition-colors"
                >
                  解除限制
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 右侧：警告流 */}
      <div className="w-2/3 bg-white rounded-xl shadow-sm border border-error/30 flex flex-col overflow-hidden relative">
        <div className="absolute top-0 left-0 w-1 h-full bg-error"></div>
        <div className="p-6 border-b border-error/10 bg-error/5">
          <h3 className="font-black text-error text-lg flex items-center gap-2">
            <AlertTriangle size={20} className="animate-pulse" />
            黑名单车辆入校警告
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto p-6">
          <div className="relative border-l-2 border-error/20 ml-3 space-y-8">
            {alerts.map((alert) => (
              <div key={alert.id} className="relative pl-6">
                <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-error border-4 border-white"></div>
                <div className="bg-error/5 p-4 rounded-lg border border-error/10">
                  <div className="flex justify-between items-start mb-2">
                    <p className="font-black text-error text-lg">{alert.plate}</p>
                    <span className="text-xs font-mono text-error/70 bg-error/10 px-2 py-1 rounded">{alert.time}</span>
                  </div>
                  <p className="text-sm font-bold text-on-surface">{alert.msg}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
