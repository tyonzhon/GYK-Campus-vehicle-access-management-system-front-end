import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Monitor, 
  ArrowUpCircle, 
  Lock, 
  RefreshCw, 
  LogIn, 
  LogOut, 
  Scan,
  History,
  AlertTriangle,
  Bell,
  Camera,
  Eye,
  X,
  Loader2
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

// ==========================================
// RESTful API 接口预留 (API Stubs)
// ==========================================
const SecurityAPI = {
  /**
   * 拦截车辆
   * @method POST
   * @endpoint /api/v1/security/alerts/:id/intercept
   */
  interceptVehicle: async (alertId: string) => {
    console.log(`[API Call] POST /api/v1/security/alerts/${alertId}/intercept`);
    return new Promise(resolve => setTimeout(resolve, 800));
  },
  /**
   * 标记误报
   * @method POST
   * @endpoint /api/v1/security/alerts/:id/false-alarm
   */
  markFalseAlarm: async (alertId: string, reason: string, details: string) => {
    console.log(`[API Call] POST /api/v1/security/alerts/${alertId}/false-alarm`, { reason, details });
    return new Promise(resolve => setTimeout(resolve, 800));
  }
};

export const SecurityCenter: React.FC = () => {
  const [alertModalType, setAlertModalType] = useState<'intercept' | 'falseAlarm' | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [falseAlarmReason, setFalseAlarmReason] = useState('车牌识别错误');
  const [falseAlarmDetails, setFalseAlarmDetails] = useState('');

  const handleIntercept = async () => {
    setIsSubmitting(true);
    try {
      await SecurityAPI.interceptVehicle('ALERT-001');
      setAlertModalType(null);
    } catch (error) {
      console.error('Failed to intercept:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleFalseAlarm = async () => {
    setIsSubmitting(true);
    try {
      await SecurityAPI.markFalseAlarm('ALERT-001', falseAlarmReason, falseAlarmDetails);
      setAlertModalType(null);
    } catch (error) {
      console.error('Failed to mark false alarm:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 grid grid-cols-12 gap-6 flex-1 overflow-y-auto max-w-[1600px] mx-auto w-full">
      {/* Left Monitor Panel: Monitoring Workbench */}
      <section className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        <div className="flex justify-between items-center bg-white p-4 rounded-2xl shadow-sm border border-outline-variant/5">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Monitor size={20} />
            </div>
            <div>
              <h3 className="text-lg font-black text-primary tracking-tight">监控工作台</h3>
              <p className="text-xs text-on-surface-variant font-medium">当前在线摄像头：24 / 24 | 运行状态：<span className="text-emerald-600">良好</span></p>
            </div>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-surface-container text-on-surface text-xs font-bold rounded-lg hover:bg-surface-container-high transition-colors flex items-center gap-2">
              <RefreshCw size={14} />
              刷新画面
            </button>
            <button className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center gap-2 shadow-md">
              <Eye size={14} />
              全屏监控
            </button>
          </div>
        </div>

        {/* Main Feed */}
        <div className="relative group bg-black aspect-video rounded-2xl overflow-hidden shadow-2xl border-4 border-primary/10">
          <img 
            src="https://picsum.photos/seed/security_main/1280/720" 
            alt="Main Feed" 
            className="w-full h-full object-cover opacity-90"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none">
            <div className="flex justify-between items-start">
              <div className="bg-black/70 backdrop-blur-xl px-5 py-3 rounded-xl border border-white/20 shadow-2xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                  <p className="text-white text-xs font-black tracking-widest uppercase">CAM_01: 东门入口 A1</p>
                </div>
                <p className="text-white/60 text-[10px] font-mono">2024-05-20 14:32:15 • 1080P • 60FPS</p>
              </div>
              <div className="bg-error/90 backdrop-blur-md px-4 py-2 rounded-lg text-white font-black text-xs flex items-center gap-2 shadow-lg">
                REC ●
              </div>
            </div>

            <div className="flex items-end justify-between">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-primary/95 backdrop-blur-2xl p-6 rounded-2xl border border-white/20 shadow-2xl max-w-md w-full"
              >
                <div className="flex items-center gap-2 mb-3">
                  <Scan size={16} className="text-white/70" />
                  <span className="text-white/70 text-[10px] font-black uppercase tracking-widest">AI 智能车牌识别</span>
                </div>
                <div className="flex items-center gap-6">
                  <div className="bg-white px-4 py-2 rounded-xl text-primary font-black text-3xl tracking-tighter shadow-inner border-2 border-primary/20">
                    粤A · B67890
                  </div>
                  <div className="text-white">
                    <p className="font-black text-xl leading-tight">教职工车辆</p>
                    <p className="text-xs text-white/60 mt-1 font-medium">所属部门: 信息工程学院</p>
                  </div>
                </div>
              </motion.div>
              <div className="flex gap-3">
                <div className="w-14 h-14 border-2 border-white/30 rounded-2xl flex items-center justify-center bg-black/40 backdrop-blur-md hover:bg-black/60 transition-colors pointer-events-auto cursor-pointer">
                  <Camera size={24} className="text-white" />
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_rgba(0,0,0,0.4)_100%)] pointer-events-none"></div>
        </div>

        {/* Secondary Feeds */}
        <div className="grid grid-cols-3 gap-6">
          {[
            { name: '西门出口', cam: 'CAM_02' },
            { name: '北门入口', cam: 'CAM_03' },
            { name: '停车场 B区', cam: 'CAM_04' }
          ].map((item, i) => (
            <div key={i} className="bg-black aspect-video rounded-2xl relative overflow-hidden group border border-outline-variant/10 shadow-lg cursor-pointer">
              <img 
                src={`https://picsum.photos/seed/cam_sec_${i}/400/225`} 
                alt={item.name} 
                className="w-full h-full object-cover opacity-70 group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 left-3 bg-black/70 backdrop-blur-md px-3 py-1 rounded-lg text-[10px] font-black text-white uppercase border border-white/10">
                {item.cam}: {item.name}
              </div>
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Right Control Panel: Alerts */}
      <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        {/* Early Warning Processing Center */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-error/5 p-6 rounded-2xl border border-error/20 shadow-sm flex flex-col gap-4"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-error/10 rounded-xl text-error">
              <ShieldAlert size={32} />
            </div>
            <div className="flex-1">
              <h3 className="text-error font-black text-lg tracking-tight">预警处理中心</h3>
              <p className="text-error/80 text-xs mt-1 font-medium leading-relaxed">
                发现异常：<span className="font-black underline">粤A 88888</span> (黑名单车辆) 正在尝试从北门入校。
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setAlertModalType('intercept')}
              className="flex-1 py-2.5 bg-error text-white text-xs font-black rounded-xl hover:opacity-90 transition-opacity shadow-lg shadow-error/20"
            >
              立即拦截
            </button>
            <button 
              onClick={() => setAlertModalType('falseAlarm')}
              className="flex-1 py-2.5 bg-white text-error border border-error/20 text-xs font-black rounded-xl hover:bg-error/5 transition-colors"
            >
              误报处理
            </button>
          </div>
        </motion.div>
      </aside>

      {/* Alert Modals */}
      <AnimatePresence>
        {alertModalType === 'intercept' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center bg-error/5">
                <div className="flex items-center gap-3">
                  <ShieldAlert className="text-error" size={24} />
                  <h3 className="text-lg font-bold text-error">确认拦截车辆</h3>
                </div>
                <button onClick={() => setAlertModalType(null)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-on-surface-variant">
                  您即将对车牌号为 <span className="font-black text-on-surface">粤A 88888</span> 的车辆执行拦截操作。
                </p>
                <div className="p-4 bg-surface-container-low rounded-lg border border-outline-variant/20">
                  <p className="text-xs font-bold text-outline uppercase mb-2">执行动作</p>
                  <ul className="text-sm space-y-2 text-on-surface-variant">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-error"></div>
                      锁定北门入口道闸
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-error"></div>
                      记录拦截日志并上报
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-error"></div>
                      通知现场安保人员前往处理
                    </li>
                  </ul>
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end gap-3">
                <button 
                  onClick={() => setAlertModalType(null)} 
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low rounded-lg transition-colors disabled:opacity-50"
                >
                  取消
                </button>
                <button 
                  onClick={handleIntercept} 
                  disabled={isSubmitting}
                  className="px-6 py-2 text-sm font-bold text-white bg-error hover:opacity-90 rounded-lg transition-opacity shadow-sm flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                  确认执行拦截
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {alertModalType === 'falseAlarm' && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center">
                <h3 className="text-lg font-bold text-primary">误报处理</h3>
                <button onClick={() => setAlertModalType(null)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              <div className="p-6 space-y-4">
                <p className="text-sm text-on-surface-variant">
                  请说明将此预警标记为误报的原因，以便优化系统识别算法。
                </p>
                <div>
                  <label className="block text-xs font-bold text-outline uppercase mb-2">误报原因</label>
                  <select 
                    value={falseAlarmReason}
                    onChange={(e) => setFalseAlarmReason(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-2.5 text-sm mb-3 focus:outline-none focus:ring-2 focus:ring-primary/40"
                  >
                    <option value="车牌识别错误">车牌识别错误</option>
                    <option value="车辆已解封/白名单">车辆已解封/白名单</option>
                    <option value="系统测试">系统测试</option>
                    <option value="其他原因">其他原因</option>
                  </select>
                  <textarea 
                    rows={3}
                    value={falseAlarmDetails}
                    onChange={(e) => setFalseAlarmDetails(e.target.value)}
                    className="w-full bg-surface-container-low border border-outline-variant/20 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/40" 
                    placeholder="补充说明（选填）..." 
                  />
                </div>
              </div>
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end gap-3">
                <button 
                  onClick={() => setAlertModalType(null)} 
                  disabled={isSubmitting}
                  className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low rounded-lg transition-colors disabled:opacity-50"
                >
                  取消
                </button>
                <button 
                  onClick={handleFalseAlarm} 
                  disabled={isSubmitting}
                  className="px-6 py-2 text-sm font-bold text-white bg-primary hover:opacity-90 rounded-lg transition-opacity shadow-sm flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  {isSubmitting && <Loader2 size={16} className="animate-spin" />}
                  提交处理
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
