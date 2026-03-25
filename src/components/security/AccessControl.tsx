import React, { useState } from 'react';
import { ArrowUpCircle, ShieldCheck, Lock, RefreshCw, Loader2 } from 'lucide-react';

// ==========================================
// RESTful API 接口预留 (API Stubs)
// ==========================================
const AccessControlAPI = {
  /**
   * 远程手动起杆
   * @method POST
   * @endpoint /api/v1/gates/:id/open
   */
  openGate: async (gateId: string) => {
    console.log(`[API Call] POST /api/v1/gates/${gateId}/open`);
    return new Promise(resolve => setTimeout(resolve, 3000));
  },
  /**
   * 紧急锁定
   * @method POST
   * @endpoint /api/v1/gates/:id/lock
   */
  lockGate: async (gateId: string) => {
    console.log(`[API Call] POST /api/v1/gates/${gateId}/lock`);
    return new Promise(resolve => setTimeout(resolve, 1000));
  },
  /**
   * 重置系统
   * @method POST
   * @endpoint /api/v1/gates/:id/reset
   */
  resetSystem: async (gateId: string) => {
    console.log(`[API Call] POST /api/v1/gates/${gateId}/reset`);
    return new Promise(resolve => setTimeout(resolve, 1500));
  }
};

export const AccessControl: React.FC = () => {
  const [isOpening, setIsOpening] = useState(false);
  const [isLocking, setIsLocking] = useState(false);
  const [isResetting, setIsResetting] = useState(false);

  const handleOpenGate = async () => {
    setIsOpening(true);
    try {
      await AccessControlAPI.openGate('A1');
    } catch (error) {
      console.error('Failed to open gate:', error);
    } finally {
      setIsOpening(false);
    }
  };

  const handleLockGate = async () => {
    setIsLocking(true);
    try {
      await AccessControlAPI.lockGate('A1');
    } catch (error) {
      console.error('Failed to lock gate:', error);
    } finally {
      setIsLocking(false);
    }
  };

  const handleResetSystem = async () => {
    setIsResetting(true);
    try {
      await AccessControlAPI.resetSystem('A1');
    } catch (error) {
      console.error('Failed to reset system:', error);
    } finally {
      setIsResetting(false);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col items-center justify-center h-full bg-surface-container-lowest relative">
      {/* 辅助信息 */}
      <div className="absolute top-6 right-6 bg-white p-4 rounded-xl shadow-sm border border-outline-variant/10 flex items-center gap-4">
        <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
          <ShieldCheck size={20} />
        </div>
        <div>
          <p className="text-xs font-bold text-outline uppercase">当前值班校门</p>
          <p className="text-sm font-black text-on-surface">东门主入口 A1 闸机</p>
          <p className="text-xs font-medium text-on-surface-variant mt-0.5">值班员：李安保</p>
        </div>
      </div>

      {/* 核心区域 */}
      <div className="flex flex-col items-center gap-8 w-full max-w-md">
        <h3 className="text-primary font-black text-2xl mb-2 flex items-center gap-3">
          <Lock size={28} />
          出入控制 (手动干预)
        </h3>
        
        <button
          onClick={handleOpenGate}
          disabled={isOpening}
          className={`w-full aspect-square max-w-[320px] rounded-[3rem] flex flex-col items-center justify-center gap-6 transition-all duration-300 shadow-2xl ${
            isOpening 
              ? 'bg-emerald-100 text-emerald-600 scale-95 shadow-inner' 
              : 'bg-gradient-to-br from-primary to-primary-container text-white hover:scale-105 hover:shadow-primary/30'
          }`}
        >
          <div className={`p-6 rounded-full ${isOpening ? 'bg-emerald-200/50' : 'bg-white/10'}`}>
            <ArrowUpCircle size={80} className={isOpening ? 'animate-bounce' : ''} />
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-3xl font-black tracking-widest">远程手动起杆</span>
            <p className={`text-sm font-medium ${isOpening ? 'text-emerald-600/80' : 'text-white/60'}`}>当前位置：东门入口 A1 闸机</p>
          </div>
        </button>

        {/* 状态显示 */}
        <div className="text-center h-8">
          {isOpening ? (
            <p className="text-lg font-bold text-emerald-500 animate-pulse flex items-center justify-center gap-2">
              <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
              正在开启...
            </p>
          ) : (
            <p className="text-lg font-bold text-outline-variant flex items-center justify-center gap-2">
              <span className="w-3 h-3 rounded-full bg-outline-variant"></span>
              道闸已关闭
            </p>
          )}
        </div>

        <div className="flex gap-4 w-full mt-4">
          <button 
            onClick={handleLockGate}
            disabled={isLocking || isOpening || isResetting}
            className="flex-1 py-4 bg-error/10 text-error rounded-2xl font-black text-sm uppercase flex items-center justify-center gap-2 border border-error/10 hover:bg-error/20 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLocking ? <Loader2 size={18} className="animate-spin" /> : <Lock size={18} />}
            紧急锁定
          </button>
          <button 
            onClick={handleResetSystem}
            disabled={isResetting || isOpening || isLocking}
            className="flex-1 py-4 bg-surface-container text-on-surface rounded-2xl font-black text-sm uppercase flex items-center justify-center gap-2 hover:bg-surface-container-high transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isResetting ? <Loader2 size={18} className="animate-spin" /> : <RefreshCw size={18} />}
            重置系统
          </button>
        </div>
      </div>
    </div>
  );
};
