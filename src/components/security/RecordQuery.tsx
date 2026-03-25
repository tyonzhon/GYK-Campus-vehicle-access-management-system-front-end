import React, { useState, useEffect } from 'react';
import { Search } from 'lucide-react';

export const RecordQuery: React.FC = () => {
  const [records, setRecords] = useState([
    { id: 1, plate: '粤A·88888', identity: '校内人员', direction: '进场', gate: '东门主入口', time: '2024-05-20 14:30:15' },
    { id: 2, plate: '粤B·12345', identity: '访客', direction: '离场', gate: '西门出口', time: '2024-05-20 14:28:02' },
    { id: 3, plate: '粤C·67890', identity: '外部', direction: '进场', gate: '北门入口', time: '2024-05-20 14:25:40' },
    { id: 4, plate: '粤A·99999', identity: '校内人员', direction: '离场', gate: '东门出口', time: '2024-05-20 14:20:11' },
  ]);

  // Simulate auto-refresh
  useEffect(() => {
    const interval = setInterval(() => {
      // Just re-setting the same records to trigger a visual refresh effect if needed,
      // or we could add a new record here in a real app.
      setRecords([...records]);
    }, 5000);
    return () => clearInterval(interval);
  }, [records]);

  const handleSearch = async () => {
    try {
      // API Stub: Fetch filtered records
      // await fetch('/api/security/records?plate=...&identity=...', { method: 'GET' });
      await new Promise(resolve => setTimeout(resolve, 500));
      alert('查询完成！');
    } catch (error) {
      console.error('Failed to query records:', error);
      alert('查询失败，请重试');
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full">
      {/* 数据看板 */}
      <div className="grid grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10 text-center">
          <p className="text-sm font-bold text-outline uppercase mb-2">今日入场总数</p>
          <p className="text-4xl font-black text-blue-600">856</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10 text-center">
          <p className="text-sm font-bold text-outline uppercase mb-2">今日离场总数</p>
          <p className="text-4xl font-black text-orange-500">742</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-outline-variant/10 text-center">
          <p className="text-sm font-bold text-outline uppercase mb-2">场内现存车辆</p>
          <p className="text-4xl font-black text-primary">114</p>
        </div>
      </div>

      {/* 搜索框与表格 */}
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-outline-variant/10 flex flex-wrap gap-4 items-center justify-between bg-surface-container-lowest">
          <h3 className="font-bold text-primary">实时通行记录</h3>
          <div className="flex flex-wrap gap-3 items-center">
            <div className="relative w-48">
              <input 
                type="text" 
                placeholder="车牌号" 
                className="w-full pl-10 pr-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
              />
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant" />
            </div>
            <select className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
              <option value="">全部身份</option>
              <option value="校内人员">校内人员</option>
              <option value="访客">访客</option>
              <option value="外部">外部</option>
            </select>
            <select className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40">
              <option value="">全部方向</option>
              <option value="进场">进场</option>
              <option value="离场">离场</option>
            </select>
            <input 
              type="date" 
              className="px-4 py-2 bg-surface-container-low border border-outline-variant/20 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
            />
            <button 
              onClick={handleSearch}
              className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg shadow-sm hover:opacity-90 flex items-center gap-2"
            >
              查询
            </button>
          </div>
        </div>
        
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车牌号</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">身份类型</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">进出方向</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">通行校门</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">通过精确时间</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {records.map((record) => (
                <tr key={record.id} className="border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors">
                  <td className="py-3 px-4 font-black text-on-surface">{record.plate}</td>
                  <td className="py-3 px-4 font-medium text-on-surface-variant">{record.identity}</td>
                  <td className="py-3 px-4 font-bold">
                    <span className={record.direction === '进场' ? 'text-blue-600' : 'text-orange-500'}>
                      {record.direction}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium">{record.gate}</td>
                  <td className="py-3 px-4 text-on-surface-variant font-mono text-xs">{record.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
