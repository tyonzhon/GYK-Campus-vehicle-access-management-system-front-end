import React from 'react';
import { Database, HardDrive, RefreshCw, DownloadCloud } from 'lucide-react';

export const SystemMaintenance: React.FC = () => {
  const handleSync = async () => {
    try {
      // API Stub: Trigger system sync
      // await fetch('/api/admin/system/sync', { method: 'POST' });
      await new Promise(resolve => setTimeout(resolve, 800));
      alert('同步成功！');
    } catch (error) {
      console.error('Failed to sync:', error);
      alert('同步失败，请重试');
    }
  };

  const handleBackup = async () => {
    try {
      // API Stub: Trigger database backup
      // await fetch('/api/admin/system/backup', { method: 'POST' });
      await new Promise(resolve => setTimeout(resolve, 1500));
      alert('数据库备份成功！');
    } catch (error) {
      console.error('Failed to backup:', error);
      alert('备份失败，请重试');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full">
      {/* Top Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sync Settings Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-50 rounded-lg text-blue-600">
                <Database size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-on-surface">同步全部设置</h3>
                <p className="text-xs text-on-surface-variant mt-1">状态: <span className="font-black text-emerald-500">已同步</span></p>
              </div>
            </div>
          </div>
          <button 
            onClick={handleSync}
            className="w-full py-3 bg-blue-600 text-white text-sm font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <RefreshCw size={16} /> 立即同步
          </button>
        </div>

        {/* Database Backup Card */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10 flex flex-col justify-between">
          <div className="flex justify-between items-start mb-6">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-purple-50 rounded-lg text-purple-600">
                <HardDrive size={24} />
              </div>
              <div>
                <h3 className="font-bold text-lg text-on-surface">数据库备份</h3>
                <p className="text-xs text-on-surface-variant mt-1">最后备份时间: <span className="font-bold text-on-surface">2024-05-20 02:00:00</span></p>
              </div>
            </div>
          </div>
          <button 
            onClick={handleBackup}
            className="w-full py-3 bg-surface-container-high text-on-surface text-sm font-bold rounded-lg hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2 border border-outline-variant/20"
          >
            <DownloadCloud size={16} /> 立即备份
          </button>
        </div>
      </div>

      {/* Audit Logs Table */}
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-outline-variant/10 bg-surface-container-lowest">
          <h3 className="font-bold text-primary">系统操作日志</h3>
        </div>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">操作人</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">操作模块</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">操作描述</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">操作 IP</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">操作时间</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { user: 'admin (系统管理员)', module: '车辆档案', desc: '修改了车牌档案 [粤A·88888]', ip: '192.168.1.105', time: '2024-05-20 10:15:22' },
                { user: 'admin (系统管理员)', module: '缓存管理', desc: '执行了 [同步白名单到缓存] 操作', ip: '192.168.1.105', time: '2024-05-20 09:30:00' },
                { user: 'sub_admin (子账户)', module: '审批中心', desc: '同意了访客申请 [粤C·67890]', ip: '10.0.0.52', time: '2024-05-20 09:10:11' },
                { user: 'system (系统自动)', module: '数据库备份', desc: '执行了每日定时全量备份', ip: '127.0.0.1', time: '2024-05-20 02:00:00' },
              ].map((log, i) => (
                <tr key={i} className="border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors">
                  <td className="py-3 px-4 font-medium text-on-surface">{log.user}</td>
                  <td className="py-3 px-4 text-primary font-bold">{log.module}</td>
                  <td className="py-3 px-4 text-on-surface-variant">{log.desc}</td>
                  <td className="py-3 px-4 font-mono text-xs text-outline">{log.ip}</td>
                  <td className="py-3 px-4 text-on-surface-variant text-xs">{log.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {/* Pagination */}
        <div className="p-4 border-t border-outline-variant/10 flex items-center justify-between text-sm text-on-surface-variant bg-white">
          <span>共 4 条记录</span>
          <div className="flex gap-1">
            <button className="px-3 py-1 border border-outline-variant/20 rounded hover:bg-surface-container-low disabled:opacity-50" disabled>上一页</button>
            <button className="px-3 py-1 bg-primary text-white rounded">1</button>
            <button className="px-3 py-1 border border-outline-variant/20 rounded hover:bg-surface-container-low disabled:opacity-50" disabled>下一页</button>
          </div>
        </div>
      </div>
    </div>
  );
};
