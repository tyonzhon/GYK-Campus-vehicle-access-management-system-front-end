import React, { useState } from 'react';
import { Search, Download, Plus, Edit, ShieldAlert, X, AlertCircle } from 'lucide-react';

export const VehicleArchives: React.FC = () => {
  const [modalType, setModalType] = useState<'add' | 'edit' | 'blacklist' | 'export' | null>(null);
  const [selectedVehicle, setSelectedVehicle] = useState<any>(null);
  const [formData, setFormData] = useState({ plate: '', name: '', role: '教职工', car: '', reason: '', startDate: '', startTime: '00:00', endTime: '23:59' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const openModal = (type: 'add' | 'edit' | 'blacklist' | 'export', vehicle?: any) => {
    setModalType(type);
    setErrors({});
    if (vehicle) {
      setSelectedVehicle(vehicle);
      setFormData({ 
        plate: vehicle.plate || '', 
        name: vehicle.name || '', 
        role: vehicle.role || '教职工', 
        car: vehicle.car || '',
        reason: '',
        startDate: '',
        startTime: '00:00',
        endTime: '23:59'
      });
    } else {
      setSelectedVehicle(null);
      setFormData({ plate: '', name: '', role: '教职工', car: '', reason: '', startDate: '', startTime: '00:00', endTime: '23:59' });
    }
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedVehicle(null);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (modalType === 'add' || modalType === 'edit') {
      if (!formData.plate.trim()) {
        newErrors.plate = '请输入车牌号';
        isValid = false;
      } else if (!/^[京津沪渝冀豫云辽黑湘皖鲁新苏浙赣鄂桂甘晋蒙陕吉闽贵粤青藏川宁琼使领][A-Z][A-HJ-NP-Z0-9]{4,5}[A-HJ-NP-Z0-9挂学警港澳]$/.test(formData.plate.replace(/·/g, ''))) {
        newErrors.plate = '请输入正确的车牌号格式';
        isValid = false;
      }

      if (!formData.name.trim()) {
        newErrors.name = '请输入车主姓名';
        isValid = false;
      } else if (formData.name.length < 2) {
        newErrors.name = '姓名长度至少为2位';
        isValid = false;
      }

      if (!formData.car.trim()) {
        newErrors.car = '请输入车辆品牌颜色';
        isValid = false;
      }
    }

    if (modalType === 'blacklist') {
      if (!formData.reason.trim()) {
        newErrors.reason = '请输入违规原因';
        isValid = false;
      }
    }

    if (modalType === 'export') {
      if (!formData.startDate) {
        newErrors.startDate = '请选择导出日期';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if ((modalType === 'add' || modalType === 'edit' || modalType === 'blacklist' || modalType === 'export') && !validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    try {
      if (modalType === 'export') {
        // Real implementation would be:
        // const response = await fetch(`/api/admin/vehicles/export?date=${formData.startDate}`, { method: 'GET' });
        // const blob = await response.blob();
        // const url = window.URL.createObjectURL(blob);
        
        // Mocking the download for demonstration
        console.log('[API Call] Exporting CSV', formData);
        await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate generation time
        
        const headers = "车牌号,车主姓名,车主身份,车辆品牌颜色,注册日期,车辆状态\n";
        const mockData = [
          ["粤A·88888", "张三", "教职工", "丰田 白色", "2023-09-01", "正常"],
          ["粤B·12345", "李四", "学生", "本田 黑色", "2023-09-15", "锁定"],
          ["粤C·67890", "王五", "校外访客", "大众 银色", "2024-05-20", "正常"]
        ];
        
        const csvContent = headers + mockData.map(row => row.join(",")).join("\n");
        
        // Add UTF-8 BOM for Excel compatibility with Chinese characters
        const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', `车辆档案导出_${formData.startDate}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        alert('导出成功！CSV文件已开始下载。');
      } else {
        // Simulate API call for other types
        console.log('[API Call] Submit VehicleArchives', { modalType, formData });
        // await fetch(`/api/admin/vehicles/${modalType}`, { method: 'POST', body: JSON.stringify(formData) });
        await new Promise(resolve => setTimeout(resolve, 800));
        alert(`${modalType === 'add' ? '录入' : modalType === 'edit' ? '修改' : '加入黑名单'}成功！`);
      }
      closeModal();
    } catch (error) {
      console.error('Failed to submit vehicle operation:', error);
      alert('操作失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full relative">
      {/* Top Search Bar & Actions */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-outline-variant/10 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <input 
            type="text" 
            placeholder="车牌号精准搜索" 
            className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <select className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
            <option value="">全部车辆类型</option>
            <option value="faculty">教职工车辆</option>
            <option value="student">学生车辆</option>
            <option value="visitor">校外车辆</option>
          </select>
          <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg shadow-sm hover:opacity-90 flex items-center gap-2">
            <Search size={16} /> 检索
          </button>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => openModal('export')}
            className="px-4 py-2 bg-surface-container-high text-on-surface text-sm font-bold rounded-lg hover:bg-surface-container-highest flex items-center gap-2"
          >
            <Download size={16} /> 批量导出 CSV
          </button>
          <button 
            onClick={() => openModal('add')}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 flex items-center gap-2"
          >
            <Plus size={16} /> 录入新车辆
          </button>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车牌号</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车主姓名</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车主身份</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车辆品牌颜色</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">注册日期</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车辆状态</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { plate: '粤A·88888', name: '张三', role: '教职工', car: '丰田 白色', date: '2023-09-01', status: '正常' },
                { plate: '粤B·12345', name: '李四', role: '学生', car: '本田 黑色', date: '2023-09-15', status: '锁定' },
                { plate: '粤C·67890', name: '王五', role: '校外访客', car: '大众 银色', date: '2024-05-20', status: '正常' },
              ].map((vehicle, i) => (
                <tr key={i} className="border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors">
                  <td className="py-3 px-4 font-black text-primary">{vehicle.plate}</td>
                  <td className="py-3 px-4 font-medium">{vehicle.name}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-surface-container-high text-on-surface text-[10px] font-bold rounded-md">
                      {vehicle.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant">{vehicle.car}</td>
                  <td className="py-3 px-4 text-on-surface-variant">{vehicle.date}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-md ${vehicle.status === '正常' ? 'bg-emerald-100 text-emerald-700' : 'bg-error/10 text-error'}`}>
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right space-x-3">
                    <button onClick={() => openModal('edit', vehicle)} className="text-blue-600 hover:underline text-xs font-bold inline-flex items-center gap-1"><Edit size={12}/> 修改档案</button>
                    <button onClick={() => openModal('blacklist', vehicle)} className="text-error hover:underline text-xs font-bold inline-flex items-center gap-1"><ShieldAlert size={12}/> 加入黑名单</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="p-4 border-t border-outline-variant/10 flex items-center justify-between text-sm text-on-surface-variant bg-white">
          <span>共 3 条记录</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-outline-variant/20 rounded hover:bg-surface-container-low disabled:opacity-50" disabled>上一页</button>
            <button className="px-3 py-1 bg-primary text-white rounded">1</button>
            <button className="px-3 py-1 border border-outline-variant/20 rounded hover:bg-surface-container-low disabled:opacity-50" disabled>下一页</button>
          </div>
        </div>
      </div>

      {/* Modals */}
      {modalType && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant/10">
              <h3 className="text-lg font-bold text-primary">
                {modalType === 'add' && '录入新车辆'}
                {modalType === 'edit' && '修改档案'}
                {modalType === 'blacklist' && '加入黑名单'}
                {modalType === 'export' && '批量导出 CSV'}
              </h3>
              <button onClick={closeModal} className="text-outline hover:text-on-surface transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {(modalType === 'add' || modalType === 'edit') && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">车牌号 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      value={formData.plate} 
                      onChange={(e) => { setFormData({...formData, plate: e.target.value}); if(errors.plate) setErrors({...errors, plate: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.plate ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="如：粤A88888" 
                    />
                    {errors.plate && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.plate}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">车主姓名 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      value={formData.name} 
                      onChange={(e) => { setFormData({...formData, name: e.target.value}); if(errors.name) setErrors({...errors, name: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.name ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="请输入姓名" 
                    />
                    {errors.name && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">车主身份 <span className="text-red-500">*</span></label>
                    <select 
                      value={formData.role} 
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      <option value="教职工">教职工</option>
                      <option value="学生">学生</option>
                      <option value="校外访客">校外访客</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">车辆品牌颜色 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      value={formData.car} 
                      onChange={(e) => { setFormData({...formData, car: e.target.value}); if(errors.car) setErrors({...errors, car: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.car ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="如：丰田 白色" 
                    />
                    {errors.car && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.car}</p>}
                  </div>
                </div>
              )}

              {modalType === 'blacklist' && (
                <div className="space-y-4">
                  <p className="text-sm text-on-surface-variant mb-4">
                    确定要将车辆 <span className="font-bold text-error">{selectedVehicle?.plate}</span> 加入黑名单吗？
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">违规原因简述 <span className="text-red-500">*</span></label>
                    <textarea 
                      value={formData.reason} 
                      onChange={(e) => { setFormData({...formData, reason: e.target.value}); if(errors.reason) setErrors({...errors, reason: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm h-24 resize-none focus:outline-none transition-shadow ${errors.reason ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="请输入加入黑名单的原因..."
                    ></textarea>
                    {errors.reason && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.reason}</p>}
                  </div>
                </div>
              )}

              {modalType === 'export' && (
                <div className="space-y-4">
                  <p className="text-sm text-on-surface-variant mb-4">
                    请选择需要导出的数据时间范围。
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">导出日期 <span className="text-red-500">*</span></label>
                    <input 
                      type="date" 
                      value={formData.startDate} 
                      onChange={(e) => { setFormData({...formData, startDate: e.target.value}); if(errors.startDate) setErrors({...errors, startDate: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.startDate ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                    />
                    {errors.startDate && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.startDate}</p>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-outline uppercase mb-1">开始时间</label>
                      <input 
                        type="time" 
                        value={formData.startTime} 
                        onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" 
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-outline uppercase mb-1">结束时间</label>
                      <input 
                        type="time" 
                        value={formData.endTime} 
                        onChange={(e) => setFormData({...formData, endTime: e.target.value})}
                        className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40" 
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-outline-variant/10 flex justify-end gap-3 bg-surface-container-lowest">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                取消
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className={`px-4 py-2 text-sm font-bold text-white rounded-lg shadow-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${
                  modalType === 'blacklist' ? 'bg-error' : 'bg-primary'
                }`}
              >
                {isSubmitting && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>}
                {modalType === 'export' ? (isSubmitting ? '正在导出...' : '确认导出') : (isSubmitting ? '处理中...' : '确定')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
