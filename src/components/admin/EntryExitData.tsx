import React, { useState } from 'react';
import { Search, Calendar, Filter, Download, X, AlertCircle } from 'lucide-react';

export const EntryExitData: React.FC = () => {
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const [exportDate, setExportDate] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [exportError, setExportError] = useState('');

  const handleFilter = async () => {
    try {
      // API Stub: Fetch filtered entry/exit data
      // await fetch('/api/admin/entry-exit-data?plate=...&startDate=...', { method: 'GET' });
      await new Promise(resolve => setTimeout(resolve, 500));
      alert('筛选完成！');
    } catch (error) {
      console.error('Failed to filter data:', error);
      alert('筛选失败，请重试');
    }
  };

  const handleExport = async () => {
    if (!exportDate) {
      setExportError('请选择导出日期');
      return;
    }

    setIsSubmitting(true);
    try {
      // Mocking the download for demonstration
      console.log('[API Call] Exporting EntryExit CSV', exportDate);
      await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate generation time
      
      const headers = "流水单号,车牌号,车辆类型,进出类型,通行校门,通行精确时间\n";
      const mockData = [
        ["FL-20240520-001", "粤A·88888", "教职工车辆", "进场", "东门", "2024-05-20 08:30:15"],
        ["FL-20240520-002", "粤B·12345", "学生车辆", "离场", "西门", "2024-05-20 08:35:22"],
        ["FL-20240520-003", "粤C·67890", "校外访客", "进场", "北门", "2024-05-20 09:12:05"]
      ];
      
      const csvContent = headers + mockData.map(row => row.join(",")).join("\n");
      
      // Add UTF-8 BOM for Excel compatibility with Chinese characters
      const blob = new Blob(["\ufeff" + csvContent], { type: 'text/csv;charset=utf-8;' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `进出记录导出_${exportDate}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      alert('导出成功！CSV文件已开始下载。');
      setIsExportModalOpen(false);
      setExportDate('');
    } catch (error) {
      console.error('Failed to export data:', error);
      alert('导出失败，请重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full relative">
      {/* Filters */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-outline-variant/10 flex flex-wrap gap-4 items-center justify-between">
        <div className="flex flex-wrap gap-4 items-center">
          <input 
            type="text" 
            placeholder="车牌号搜索" 
            className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
          />
          <div className="flex items-center bg-surface-container-low border border-outline-variant/20 rounded-lg px-3">
            <Calendar size={16} className="text-outline-variant" />
            <input type="date" className="px-2 py-2 bg-transparent text-sm focus:outline-none" />
            <span className="text-outline-variant">-</span>
            <input type="date" className="px-2 py-2 bg-transparent text-sm focus:outline-none" />
          </div>
          <select className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
            <option value="">全部出入类型</option>
            <option value="in">进场</option>
            <option value="out">离场</option>
          </select>
          <select className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
            <option value="">全部校门</option>
            <option value="east">东门</option>
            <option value="west">西门</option>
            <option value="north">北门</option>
          </select>
          <button 
            onClick={handleFilter}
            className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg shadow-sm hover:opacity-90 flex items-center gap-2"
          >
            <Search size={16} /> 筛选
          </button>
        </div>
        
        <button 
          onClick={() => setIsExportModalOpen(true)}
          className="px-4 py-2 bg-surface-container-high text-on-surface text-sm font-bold rounded-lg hover:bg-surface-container-highest flex items-center gap-2"
        >
          <Download size={16} /> 批量导出 CSV
        </button>
      </div>

      {/* Data Table */}
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-outline-variant/10 bg-surface-container-lowest">
          <p className="text-xs font-bold text-on-surface-variant">
            今日总通行车次：<span className="text-primary font-black">1240</span> 次，
            进场：<span className="text-blue-600 font-black">600</span> 次，
            离场：<span className="text-orange-500 font-black">640</span> 次
          </p>
        </div>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">流水单号</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车牌号</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车辆类型</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">进出类型</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">通行校门</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">通行精确时间</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">抓拍图片</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { id: 'FL-20240520-001', plate: '粤A·88888', type: '教职工车辆', action: '进场', gate: '东门', time: '2024-05-20 08:30:15' },
                { id: 'FL-20240520-002', plate: '粤B·12345', type: '学生车辆', action: '离场', gate: '西门', time: '2024-05-20 08:35:22' },
                { id: 'FL-20240520-003', plate: '粤C·67890', type: '校外访客', action: '进场', gate: '北门', time: '2024-05-20 09:12:05' },
              ].map((record, i) => (
                <tr key={i} className="border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-outline">{record.id}</td>
                  <td className="py-3 px-4 font-black text-on-surface">{record.plate}</td>
                  <td className="py-3 px-4 text-on-surface-variant font-medium">{record.type}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-md ${record.action === '进场' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
                      {record.action}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium">{record.gate}</td>
                  <td className="py-3 px-4 text-on-surface-variant">{record.time}</td>
                  <td className="py-3 px-4">
                    <div className="w-12 h-8 bg-surface-container rounded overflow-hidden border border-outline-variant/20">
                      <img src={`https://picsum.photos/seed/car${i}/100/60`} alt="抓拍" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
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
      {isExportModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant/10">
              <h3 className="text-lg font-bold text-primary">批量导出进出记录 CSV</h3>
              <button onClick={() => setIsExportModalOpen(false)} className="text-outline hover:text-on-surface transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              <div className="space-y-4">
                <p className="text-sm text-on-surface-variant mb-4">
                  请选择需要导出的数据时间范围。
                </p>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-1">导出日期 <span className="text-red-500">*</span></label>
                  <input 
                    type="date" 
                    value={exportDate} 
                    onChange={(e) => { setExportDate(e.target.value); if(exportError) setExportError(''); }}
                    className={`w-full bg-surface-container-low border rounded-lg px-4 py-2.5 text-sm focus:outline-none transition-shadow ${exportError ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                  />
                  {exportError && <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1"><AlertCircle size={12} /> {exportError}</p>}
                </div>
              </div>
            </div>

            <div className="p-6 border-t border-outline-variant/10 flex justify-end gap-3 bg-surface-container-lowest">
              <button onClick={() => setIsExportModalOpen(false)} className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors">
                取消
              </button>
              <button 
                onClick={handleExport} 
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-bold text-white bg-primary rounded-lg shadow-sm transition-all hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSubmitting && <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>}
                {isSubmitting ? '正在导出...' : '确认导出'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
