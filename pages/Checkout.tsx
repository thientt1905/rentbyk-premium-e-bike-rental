
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface CheckoutProps {
  cart: CartItem[];
}

const Checkout: React.FC<CheckoutProps> = ({ cart }) => {
  const navigate = useNavigate();
  const [shippingMethod, setShippingMethod] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'momo' | 'cod'>('card');

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal * 1.05;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-32">
       {/* App Bar */}
       <header className="sticky top-0 z-50 bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-6 border-b border-slate-100 dark:border-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
             <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
                <span className="material-symbols-outlined">arrow_back</span>
             </button>
             <h1 className="text-lg font-bold">Thanh toán</h1>
             <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
                <span className="material-symbols-outlined">more_vert</span>
             </button>
          </div>
       </header>

       <main className="max-w-7xl mx-auto p-4 lg:p-10 flex flex-col gap-10">
          {/* Steps */}
          <div className="flex justify-center items-center gap-4">
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-primary text-background-dark font-black flex items-center justify-center text-sm">1</div>
                <span className="text-sm font-bold hidden sm:block">Thông tin</span>
             </div>
             <div className="w-8 h-px bg-white/10"></div>
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full border-2 border-primary text-primary font-black flex items-center justify-center text-sm">2</div>
                <span className="text-sm font-bold text-primary hidden sm:block">Thanh toán</span>
             </div>
             <div className="w-8 h-px bg-white/10"></div>
             <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-white/10 text-gray-500 font-black flex items-center justify-center text-sm">3</div>
                <span className="text-sm font-bold text-gray-500 hidden sm:block">Xác nhận</span>
             </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
             {/* Left side */}
             <div className="lg:col-span-7 flex flex-col gap-8">
                {/* Shipping Info */}
                <section className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-white/5">
                   <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">local_shipping</span> Thông tin giao hàng
                   </h2>
                   
                   {/* Shipping Method Tab */}
                   <div className="bg-background-light dark:bg-background-dark p-1.5 rounded-full flex mb-8">
                      <button 
                        onClick={() => setShippingMethod('delivery')}
                        className={`flex-1 py-3 text-sm font-bold rounded-full transition-all ${shippingMethod === 'delivery' ? 'bg-white dark:bg-white/10 shadow-sm' : 'text-gray-400'}`}
                      >
                         Giao tận nơi
                      </button>
                      <button 
                        onClick={() => setShippingMethod('pickup')}
                        className={`flex-1 py-3 text-sm font-bold rounded-full transition-all ${shippingMethod === 'pickup' ? 'bg-white dark:bg-white/10 shadow-sm' : 'text-gray-400'}`}
                      >
                         Nhận tại cửa hàng
                      </button>
                   </div>

                   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-500 uppercase ml-2">Họ và tên</label>
                         <input type="text" placeholder="Nguyễn Văn A" className="w-full bg-background-light dark:bg-background-dark border-none rounded-2xl py-4 px-6 focus:ring-primary focus:border-primary text-sm font-medium" />
                      </div>
                      <div className="space-y-2">
                         <label className="text-xs font-bold text-gray-500 uppercase ml-2">Số điện thoại</label>
                         <input type="tel" placeholder="0912 345 678" className="w-full bg-background-light dark:bg-background-dark border-none rounded-2xl py-4 px-6 focus:ring-primary focus:border-primary text-sm font-medium" />
                      </div>
                      <div className="space-y-2 md:col-span-2">
                         <label className="text-xs font-bold text-gray-500 uppercase ml-2">Địa chỉ nhận xe</label>
                         <div className="relative">
                            <input type="text" placeholder="Số nhà, tên đường, phường/xã..." className="w-full bg-background-light dark:bg-background-dark border-none rounded-2xl py-4 pl-6 pr-12 focus:ring-primary focus:border-primary text-sm font-medium" />
                            <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary cursor-pointer">my_location</span>
                         </div>
                      </div>
                   </div>
                </section>

                {/* Payment Method */}
                <section className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-white/5">
                   <h2 className="text-xl font-bold mb-6 flex items-center gap-3">
                      <span className="material-symbols-outlined text-primary">payments</span> Phương thức thanh toán
                   </h2>

                   <div className="flex flex-col gap-4">
                      {/* Card */}
                      <label onClick={() => setPaymentMethod('card')} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'card' ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-white/5'}`}>
                         <div className="w-12 h-10 rounded bg-background-light dark:bg-background-dark flex items-center justify-center text-gray-400">
                            <span className="material-symbols-outlined">credit_card</span>
                         </div>
                         <div className="flex-1">
                            <p className="font-bold text-sm">Thẻ tín dụng / Ghi nợ</p>
                            <p className="text-xs text-gray-400">Visa, Mastercard, JCB</p>
                         </div>
                         <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'card' ? 'border-primary' : 'border-gray-300'}`}>
                            {paymentMethod === 'card' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                         </div>
                      </label>
                      {/* MoMo */}
                      <label onClick={() => setPaymentMethod('momo')} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'momo' ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-white/5'}`}>
                         <div className="w-12 h-10 rounded bg-pink-100 flex items-center justify-center text-pink-600">
                            <span className="material-symbols-outlined filled">account_balance_wallet</span>
                         </div>
                         <div className="flex-1">
                            <p className="font-bold text-sm">Ví điện tử MoMo</p>
                            <p className="text-xs text-gray-400">Liên kết nhanh, an toàn</p>
                         </div>
                         <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'momo' ? 'border-primary' : 'border-gray-300'}`}>
                            {paymentMethod === 'momo' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                         </div>
                      </label>
                      {/* COD */}
                      <label onClick={() => setPaymentMethod('cod')} className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${paymentMethod === 'cod' ? 'border-primary bg-primary/5' : 'border-slate-100 dark:border-white/5'}`}>
                         <div className="w-12 h-10 rounded bg-green-100 flex items-center justify-center text-green-600">
                            <span className="material-symbols-outlined">payments</span>
                         </div>
                         <div className="flex-1">
                            <p className="font-bold text-sm">Thanh toán khi nhận xe</p>
                            <p className="text-xs text-gray-400">Tiền mặt hoặc chuyển khoản</p>
                         </div>
                         <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'cod' ? 'border-primary' : 'border-gray-300'}`}>
                            {paymentMethod === 'cod' && <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>}
                         </div>
                      </label>
                   </div>

                   <p className="mt-8 text-center text-[10px] text-gray-400 flex items-center justify-center gap-2">
                      <span className="material-symbols-outlined text-[14px]">lock</span> Thông tin của bạn được bảo mật tuyệt đối
                   </p>
                </section>
             </div>

             {/* Right side Summary */}
             <div className="lg:col-span-5 flex flex-col gap-6 lg:sticky lg:top-24">
                <section className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm border border-slate-100 dark:border-white/5">
                   <h2 className="text-lg font-bold mb-6">Đơn hàng của bạn</h2>
                   {cart.map(item => (
                      <div key={item.id} className="flex gap-4 mb-4 pb-4 border-b border-slate-100 dark:border-white/5">
                         <div className="w-20 h-16 rounded-xl bg-background-light dark:bg-background-dark flex items-center justify-center">
                            <img src={item.image} alt={item.name} className="w-4/5 object-contain" />
                         </div>
                         <div className="flex-1">
                            <h3 className="font-bold text-sm leading-tight">{item.name}</h3>
                            <p className="text-[10px] text-gray-400">Size M • Màu Xám</p>
                            <p className="text-xs font-bold text-primary mt-1">${item.price.toFixed(2)} <span className="text-gray-500 font-normal">/ {item.rentalPeriod === 'hourly' ? 'giờ' : 'ngày'}</span></p>
                         </div>
                      </div>
                   ))}

                   <div className="bg-background-light dark:bg-background-dark p-4 rounded-2xl flex items-center justify-between mb-8">
                      <div>
                         <p className="text-[10px] text-gray-400 uppercase font-bold">Thời gian thuê</p>
                         <p className="text-sm font-bold">3 ngày (12/10 - 15/10)</p>
                      </div>
                      <button className="text-primary font-bold text-xs">Thay đổi</button>
                   </div>

                   <div className="space-y-3">
                      <div className="flex justify-between text-sm">
                         <span className="text-gray-500">Tạm tính (3 ngày)</span>
                         <span className="font-bold text-white">${subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                         <span className="text-gray-500">Phí giao hàng</span>
                         <span className="font-bold text-white">$5.00</span>
                      </div>
                      <div className="flex justify-between text-sm">
                         <span className="text-gray-500">Giảm giá</span>
                         <span className="font-bold text-primary">-$0.00</span>
                      </div>
                      <div className="pt-4 border-t border-slate-100 dark:border-white/5 flex justify-between items-end">
                         <span className="font-bold">Tổng cộng</span>
                         <div className="text-right">
                            <span className="text-3xl font-black text-primary">${(total + 5).toFixed(2)}</span>
                            <p className="text-[10px] text-gray-400">Đã bao gồm VAT</p>
                         </div>
                      </div>
                   </div>

                   <button className="hidden lg:flex w-full mt-10 bg-primary hover:bg-primary-hover text-background-dark font-black py-4 rounded-full items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95">
                      Hoàn tất thanh toán <span className="material-symbols-outlined">arrow_forward</span>
                   </button>
                </section>
             </div>
          </div>
       </main>

       {/* Mobile Footer */}
       <div className="lg:hidden fixed bottom-0 inset-x-0 p-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 z-50">
          <div className="flex items-center gap-4">
             <div className="flex flex-col">
                <span className="text-[10px] text-gray-500 uppercase font-bold">Tổng thanh toán</span>
                <span className="text-xl font-black">${(total + 5).toFixed(2)}</span>
             </div>
             <button className="flex-1 bg-primary text-background-dark font-black py-4 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-primary/20">
                Thanh toán <span className="material-symbols-outlined">arrow_forward</span>
             </button>
          </div>
       </div>
    </div>
  );
};

export default Checkout;
