import React, { useState } from 'react';
import { School, UserPlus, Lock, User, AlertCircle, Loader2 } from 'lucide-react';
import { Role } from './Sidebar';

// ==========================================
// RESTful API 接口预留 (API Stubs)
// ==========================================
const AuthAPI = {
  /**
   * 用户登录
   * @method POST
   * @endpoint /api/v1/auth/login
   */
  login: async (username: string, password: string):Promise<{success: boolean, role?: Role, message?: string}> => {
    console.log('[API Call] POST /api/v1/auth/login', { username });
    return new Promise((resolve) => {
      setTimeout(() => {
        if (username.includes('admin')) {
          resolve({ success: true, role: 'admin' });
        } else if (username.includes('sec')) {
          resolve({ success: true, role: 'security' });
        } else if (username.includes('fac')) {
          resolve({ success: true, role: 'faculty' });
        } else {
          resolve({ success: false, message: '账号或密码错误' });
        }
      }, 800);
    });
  }
};

interface LoginProps {
  onLogin: (role: Role) => void;
}

export const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<{username?: string, password?: string, general?: string}>({});

  const validateForm = () => {
    const newErrors: {username?: string, password?: string} = {};
    let isValid = true;

    if (!username.trim()) {
      newErrors.username = '请输入账号';
      isValid = false;
    } else if (username.length < 3) {
      newErrors.username = '账号长度至少为3位';
      isValid = false;
    }

    if (!password) {
      newErrors.password = '请输入密码';
      isValid = false;
    } else if (password.length < 6) {
      newErrors.password = '密码长度至少为6位';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await AuthAPI.login(username, password);
      if (response.success && response.role) {
        onLogin(response.role);
      } else {
        setErrors({ general: response.message || '登录失败，请重试' });
      }
    } catch (error) {
      setErrors({ general: '网络错误，请稍后再试' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-surface flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="bg-white p-8 rounded-2xl shadow-2xl border border-outline-variant/10 w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-primary-container rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-inner">
            <School size={32} className="text-primary" />
          </div>
          <h1 className="text-2xl font-black text-primary tracking-tight">广应科</h1>
          <p className="text-sm font-medium text-on-surface-variant mt-1">校园车辆出入管理系统</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5" noValidate>
          {errors.general && (
            <div className="bg-red-50 text-red-500 p-3 rounded-xl text-sm flex items-center gap-2">
              <AlertCircle size={16} />
              {errors.general}
            </div>
          )}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-outline uppercase px-1">账号 <span className="text-red-500">*</span></label>
            <div className="relative">
              <input 
                type="text" 
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  if (errors.username || errors.general) setErrors(prev => ({ ...prev, username: undefined, general: undefined }));
                }}
                className={`w-full bg-surface-container-low border rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none transition-shadow ${errors.username ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                placeholder="admin / sec / fac"
              />
              <User size={18} className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.username ? 'text-red-500' : 'text-outline-variant'}`} />
            </div>
            {errors.username && (
              <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1">
                <AlertCircle size={12} /> {errors.username}
              </p>
            )}
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-outline uppercase px-1">密码 <span className="text-red-500">*</span></label>
            <div className="relative">
              <input 
                type="password" 
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password || errors.general) setErrors(prev => ({ ...prev, password: undefined, general: undefined }));
                }}
                className={`w-full bg-surface-container-low border rounded-xl px-4 py-3 pl-10 text-sm focus:outline-none transition-shadow ${errors.password ? 'border-red-500/50 ring-2 ring-red-500/20 focus:ring-red-500/50' : 'border-outline-variant/20 focus:ring-2 focus:ring-primary/40'}`} 
                placeholder="••••••••"
              />
              <Lock size={18} className={`absolute left-3 top-1/2 -translate-y-1/2 ${errors.password ? 'text-red-500' : 'text-outline-variant'}`} />
            </div>
            {errors.password && (
              <p className="text-[10px] text-red-500 px-1 flex items-center gap-1 mt-1">
                <AlertCircle size={12} /> {errors.password}
              </p>
            )}
          </div>
          <button 
            type="submit" 
            disabled={isSubmitting}
            className="w-full py-3 bg-primary text-white font-bold rounded-xl shadow-lg hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                登录中...
              </>
            ) : (
              '登录系统'
            )}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-outline-variant/10">
          <button 
            onClick={() => onLogin('visitor')}
            className="w-full py-2.5 bg-surface-container-high text-on-surface font-bold text-sm rounded-xl hover:bg-surface-container-highest transition-colors flex items-center justify-center gap-2"
          >
            <UserPlus size={16} />
            访客入校申请
          </button>
        </div>
      </div>
    </div>
  );
};
