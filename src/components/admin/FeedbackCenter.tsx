import React, { useState } from 'react';
import { MessageSquare, CheckCircle2, Clock, X, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../../lib/utils';

export interface Feedback {
  id: number;
  sender: string;
  time: string;
  content: string;
  status: 'unread' | 'read';
}

interface FeedbackCenterProps {
  feedbacks: Feedback[];
  onMarkAsRead?: (id: number) => void;
}

export const FeedbackCenter: React.FC<FeedbackCenterProps> = ({ feedbacks, onMarkAsRead }) => {
  const [selectedFeedback, setSelectedFeedback] = useState<Feedback | null>(null);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full flex flex-col gap-6 h-full">
      <div className="bg-white p-4 rounded-xl shadow-sm border border-outline-variant/10 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-primary/10 rounded-lg text-primary">
            <MessageSquare size={20} />
          </div>
          <div>
            <h2 className="text-lg font-black text-primary tracking-tight">消息反馈中心</h2>
            <p className="text-xs text-on-surface-variant font-medium">接收并处理校内人员的反馈与求助</p>
          </div>
        </div>
        <div className="flex gap-4">
          <div className="text-center">
            <p className="text-[10px] font-bold text-outline uppercase">未读消息</p>
            <p className="text-xl font-black text-error">{feedbacks.filter(f => f.status === 'unread').length}</p>
          </div>
          <div className="w-px h-10 bg-outline-variant/20"></div>
          <div className="text-center">
            <p className="text-[10px] font-bold text-outline uppercase">总消息数</p>
            <p className="text-xl font-black text-primary">{feedbacks.length}</p>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-outline-variant/10 overflow-hidden flex-1 flex flex-col">
        <div className="overflow-x-auto flex-1">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-container-low border-b border-outline-variant/10">
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase w-48">发送人</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase w-48">发送时间</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase">消息内容</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase w-24">状态</th>
                <th className="py-3 px-4 text-xs font-bold text-outline uppercase text-right w-32">操作</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {feedbacks.length === 0 ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-on-surface-variant">暂无任何消息反馈</td>
                </tr>
              ) : (
                feedbacks.map((fb) => (
                  <tr 
                    key={fb.id} 
                    onClick={() => setSelectedFeedback(fb)}
                    className={cn(
                      "border-b border-outline-variant/5 hover:bg-surface-container-lowest transition-colors cursor-pointer",
                      fb.status === 'unread' ? 'bg-primary/5' : ''
                    )}
                  >
                    <td className="py-4 px-4 font-bold text-on-surface">{fb.sender}</td>
                    <td className="py-4 px-4 text-on-surface-variant text-xs font-mono">{fb.time}</td>
                    <td className="py-4 px-4 text-on-surface-variant max-w-xs truncate" title={fb.content}>{fb.content}</td>
                    <td className="py-4 px-4">
                      <span className={cn(
                        "px-2 py-1 text-[10px] font-bold rounded-md border",
                        fb.status === 'unread' ? "bg-error/10 text-error border-error/20" : "bg-surface-container-high text-on-surface-variant border-outline-variant/20"
                      )}>
                        {fb.status === 'unread' ? '未读' : '已读'}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedFeedback(fb);
                        }}
                        className="text-primary hover:underline text-xs font-bold inline-flex items-center gap-1"
                      >
                        <Eye size={14} /> 查看详情
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {selectedFeedback && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-outline-variant/10 flex justify-between items-center shrink-0">
                <h3 className="text-lg font-bold text-primary flex items-center gap-2">
                  <MessageSquare size={20} />
                  反馈详情
                </h3>
                <button onClick={() => setSelectedFeedback(null)} className="text-outline hover:text-on-surface">
                  <X size={20} />
                </button>
              </div>
              
              <div className="p-6 space-y-4 overflow-y-auto">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-on-surface">{selectedFeedback.sender}</span>
                  <span className="text-xs text-outline font-mono">{selectedFeedback.time}</span>
                </div>
                
                <div className="w-full h-px bg-outline-variant/20"></div>
                
                <div>
                  <p className="text-xs font-bold text-outline uppercase mb-2">消息内容</p>
                  <div className="bg-surface-container-lowest p-4 rounded-xl border border-outline-variant/10">
                    <p className="text-sm text-on-surface-variant leading-relaxed whitespace-pre-wrap break-words">
                      {selectedFeedback.content}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="p-6 bg-surface-container-lowest border-t border-outline-variant/10 flex justify-end gap-3 shrink-0">
                <button 
                  onClick={() => setSelectedFeedback(null)} 
                  className="px-4 py-2 text-sm font-bold text-on-surface hover:bg-surface-container-low rounded-lg transition-colors"
                >
                  关闭
                </button>
                {selectedFeedback.status === 'unread' && (
                  <button 
                    onClick={() => {
                      onMarkAsRead?.(selectedFeedback.id);
                      setSelectedFeedback(null);
                    }} 
                    className="px-6 py-2 text-sm font-bold text-white bg-primary hover:opacity-90 rounded-lg transition-opacity shadow-sm flex items-center gap-2"
                  >
                    <CheckCircle2 size={16} />
                    标记为已读
                  </button>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
