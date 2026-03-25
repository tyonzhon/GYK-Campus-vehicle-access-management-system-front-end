import React, { useState } from 'react';
import { Edit2, Unlock, X, Loader2, AlertCircle } from 'lucide-react';

// ==========================================
// RESTful API 接口预留 (API Stubs)
// ==========================================
const ParkingAPI = {
  /**
   * 释放车位
   * @method POST
   * @endpoint /api/v1/parking/spots/:id/release
   */
  releaseSpot: async (id: string) => {
    console.log(`[API Call] POST /api/v1/parking/spots/${id}/release`);
    return new Promise(resolve => setTimeout(resolve, 500));
  },
  /**
   * 更新车位信息
   * @method PUT
   * @endpoint /api/v1/parking/spots/:id
   */
  updateSpot: async (id: string, data: any) => {
    console.log(`[API Call] PUT /api/v1/parking/spots/${id}`, data);
    return new Promise(resolve => setTimeout(resolve, 500));
  }
};

export const ParkingManagement: React.FC = () => {
  const [modalType, setModalType] = useState<'release' | 'edit' | null>(null);
  const [selectedSpot, setSelectedSpot] = useState<any>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [editZone, setEditZone] = useState('');

  const openModal = (type: 'release' | 'edit', spot?: any) => {
    setModalType(type);
    if (spot) {
      setSelectedSpot(spot);
      if (type === 'edit') setEditZone(spot.zone);
    }
  };

  const closeModal = () => {
    setModalType(null);
    setSelectedSpot(null);
    setEditZone('');
  };

  const handleSubmit = async () => {
    if (!selectedSpot) return;
    
    setIsSubmitting(true);
    try {
      if (modalType === 'release') {
        await ParkingAPI.releaseSpot(selectedSpot.id);
      } else if (modalType === 'edit') {
        await ParkingAPI.updateSpot(selectedSpot.id, { zone: editZone });
      }
      closeModal();
    } catch (error) {
      console.error('Failed to submit:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const zones = [
    { name: '行政楼区', total: 100, occupied: 85 },
    { name: '一号教学楼区', total: 200, occupied: 120 },
    { name: '图书馆区', total: 150, occupied: 145 },
    { name: '访客临时区', total: 50, occupied: 10 },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full relative">
      {/* Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {zones.map((zone, i) => {
          const remaining = zone.total - zone.occupied;
          const percent = (zone.occupied / zone.total) * 100;
          return (
            <div key={i} className="bg-white p-5 rounded-xl shadow-sm border border-outline-variant/10">
              <h3 className="text-sm font-bold text-on-surface mb-4">{zone.name}</h3>
              <div className="flex justify-between items-end mb-4">
                <div>
                  <p className="text-[10px] font-bold text-outline uppercase mb-1">剩余车位数</p>
                  <p className="text-3xl font-black text-emerald-500 leading-none">{remaining}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-on-surface-variant font-medium">总: {zone.total}</p>
                  <p className="text-xs text-on-surface-variant font-medium">已占: {zone.occupied}</p>
                </div>
              </div>
              <div className="w-full h-2 bg-surface-container-high rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${percent > 90 ? 'bg-error' : percent > 70 ? 'bg-orange-500' : 'bg-primary'}`} style={{ width: `${percent}%` }}></div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Management Table */}
      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="p-4 border-b border-outline-variant/10 flex justify-between items-center bg-surface-container-lowest">
          <h3 className="font-bold text-primary">具体车位列表</h3>
        </div>
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">车位编号</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">所属区域</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">当前状态</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">绑定车牌</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase text-right">操作</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {[
                { id: 'A-001', zone: '行政楼区', status: '占用', plate: '粤A·88888' },
                { id: 'A-002', zone: '行政楼区', status: '空闲', plate: '-' },
                { id: 'B-105', zone: '一号教学楼区', status: '占用', plate: '粤B·12345' },
                { id: 'V-012', zone: '访客临时区', status: '占用', plate: '粤C·67890' },
              ].map((spot, i) => (
                <tr key={i} className="border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors">
                  <td className="py-3 px-4 font-black text-on-surface">{spot.id}</td>
                  <td className="py-3 px-4 font-medium">{spot.zone}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-1 text-[10px] font-bold rounded-md ${spot.status === '空闲' ? 'bg-emerald-100 text-emerald-700' : 'bg-surface-container-high text-on-surface-variant'}`}>
                      {spot.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 font-medium text-primary">{spot.plate}</td>
                  <td className="py-3 px-4 text-right space-x-3">
                    <button onClick={() => openModal('release', spot)} className="text-orange-600 hover:underline text-xs font-bold inline-flex items-center gap-1" disabled={spot.status === '空闲'}><Unlock size={12}/> 手动释放车位</button>
                    <button onClick={() => openModal('edit', spot)} className="text-primary hover:underline text-xs font-bold inline-flex items-center gap-1"><Edit2 size={12}/> 修改车位区域</button>
                  </td>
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

      {/* Modals */}
      {modalType && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
            <div className="flex justify-between items-center p-6 border-b border-outline-variant/10">
              <h3 className="text-lg font-bold text-primary">
                {modalType === 'release' && '手动释放车位'}
                {modalType === 'edit' && '修改车位区域'}
              </h3>
              <button onClick={closeModal} className="text-outline hover:text-on-surface transition-colors">
                <X size={20} />
              </button>
            </div>
            
            <div className="p-6">
              {modalType === 'release' && (
                <div className="space-y-4">
                  <p className="text-sm text-on-surface-variant mb-4">
                    确定要手动释放车位 <span className="font-bold text-orange-600">{selectedSpot?.id}</span> 吗？
                  </p>
                  <p className="text-xs text-outline">
                    释放后，该车位状态将变为“空闲”，绑定的车牌号将被清除。
                  </p>
                </div>
              )}

              {modalType === 'edit' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">车位编号</label>
                    <input type="text" defaultValue={selectedSpot?.id || ''} disabled className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm cursor-not-allowed text-on-surface-variant" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-outline uppercase mb-1">所属区域</label>
                    <select 
                      value={editZone} 
                      onChange={(e) => setEditZone(e.target.value)}
                      className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm"
                    >
                      <option value="行政楼区">行政楼区</option>
                      <option value="一号教学楼区">一号教学楼区</option>
                      <option value="图书馆区">图书馆区</option>
                      <option value="访客临时区">访客临时区</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t border-outline-variant/10 flex justify-end gap-3 bg-surface-container-lowest">
              <button 
                onClick={closeModal} 
                disabled={isSubmitting}
                className="px-4 py-2 text-sm font-bold text-on-surface-variant hover:bg-surface-container-low rounded-lg transition-colors disabled:opacity-50"
              >
                取消
              </button>
              <button 
                onClick={handleSubmit} 
                disabled={isSubmitting}
                className={`px-4 py-2 text-sm font-bold text-white rounded-lg shadow-sm transition-opacity hover:opacity-90 flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed ${
                  modalType === 'release' ? 'bg-orange-600' : 'bg-primary'
                }`}
              >
                {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                确定
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
