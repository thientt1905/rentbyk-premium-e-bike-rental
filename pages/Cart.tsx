
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
}

const Cart: React.FC<CartProps> = ({ cart, onUpdateQuantity }) => {
  const navigate = useNavigate();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const serviceFee = subtotal * 0.05;
  const total = subtotal + serviceFee;

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-20 flex items-center justify-between bg-white/80 dark:bg-background-dark/80 backdrop-blur-md px-4 py-6 border-b border-slate-200 dark:border-white/10">
        <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-bold">Giỏ hàng ({cart.length})</h1>
        <button className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5">
          <span className="material-symbols-outlined">more_horiz</span>
        </button>
      </header>

      <main className="p-4 flex flex-col gap-6 max-w-4xl mx-auto pb-40">
        {/* Promotion */}
        <div className="rounded-2xl bg-primary/10 border border-primary/20 p-4 flex gap-4 items-start">
          <span className="material-symbols-outlined text-primary filled">verified</span>
          <div>
            <p className="font-bold text-sm">Miễn phí giao xe!</p>
            <p className="text-xs text-slate-500 dark:text-gray-400">Đơn hàng trên $50 sẽ được miễn phí vận chuyển trong nội thành.</p>
          </div>
        </div>

        {/* Cart Items */}
        <div className="flex flex-col gap-4">
          {cart.length === 0 ? (
            <div className="py-20 text-center flex flex-col items-center gap-4">
               <span className="material-symbols-outlined text-6xl text-gray-300">shopping_cart</span>
               <p className="text-gray-500">Giỏ hàng đang trống</p>
               <button onClick={() => navigate('/')} className="text-primary font-bold">Tiếp tục khám phá</button>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="bg-white dark:bg-surface-dark p-4 rounded-3xl flex gap-4 shadow-sm">
                <div className="w-24 h-24 rounded-2xl bg-background-light dark:bg-background-dark flex items-center justify-center overflow-hidden">
                  <img src={item.image} alt={item.name} className="w-4/5 object-contain" />
                </div>
                <div className="flex-1 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-base leading-tight">{item.name}</h3>
                      <p className="text-xs text-gray-400">Thuê theo {item.rentalPeriod === 'hourly' ? 'giờ' : 'ngày'}</p>
                    </div>
                    <button onClick={() => onUpdateQuantity(item.id, -item.quantity)} className="text-gray-300 hover:text-red-500 transition-colors">
                      <span className="material-symbols-outlined text-xl">delete</span>
                    </button>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className="font-black text-primary">${item.price.toFixed(2)}<span className="text-[10px] text-gray-400 font-normal"> / {item.rentalPeriod === 'hourly' ? 'giờ' : 'ngày'}</span></p>
                    <div className="flex items-center bg-background-light dark:bg-background-dark rounded-full p-1">
                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="w-7 h-7 rounded-full bg-white dark:bg-white/10 flex items-center justify-center text-sm font-bold">-</button>
                      <span className="px-4 text-sm font-black">{item.quantity}</span>
                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="w-7 h-7 rounded-full bg-white dark:bg-white/10 flex items-center justify-center text-sm font-bold">+</button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <>
            <div className="h-px bg-slate-100 dark:bg-white/5 my-4"></div>

            {/* Price Details */}
            <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl space-y-4 shadow-sm">
              <h3 className="font-bold text-lg mb-4">Chi tiết thanh toán</h3>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Tạm tính</span>
                <span className="font-bold">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Phí dịch vụ (5%)</span>
                <span className="font-bold">${serviceFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-primary font-bold">Giảm giá</span>
                <span className="text-primary font-bold">-$0.00</span>
              </div>
              <div className="h-px bg-slate-50 dark:bg-white/5"></div>
              <div className="flex justify-between items-end">
                <span className="font-bold">Tổng cộng</span>
                <span className="text-2xl font-black text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Footer CTA */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 inset-x-0 p-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 z-40">
           <div className="max-w-4xl mx-auto flex items-center gap-4">
              <div className="flex flex-col">
                 <span className="text-[10px] text-gray-500 uppercase font-bold">Tổng thanh toán</span>
                 <span className="text-xl font-black text-primary">${total.toFixed(2)}</span>
              </div>
              <button 
                onClick={() => navigate('/checkout')}
                className="flex-1 bg-primary hover:bg-primary-hover text-background-dark font-black py-4 rounded-full flex items-center justify-center gap-2 shadow-lg shadow-primary/20 transition-all active:scale-95"
              >
                Tiến hành thanh toán <span className="material-symbols-outlined">arrow_forward</span>
              </button>
           </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
