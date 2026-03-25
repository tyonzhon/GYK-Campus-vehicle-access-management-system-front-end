import React, { useState } from 'react';
import { Search, RotateCcw, Plus, Edit, Key, Trash2, X, AlertCircle } from 'lucide-react';

export const UserPermissions: React.FC = () => {
  const [modalType, setModalType] = useState<'add' | 'edit' | 'reset' | 'delete' | null>(null);
  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [formData, setFormData] = useState({ account: '', name: '', phone: '', role: '管理员', password: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const openModal = (type: 'add' | 'edit' | 'reset' | 'delete', user?: any) => {
    setModalType(type);
    setErrors({});
    if (user) {
      setSelectedUser(user);
      setFormData({ account: user.account || '', name: user.name || '', phone: user.phone || '', role: user.role || '管理员', password: '' });
    } else {
      setSelectedUser(null);
      setFormData({ account: '', name: '', phone: '', role: '管理员', password: '' });
    }
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedUser(null);
    setErrors({});
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    let isValid = true;

    if (modalType === 'add' || modalType === 'edit') {
      if (!formData.account.trim()) {
        newErrors.account = '请输入账号';
        isValid = false;
      } else if (formData.account.length < 3) {
        newErrors.account = '账号长度至少为3位';
        isValid = false;
      }

      if (!formData.name.trim()) {
        newErrors.name = '请输入姓名';
        isValid = false;
      } else if (formData.name.length < 2) {
        newErrors.name = '姓名长度至少为2位';
        isValid = false;
      }

      if (!formData.phone.trim()) {
        newErrors.phone = '请输入联系电话';
        isValid = false;
      } else if (!/^1[3-9]\d{9}$/.test(formData.phone)) {
        newErrors.phone = '请输入正确的11位手机号码';
        isValid = false;
      }
    }

    if (modalType === 'reset') {
      if (!formData.password) {
        newErrors.password = '请输入新密码';
        isValid = false;
      } else if (formData.password.length < 6) {
        newErrors.password = '密码长度至少为6位';
        isValid = false;
      }
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    if ((modalType === 'add' || modalType === 'edit' || modalType === 'reset') && !validateForm()) {
      return;
    }
    
    try {
      // Simulate API call
      console.log('[API Call] Submit UserPermissions', { modalType, formData });
      // await fetch(`/api/admin/users/${modalType}`, { method: 'POST', body: JSON.stringify(formData) });
      await new Promise(resolve => setTimeout(resolve, 500));
      
      alert(`${modalType === 'add' ? '新增' : modalType === 'edit' ? '修改' : modalType === 'reset' ? '重置密码' : '删除'}成功！`);
      closeModal();
    } catch (error) {
      console.error('Failed to submit user operation:', error);
      alert('操作失败，请重试');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full relative">
      {/* Top Search Bar & Actions */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-outline-variant/10 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap items-center gap-4">
          <input 
            type="text" 
            placeholder="用户姓名" 
            className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <select className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
            <option value="">全部角色</option>
            <option value="admin">管理员</option>
            <option value="security">安保人员</option>
            <option value="faculty">校内人员</option>
          </select>
          <button className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg shadow-sm hover:opacity-90 flex items-center gap-2">
            <Search size={16} /> 查询
          </button>
          <button className="px-4 py-2 bg-surface-container-high text-on-surface text-sm font-bold rounded-lg hover:bg-surface-container-highest flex items-center gap-2">
            <RotateCcw size={16} /> 重置
          </button>
        </div>
        <button 
          onClick={() => openModal('add')}
          className="px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-sm hover:bg-blue-700 flex items-center gap-2"
        >
          <Plus size={16} /> 新增用户
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">用户账号</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">真实姓名</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">联系电话</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">所属角色</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">创建时间</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">账号状态</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { account: 'admin', name: '系统管理员', phone: '13800138000', role: '管理员', time: '2023-09-01 10:00', status: true },
                { account: 'sec_01', name: '王安保', phone: '13900139000', role: '安保人员', time: '2023-09-02 14:20', status: true },
                { account: 'fac_zhang', name: '张三', phone: '13700137000', role: '校内人员', time: '2023-09-05 09:15', status: false },
              ].map((user, i) => (
                <tr key={i} className="border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors">
                  <td className="py-3 px-4 font-medium">{user.account}</td>
                  <td className="py-3 px-4">{user.name}</td>
                  <td className="py-3 px-4 text-on-surface-variant">{user.phone}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-md border ${
                      user.role === '管理员' ? 'bg-purple-100 text-purple-900 border-purple-300' :
                      user.role === '安保人员' ? 'bg-orange-100 text-orange-900 border-orange-300' :
                      'bg-blue-100 text-blue-900 border-blue-300'
                    }`}>
                      {user.role}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-on-surface-variant">{user.time}</td>
                  <td className="py-3 px-4">
                    <div className={`w-10 h-5 flex items-center rounded-full p-1 cursor-pointer transition-colors ${user.status ? 'bg-emerald-500' : 'bg-surface-container-high'}`}>
                      <div className={`bg-white w-3.5 h-3.5 rounded-full shadow-md transform transition-transform ${user.status ? 'translate-x-5' : ''}`}></div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-right space-x-3">
                    <button onClick={() => openModal('edit', user)} className="text-primary hover:underline text-xs font-bold">编辑</button>
                    <button onClick={() => openModal('reset', user)} className="text-orange-600 hover:underline text-xs font-bold">重置密码</button>
                    <button onClick={() => openModal('delete', user)} className="text-error hover:underline text-xs font-bold">删除</button>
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
                {modalType === 'add' && '新增用户'}
                {modalType === 'edit' && '编辑用户'}
                {modalType === 'reset' && '重置密码'}
                {modalType === 'delete' && '删除用户'}
              </h3>
              <button onClick={closeModal} className="text-outline hover:text-on-surface transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {(modalType === 'add' || modalType === 'edit') && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">用户账号 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      value={formData.account} 
                      onChange={(e) => { setFormData({...formData, account: e.target.value}); if(errors.account) setErrors({...errors, account: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.account ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="请输入账号" 
                    />
                    {errors.account && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.account}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">真实姓名 <span className="text-red-500">*</span></label>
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
                    <label className="block text-xs font-bold text-outline uppercase mb-1">联系电话 <span className="text-red-500">*</span></label>
                    <input 
                      type="text" 
                      value={formData.phone} 
                      onChange={(e) => { setFormData({...formData, phone: e.target.value}); if(errors.phone) setErrors({...errors, phone: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.phone ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="请输入电话" 
                    />
                    {errors.phone && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.phone}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">所属角色 <span className="text-red-500">*</span></label>
                    <select 
                      value={formData.role} 
                      onChange={(e) => setFormData({...formData, role: e.target.value})}
                      className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                    >
                      <option value="管理员">管理员</option>
                      <option value="安保人员">安保人员</option>
                      <option value="校内人员">校内人员</option>
                    </select>
                  </div>
                </div>
              )}

              {modalType === 'reset' && (
                <div className="space-y-4">
                  <p className="text-sm text-on-surface-variant mb-4">
                    确定要将用户 <span className="font-bold text-on-surface">{selectedUser?.name}</span> 的密码重置为默认密码吗？
                  </p>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">新密码 <span className="text-red-500">*</span></label>
                    <input 
                      type="password" 
                      value={formData.password} 
                      onChange={(e) => { setFormData({...formData, password: e.target.value}); if(errors.password) setErrors({...errors, password: ''}); }}
                      className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${errors.password ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                      placeholder="请输入新密码"
                    />
                    {errors.password && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {errors.password}</p>}
                  </div>
                </div>
              )}

              {modalType === 'delete' && (
                <div>
                  <p className="text-sm text-on-surface-variant">
                    确定要删除用户 <span className="font-bold text-error">{selectedUser?.name}</span> 吗？此操作无法撤销。
                  </p>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-outline-variant/10 flex justify-end gap-3 bg-surface-container-lowest">
              <button onClick={closeModal} className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                取消
              </button>
              <button 
                onClick={handleSubmit} 
                className={`px-4 py-2 text-sm font-bold text-white rounded-lg shadow-sm transition-opacity hover:opacity-90 ${
                  modalType === 'delete' ? 'bg-error' : 'bg-primary'
                }`}
              >
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
