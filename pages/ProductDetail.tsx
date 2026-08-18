
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CartItem } from '../types';

interface ProductDetailProps {
  onAddToCart: (item: CartItem) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ onAddToCart }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<'hourly' | 'daily'>('hourly');

  // Mock data for the specific ID or default
  const bike = {
    id: id || '1',
    name: 'RentByk X-Trail Pro',
    brand: 'RentByk',
    price: selectedPlan === 'hourly' ? 15 : 60,
    unit: selectedPlan === 'hourly' ? 'hr' : 'day',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1rAXKaIyYqDUU-ABJ2tJdCH3dGoO-CiQGqK7t6WTpDIE36g1KQxxkR7BTds8-8IObqeVjP005mbprKB0-kD_9eLO2-juN688rxXo_Pypn-Oh4QajSAQ9n0kPp1xicq676h8i94yplVa1IHBQ1i7zqNn0cmFRl9OZZR4jDe5nl12s9_cbKeDhVf4eY0py_qlchGIXqsssInfjCJtaXQGsrxU27D7_osuQvgwvQzK0hGiZixAyVQSY8kRCu0kHLI0b5W6RdSZDcxdY',
    rating: 4.8,
    reviews: 124,
    specs: {
      range: '60 km',
      speed: '45 km/h',
      weight: '22 kg'
    },
    colors: ['#1c2e24', '#3b4c5a', '#8a3324'],
    type: 'E-Bike'
  };

  const handleRentNow = () => {
    onAddToCart({
      ...bike,
      quantity: 1,
      rentalPeriod: selectedPlan
    });
    navigate('/cart');
  };

  return (
    <div className="bg-background-dark min-h-screen pb-24 font-jakarta">
      {/* Header Overlay */}
      <div className="fixed top-0 inset-x-0 p-4 flex justify-between items-center z-50">
        <button onClick={() => navigate(-1)} className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <div className="flex gap-4">
          <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
            <span className="material-symbols-outlined">favorite</span>
          </button>
          <button className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center text-white">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </div>

      {/* Hero Image Section */}
      <div className="relative w-full h-[55vh] flex items-center justify-center bg-background-dark">
        <img src={bike.image} alt={bike.name} className="w-4/5 object-contain" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background-dark to-transparent"></div>
        {/* Carousel Indicators */}
        <div className="absolute bottom-12 flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-primary shadow-lg shadow-primary"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-white/20"></div>
        </div>
      </div>

      {/* Content */}
      <div className="relative -mt-8 bg-background-dark rounded-t-[3rem] px-6 pt-10 flex flex-col gap-10 border-t border-white/5">
        {/* Title & Price */}
        <div className="flex justify-between items-start">
          <div className="max-w-[70%]">
            <h1 className="text-3xl font-black mb-2 text-white">{bike.name}</h1>
            <div className="flex items-center gap-2">
              <div className="flex text-primary">
                <span className="material-symbols-outlined filled text-lg">star</span>
                <span className="material-symbols-outlined filled text-lg">star</span>
                <span className="material-symbols-outlined filled text-lg">star</span>
                <span className="material-symbols-outlined filled text-lg">star</span>
                <span className="material-symbols-outlined text-lg">star_half</span>
              </div>
              <span className="text-sm font-bold text-gray-400">{bike.rating} ({bike.reviews})</span>
              <span className="ml-4 px-3 py-1 bg-green-900/30 text-primary rounded-full text-[10px] font-black uppercase">In Stock</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase font-bold text-gray-500">Starting at</p>
            <p className="text-3xl font-black text-primary">${bike.price}<span className="text-sm text-gray-500">/{bike.unit}</span></p>
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-surface-dark/50 p-4 rounded-3xl flex flex-col items-center gap-2 border border-white/5">
            <span className="material-symbols-outlined text-primary text-3xl">electric_bolt</span>
            <div className="text-center">
              <p className="text-[10px] uppercase font-bold text-gray-500">Range</p>
              <p className="font-black text-white">{bike.specs.range}</p>
            </div>
          </div>
          <div className="bg-surface-dark/50 p-4 rounded-3xl flex flex-col items-center gap-2 border border-white/5">
            <span className="material-symbols-outlined text-primary text-3xl">speed</span>
            <div className="text-center">
              <p className="text-[10px] uppercase font-bold text-gray-500">Speed</p>
              <p className="font-black text-white">{bike.specs.speed}</p>
            </div>
          </div>
          <div className="bg-surface-dark/50 p-4 rounded-3xl flex flex-col items-center gap-2 border border-white/5">
            <span className="material-symbols-outlined text-primary text-3xl">weight</span>
            <div className="text-center">
              <p className="text-[10px] uppercase font-bold text-gray-500">Weight</p>
              <p className="font-black text-white">{bike.specs.weight}</p>
            </div>
          </div>
        </div>

        {/* Colors */}
        <div className="space-y-4">
          <h3 className="font-bold text-white">Available Colors</h3>
          <div className="flex gap-4">
            {bike.colors.map((color, idx) => (
              <button 
                key={idx} 
                style={{ backgroundColor: color }} 
                className={`w-12 h-12 rounded-full border-4 flex items-center justify-center ${idx === 0 ? 'border-primary' : 'border-transparent'}`}
              >
                {idx === 0 && <span className="material-symbols-outlined text-white">check</span>}
              </button>
            ))}
          </div>
        </div>

        {/* Rental Plans */}
        <div className="space-y-4">
          <h3 className="font-bold text-white">Rental Plan</h3>
          <div className="grid grid-cols-2 gap-4">
            <button 
              onClick={() => setSelectedPlan('hourly')}
              className={`p-5 rounded-3xl flex flex-col gap-4 text-left transition-all border-2 ${selectedPlan === 'hourly' ? 'bg-surface-dark border-primary' : 'bg-surface-dark/40 border-transparent opacity-60'}`}
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-black tracking-widest text-white/50">Hourly Rate</span>
                <span className={`material-symbols-outlined ${selectedPlan === 'hourly' ? 'text-primary' : 'text-white/20'}`}>
                  {selectedPlan === 'hourly' ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
              </div>
              <div>
                <p className="text-2xl font-black text-white">$15<span className="text-sm">/hour</span></p>
                <div className="mt-4 flex flex-col gap-1 text-[10px] font-bold text-white/60">
                   <p className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[14px]">check_circle</span> Flexible return time</p>
                   <p className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[14px]">check_circle</span> Pay as you go</p>
                </div>
              </div>
            </button>

            <button 
              onClick={() => setSelectedPlan('daily')}
              className={`p-5 rounded-3xl flex flex-col gap-4 text-left transition-all border-2 ${selectedPlan === 'daily' ? 'bg-surface-dark border-primary' : 'bg-surface-dark/40 border-transparent opacity-60'}`}
            >
              <div className="flex justify-between items-center">
                <span className="text-[10px] uppercase font-black tracking-widest text-white/50">Daily Rate</span>
                <span className={`material-symbols-outlined ${selectedPlan === 'daily' ? 'text-primary' : 'text-white/20'}`}>
                  {selectedPlan === 'daily' ? 'radio_button_checked' : 'radio_button_unchecked'}
                </span>
              </div>
              <div>
                <p className="text-2xl font-black text-white">$60<span className="text-sm">/day</span></p>
                <div className="mt-4 flex flex-col gap-1 text-[10px] font-bold text-white/60">
                   <p className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[14px]">check_circle</span> Save 40%</p>
                   <p className="flex items-center gap-2"><span className="material-symbols-outlined text-primary text-[14px]">check_circle</span> Includes Helmet & Lock</p>
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Description */}
        <div className="space-y-4">
          <h3 className="font-bold text-white">Description</h3>
          <p className="text-sm text-gray-400 leading-relaxed font-medium">
            The X-Trail Pro is engineered for the ultimate urban and off-road versatility. Featuring a lightweight hydroformed aluminum frame and high-torque mid-drive motor, it conquers hills with ease. The integrated smart display connects to your phone for navigation and fitness tracking.
          </p>
          <button className="text-primary font-bold text-sm flex items-center gap-2">
            Read full specifications <span className="material-symbols-outlined">arrow_forward</span>
          </button>
        </div>

        {/* Reviews */}
        <div className="pt-6 border-t border-white/10 pb-12">
           <h3 className="font-bold text-white mb-6">Reviews & Ratings</h3>
           <div className="flex items-center gap-8">
              <div className="flex flex-col items-center">
                 <p className="text-5xl font-black text-white">4.8</p>
                 <div className="flex text-primary my-2">
                    <span className="material-symbols-outlined filled text-lg">star</span>
                    <span className="material-symbols-outlined filled text-lg">star</span>
                    <span className="material-symbols-outlined filled text-lg">star</span>
                    <span className="material-symbols-outlined filled text-lg">star</span>
                    <span className="material-symbols-outlined text-lg">star_half</span>
                 </div>
                 <p className="text-xs text-gray-500">Based on 124 reviews</p>
              </div>
              <div className="flex-1 space-y-2">
                 {[70, 20, 5, 3, 2].map((percent, i) => (
                    <div key={i} className="flex items-center gap-3">
                       <span className="text-xs font-bold text-white w-2">{5-i}</span>
                       <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div className="h-full bg-primary" style={{ width: `${percent}%` }}></div>
                       </div>
                       <span className="text-xs text-gray-500 w-8">{percent}%</span>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 inset-x-0 p-4 bg-background-dark/80 backdrop-blur-xl border-t border-white/5 z-50">
        <div className="max-w-md mx-auto flex items-center justify-between">
           <div>
              <p className="text-[10px] uppercase font-bold text-gray-500">Total Price</p>
              <p className="text-2xl font-black text-white">${bike.price.toFixed(2)}</p>
           </div>
           <button 
             onClick={handleRentNow}
             className="bg-primary hover:bg-primary-hover text-background-dark font-black px-12 py-4 rounded-full shadow-lg shadow-primary/20 transition-all active:scale-95"
           >
              RENT NOW
           </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
