
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Auth: React.FC = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<'login' | 'register'>('register');

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen flex flex-col font-jakarta">
       {/* Top Bar */}
       <div className="flex items-center justify-between p-6">
          <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5">
             <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="flex items-center gap-2">
             <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-background-dark">
                <span className="material-symbols-outlined text-lg">pedal_bike</span>
             </div>
             <h2 className="font-black text-lg">RentByk</h2>
          </div>
          <div className="w-10"></div>
       </div>

       <div className="flex-1 max-w-md mx-auto w-full px-6 flex flex-col justify-center gap-8 py-10">
          <div className="text-center space-y-2">
             <h1 className="text-4xl font-black">Bắt đầu hành trình <br/><span className="text-primary italic">xanh của bạn</span></h1>
             <p className="text-gray-500 font-medium">Thuê xe đạp mọi lúc, mọi nơi</p>
          </div>

          {/* Tabs */}
          <div className="bg-white/50 dark:bg-white/5 p-1 rounded-full flex relative">
             <div className={`absolute top-1 bottom-1 w-[calc(50%-4px)] bg-white dark:bg-white/10 rounded-full shadow-sm transition-all duration-300 ${tab === 'register' ? 'translate-x-full' : 'translate-x-0'}`}></div>
             <button onClick={() => setTab('login')} className={`flex-1 py-4 text-sm font-bold relative z-10 transition-colors ${tab === 'login' ? 'text-black dark:text-white' : 'text-gray-400'}`}>Đăng nhập</button>
             <button onClick={() => setTab('register')} className={`flex-1 py-4 text-sm font-bold relative z-10 transition-colors ${tab === 'register' ? 'text-black dark:text-white' : 'text-gray-400'}`}>Đăng ký</button>
          </div>

          <form className="flex flex-col gap-5">
             <div className="space-y-2">
                <label className="text-sm font-bold ml-4">Email</label>
                <div className="relative">
                   <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">mail</span>
                   <input type="email" placeholder="tenban@example.com" className="w-full bg-white dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-6 text-sm" />
                </div>
             </div>
             <div className="space-y-2">
                <label className="text-sm font-bold ml-4">Mật khẩu</label>
                <div className="relative">
                   <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">lock</span>
                   <input type="password" placeholder="••••••••" className="w-full bg-white dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-12 text-sm" />
                   <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px] cursor-pointer">visibility_off</span>
                </div>
             </div>
             {tab === 'register' && (
                <div className="space-y-2">
                   <label className="text-sm font-bold ml-4">Xác nhận mật khẩu</label>
                   <div className="relative">
                      <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px]">lock_reset</span>
                      <input type="password" placeholder="••••••••" className="w-full bg-white dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-12 text-sm" />
                      <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 text-[20px] cursor-pointer">visibility_off</span>
                   </div>
                </div>
             )}

             {tab === 'register' && (
                <div className="flex gap-3 px-2">
                   <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary" id="terms" />
                   <label htmlFor="terms" className="text-sm text-gray-400 font-medium leading-relaxed">
                      Tôi đồng ý với <span className="text-primary font-bold">Điều khoản</span> và <span className="text-primary font-bold">Chính sách bảo mật</span> của RentByk.
                   </label>
                </div>
             )}

             <button type="button" onClick={() => navigate('/')} className="w-full bg-primary hover:bg-primary-hover text-background-dark font-black py-4 rounded-2xl shadow-lg shadow-primary/20 mt-4 transition-all active:scale-95">
                {tab === 'register' ? 'Đăng ký tài khoản' : 'Đăng nhập'}
             </button>
          </form>

          <div className="relative text-center">
             <div className="absolute inset-x-0 top-1/2 h-px bg-slate-100 dark:bg-white/5"></div>
             <span className="relative z-10 bg-background-light dark:bg-background-dark px-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Hoặc tiếp tục với</span>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <button className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 font-bold text-sm shadow-sm hover:bg-gray-50">
                <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" /> Google
             </button>
             <button className="flex items-center justify-center gap-3 p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 font-bold text-sm shadow-sm hover:bg-gray-50">
                <span className="material-symbols-outlined text-blue-600">facebook</span> Facebook
             </button>
          </div>

          <p className="text-center text-sm font-medium text-gray-400">
             {tab === 'register' ? 'Đã có tài khoản?' : 'Chưa có tài khoản?'} <button onClick={() => setTab(tab === 'login' ? 'register' : 'login')} className="text-primary font-black ml-1">{tab === 'register' ? 'Đăng nhập ngay' : 'Đăng ký ngay'}</button>
          </p>
       </div>
    </div>
  );
};

export default Auth;
