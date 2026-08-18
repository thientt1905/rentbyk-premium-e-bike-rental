
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Order } from '../types';

const OrderHistory: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState<string>('Tất cả');

  const orders: Order[] = [
    { id: 'ORD-23-001', bikeName: 'Mountain Bike X200', status: 'Renting', date: '24/10/2023 - 26/10/2023', amount: '500.000 đ', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCZRBrrKwi20B-0ok2ynWVfmsIQVstC8r-cAbCbWMZk-LC53j6TE7YN7zYiLw1CySvOn2Qf8nzny-XatcOSybeVIfwwGIkyxtIMYMNxN7n_Pn7K_voVJGykUbovx3kt3UswyJp7ON24ozHYRPpJZoBsNFZEAccOndot99s9ZumkwMbXryW3AJQEkIyRFhPnmHE1MDt6othpsXOnBi88MzLkvTaA9tV5memi4K57NYsJvIA2-UEWEETovkvOQxqMeuKr5eyUjVIhbU' },
    { id: 'ORD-23-002', bikeName: 'City Cruiser Classic', status: 'Pending', date: 'Đặt: 20/10/2023', amount: '3.500.000 đ', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUXlFEJSIW6I6ioWVgpOtzSYYtH32vPBpSm7xdujE64JYVM1SmnDmNGJav_YwgzdwYSr_59kGV-RdmfDsFzr0-7dSFiMq_Dnsy8khNZFaoXLmHXTKKgWxz4miQDAOhrkDxDgDHs98QJzNmSSR0CrfP_nkeMiwPTMN1ycKAZfE1_Bf8VrtrND2sd5oZuPNI9I4kU8wiiull-fay-IaejQ5mGLqIReNzG8ckMI-2C4ND4JH48zJOo5l9gEj8VmpHJ7s5RMjwQI-Nob8' },
    { id: 'ORD-23-003', bikeName: 'Mũ bảo hiểm & Găng tay', status: 'Completed', date: '15/09/2023', amount: '200.000 đ', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBoxIryRtKB4wjgonYDO3I6V_2BdlsWW6LHYFs9R3mgnz4zJC1IM-dt-gq8AB7_H8IXUIlgDaOgUw4CYvpq-ROmKd0E_f6vXxEeFGJ-p1yZwx-Vqovs9qcw063Qx5O2qIaQ4PHYTiM27PUIIY6VBw60f2AYCJArrYo4_ZRv5nCYvma5lZsyFcALhhO391-qUCgJHqLURsxdpwLUOTvAJtPTPjSg5J8yzeE76Z8uSGZG0ywoirY784TEqij0HGLqyLPTvDJbbWXvHqo' },
    { id: 'ORD-23-004', bikeName: 'Tour xe đạp Đà Lạt', status: 'Cancelled', date: 'Hủy ngày: 01/09/2023', amount: '1.200.000 đ', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA-VYwIMj-PkVKORYAvxc2MxD-6Ss0VjUNFD-JkTZot8B3ZLBgn_gclu7YLbzCpceHCUjk_VL_TWT6fZmzAJ7HOfHWHaJfDe2FviIbLYhJ0gS15lW6iiPXSuS_LI0DDfgQvB7SCiqvVuvlcuxscc4PDsJ4YoB1l09_2GM8svDpImbAjqHJCVgkYDTd5nRb3h6tiqXla-_EJ9HO3mL10h6eFBt6NT1LFYQTy_exqEO-VKPOoQneRynlxJdfoPVeQodgP2dXC-nSqi90' },
  ];

  const categories = ['Tất cả', 'Đang thuê', 'Chờ xử lý', 'Đã hoàn thành', 'Đã hủy'];

  const getStatusStyle = (status: string) => {
    switch(status) {
      case 'Renting': return 'bg-primary/20 text-green-700 dark:text-primary';
      case 'Pending': return 'bg-orange-100 text-orange-600';
      case 'Completed': return 'bg-gray-100 text-gray-500';
      case 'Cancelled': return 'bg-red-50 text-red-500';
      default: return 'bg-gray-100 text-gray-500';
    }
  };

  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'Renting': return 'Đang thuê';
      case 'Pending': return 'Chờ xử lý';
      case 'Completed': return 'Đã hoàn thành';
      case 'Cancelled': return 'Đã hủy';
      default: return status;
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
       <header className="sticky top-0 z-50 bg-white/95 dark:bg-surface-dark/95 backdrop-blur-sm shadow-sm">
          <div className="flex items-center p-4 max-w-7xl mx-auto">
             <button onClick={() => navigate(-1)} className="w-10 h-10 rounded-full flex items-center justify-center hover:bg-black/5 dark:hover:bg-white/5">
                <span className="material-symbols-outlined">arrow_back</span>
             </button>
             <h1 className="flex-1 text-center font-black text-lg mr-10">Lịch sử Đơn hàng</h1>
          </div>
          <div className="w-full overflow-x-auto no-scrollbar px-4 pb-4 border-b border-slate-100 dark:border-white/5">
             <div className="flex gap-3 min-w-max mx-auto max-w-7xl">
                {categories.map(cat => (
                   <button 
                     key={cat} 
                     onClick={() => setFilter(cat)}
                     className={`px-5 py-2 rounded-full text-sm font-bold transition-all ${filter === cat ? 'bg-primary text-background-dark shadow-lg shadow-primary/20' : 'bg-white dark:bg-surface-dark border border-slate-100 dark:border-white/5 text-gray-500'}`}
                   >
                      {cat}
                   </button>
                ))}
             </div>
          </div>
       </header>

       <main className="max-w-7xl mx-auto p-4 md:p-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {orders.map(order => (
             <article key={order.id} className="group bg-white dark:bg-surface-dark rounded-3xl p-4 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all border border-slate-100 dark:border-white/5 flex flex-col sm:flex-row gap-4 overflow-hidden">
                <div className="flex-1 flex flex-col justify-between gap-4">
                   <div className="space-y-2">
                      <div className="flex items-center gap-2">
                         <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-md ${getStatusStyle(order.status)}`}>
                            {getStatusLabel(order.status)}
                         </span>
                         <span className="text-[10px] text-gray-400 font-bold">#{order.id}</span>
                      </div>
                      <h3 className="font-black text-lg leading-tight">{order.bikeName}</h3>
                      <p className="text-xs text-gray-500 flex items-center gap-1">
                         <span className="material-symbols-outlined text-[14px]">calendar_month</span> {order.date}
                      </p>
                      <p className="text-base font-black text-primary mt-2">{order.amount}</p>
                   </div>
                   <button className="bg-background-light dark:bg-white/5 px-6 py-2.5 rounded-full text-xs font-black flex items-center justify-center gap-2 hover:bg-primary hover:text-background-dark transition-all w-fit">
                      {order.status === 'Completed' ? 'Mua lại' : 'Chi tiết'} 
                      <span className="material-symbols-outlined text-[16px]">{order.status === 'Completed' ? 'replay' : 'arrow_forward'}</span>
                   </button>
                </div>
                <div className="w-full sm:w-40 aspect-video sm:aspect-square bg-background-light dark:bg-background-dark rounded-2xl overflow-hidden self-center">
                   <img src={order.image} alt={order.bikeName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
             </article>
          ))}
       </main>

       {/* Mobile Nav */}
       <nav className="fixed bottom-0 inset-x-0 p-4 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 md:hidden z-50">
          <div className="flex justify-between items-center max-w-md mx-auto px-4">
             <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined">home</span>
                <span className="text-[10px] font-bold">Trang chủ</span>
             </button>
             <button onClick={() => navigate('/blog')} className="flex flex-col items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined">pedal_bike</span>
                <span className="text-[10px] font-bold">Thuê xe</span>
             </button>
             <button className="flex flex-col items-center gap-1 text-primary">
                <span className="material-symbols-outlined filled">receipt_long</span>
                <span className="text-[10px] font-black">Đơn hàng</span>
             </button>
             <button onClick={() => navigate('/account')} className="flex flex-col items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined">person</span>
                <span className="text-[10px] font-bold">Tài khoản</span>
             </button>
          </div>
       </nav>
    </div>
  );
};

export default OrderHistory;
