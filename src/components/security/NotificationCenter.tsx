import React, { useState } from 'react';
import { Bell, X } from 'lucide-react';

export const NotificationCenter: React.FC = () => {
  const [selectedNotification, setSelectedNotification] = useState<any>(null);

  const notifications = [
    {
      id: 1,
      title: '关于校运会期间部分路段封闭的通知',
      time: '2024-05-18 10:00',
      summary: '因举办春季运动会，5月20日至22日期间，体育馆周边道路将实行临时交通管制...',
      content: '因举办春季运动会，5月20日至22日期间，体育馆周边道路将实行临时交通管制。请各位教职工及访客车辆绕行至北门停车场。给您带来的不便敬请谅解。',
      isRead: false,
    },
    {
      id: 2,
      title: '系统升级维护公告',
      time: '2024-05-15 14:30',
      summary: '车辆管理系统将于本周五晚22:00-24:00进行升级维护，期间可能出现短暂断网...',
      content: '车辆管理系统将于本周五晚22:00-24:00进行升级维护，期间可能出现短暂断网。请各位安保人员注意手动核验进出车辆。',
      isRead: true,
    },
    {
      id: 3,
      title: '新增访客临时停车区',
      time: '2024-05-10 09:00',
      summary: '为缓解校内停车压力，即日起在西门附近新增50个访客临时停车位...',
      content: '为缓解校内停车压力，即日起在西门附近新增50个访客临时停车位。请安保人员引导访客车辆有序停放。',
      isRead: true,
    },
  ];

  return (
    <div className="p-6 max-w-3xl mx-auto w-full h-full flex flex-col relative">
      <div className="mb-6 flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-primary-container text-primary flex items-center justify-center">
          <Bell size={20} />
        </div>
        <h2 className="text-2xl font-black text-on-surface">停车资讯与通知</h2>
      </div>

      {/* 垂直流布局 */}
      <div className="space-y-4 flex-1 overflow-y-auto pb-6">
        {notifications.map((notif) => (
          <div 
            key={notif.id} 
            onClick={() => setSelectedNotification(notif)}
            className="bg-white p-5 rounded-xl shadow-sm border border-outline-variant/10 cursor-pointer hover:shadow-md transition-shadow relative"
          >
            {!notif.isRead && (
              <div className="absolute left-4 top-6 w-2 h-2 rounded-full bg-error"></div>
            )}
            <div className={`pl-4 ${!notif.isRead ? 'ml-2' : ''}`}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-on-surface text-lg">{notif.title}</h3>
                <span className="text-xs text-on-surface-variant font-medium">{notif.time}</span>
              </div>
              <p className="text-sm text-on-surface-variant line-clamp-2">{notif.summary}</p>
            </div>
          </div>
        ))}
      </div>

      {/* 详情弹出对话框 */}
      {selectedNotification && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-outline-variant/10 flex justify-between items-start bg-surface-container-lowest">
              <div>
                <h3 className="text-xl font-black text-on-surface mb-1">{selectedNotification.title}</h3>
                <p className="text-xs text-on-surface-variant font-medium">{selectedNotification.time}</p>
              </div>
              <button 
                onClick={() => setSelectedNotification(null)}
                className="p-2 text-on-surface-variant hover:bg-surface-container-low rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-6 text-sm text-on-surface leading-relaxed">
              {selectedNotification.content}
              {/* 模拟地图占位 */}
              {selectedNotification.id === 1 && (
                <div className="mt-6 w-full h-48 bg-surface-container rounded-lg border border-outline-variant/20 flex items-center justify-center text-outline-variant font-bold text-xs">
                  [详细地图区域]
                </div>
              )}
            </div>
            <div className="p-4 border-t border-outline-variant/10 bg-surface-container-lowest text-right">
              <button 
                onClick={() => setSelectedNotification(null)}
                className="px-6 py-2 bg-primary text-white font-bold rounded-lg hover:bg-primary/90 transition-colors"
              >
                我知道了
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
