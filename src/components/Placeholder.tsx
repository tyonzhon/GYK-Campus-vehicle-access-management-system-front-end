import React from 'react';
import { Construction } from 'lucide-react';
import { motion } from 'motion/react';

interface PlaceholderProps {
  title: string;
  description?: string;
}

export const Placeholder: React.FC<PlaceholderProps> = ({ title, description }) => {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-primary-container/10 p-8 rounded-full mb-6"
      >
        <Construction size={64} className="text-primary animate-pulse" />
      </motion.div>
      <h2 className="text-2xl font-black text-primary mb-2">{title}</h2>
      <p className="text-on-surface-variant max-w-md mx-auto">
        {description || "该模块正在开发中，敬请期待。我们将很快为您带来更完善的校园车辆管理体验。"}
      </p>
      <button className="mt-8 px-6 py-2 bg-primary text-white rounded-lg font-bold text-sm shadow-md hover:opacity-90 transition-opacity">
        返回首页
      </button>
    </div>
  );
};
