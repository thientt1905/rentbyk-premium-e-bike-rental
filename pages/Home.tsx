
import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const bikes = [
    { id: '1', name: 'Combat', brand: 'Firefox', type: 'MTB', price: '200INR', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC1rAXKaIyYqDUU-ABJ2tJdCH3dGoO-CiQGqK7t6WTpDIE36g1KQxxkR7BTds8-8IObqeVjP005mbprKB0-kD_9eLO2-juN688rxXo_Pypn-Oh4QajSAQ9n0kPp1xicq676h8i94yplVa1IHBQ1i7zqNn0cmFRl9OZZR4jDe5nl12s9_cbKeDhVf4eY0py_qlchGIXqsssInfjCJtaXQGsrxU27D7_osuQvgwvQzK0hGiZixAyVQSY8kRCu0kHLI0b5W6RdSZDcxdY' },
    { id: '2', name: 'Viper', brand: 'Firefox', type: 'MTB', price: '200INR', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAl898cUUVfctBw3AsH6b8HWIFtei888eUh2lgL6WXzRl-b-FNquDg-954hZXy1HuoGZD7Ruih8W8aq2eXlSP4SRZdXtktNcGD8epu2X_CiwCDl5Mqgj0gR2EoI2ctgrygMfnh0NaURehUbMVyoaXIsMpcH9p7-4ZPeYWz5-MHjtd6pUgBkTwlDxO9HFBSlL_eDBO5zXFBw2CnJ1fe5Y9_Jq8LVPX9UjnjuHVXu5UTOTI0mI5m_8YueQc_8o74p_HNeH-QF_YpFqB4' },
    { id: '3', name: 'Combat', brand: 'Rornado', type: 'MTB', price: '200INR', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCCZRBrrKwi20B-0ok2ynWVfmsIQVstC8r-cAbCbWMZk-LC53j6TE7YN7zYiLw1CySvOn2Qf8nzny-XatcOSybeVIfwwGIkyxtIMYMNxN7n_Pn7K_voVJGykUbovx3kt3UswyJp7ON24ozHYRPpJZoBsNFZEAccOndot99s9ZumkwMbXryW3AJQEkIyRFhPnmHE1MDt6othpsXOnBi88MzLkvTaA9tV5memi4K57NYsJvIA2-UEWEETovkvOQxqMeuKr5eyUjVIhbU' },
  ];

  return (
    <div className="flex h-screen w-full bg-[#1c1c1c] overflow-hidden">
      {/* Side Menu Curve */}
      <div className="relative w-1/3 h-full bg-primary flex flex-col justify-center items-center rounded-r-[50%] z-10 shadow-2xl">
        <div className="absolute top-8 left-8 flex gap-4">
          <span className="material-symbols-outlined text-white cursor-pointer">photo_camera</span>
          <span className="material-symbols-outlined text-white cursor-pointer">facebook</span>
          <span className="material-symbols-outlined text-white cursor-pointer">send</span>
        </div>

        <div className="flex flex-col items-start gap-12 text-white">
          <div className="flex items-center gap-3 mb-4">
             <span className="material-symbols-outlined text-4xl">pedal_bike</span>
             <h1 className="text-4xl font-black">RentByk</h1>
          </div>

          <nav className="flex flex-col gap-8 font-bold">
            <Link to="/" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">home</span> Home
            </Link>
            <Link to="/blog" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">category</span> Category
            </Link>
            <Link to="/history" className="flex items-center gap-4 hover:opacity-80 transition-opacity">
              <span className="material-symbols-outlined">pedal_bike</span> Rent Bike
            </Link>
          </nav>
        </div>

        <div className="absolute bottom-8 left-4 [writing-mode:vertical-lr] rotate-180 text-[10px] font-bold text-white tracking-widest uppercase">
          Scroll Down
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-12 flex flex-col gap-8 relative overflow-y-auto no-scrollbar">
        <div className="flex justify-end mb-4">
          <div className="relative w-64">
            <input 
              type="text" 
              placeholder="Search here..." 
              className="w-full bg-transparent border border-white/20 rounded-full py-2 px-4 text-white text-sm focus:ring-primary focus:border-primary"
            />
            <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/50 text-xl">search</span>
          </div>
        </div>

        {/* Featured Bike */}
        <div className="flex flex-col items-center flex-1 justify-center relative">
          <div className="absolute top-0 right-0 flex flex-col gap-4 items-center">
             <div className="w-8 h-8 rounded-full bg-white ring-4 ring-primary cursor-pointer"></div>
             <div className="w-4 h-4 rounded-full bg-blue-400 cursor-pointer"></div>
             <div className="w-4 h-4 rounded-full bg-orange-400 cursor-pointer"></div>
             <div className="w-4 h-4 rounded-full bg-gray-400 cursor-pointer"></div>
          </div>

          <div className="flex flex-col items-center">
            <h2 className="text-orange-500 font-black text-4xl mb-8 flex items-center gap-2">
               <span className="material-symbols-outlined text-5xl">pets</span> FIREFOX
            </h2>
            <img 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC1rAXKaIyYqDUU-ABJ2tJdCH3dGoO-CiQGqK7t6WTpDIE36g1KQxxkR7BTds8-8IObqeVjP005mbprKB0-kD_9eLO2-juN688rxXo_Pypn-Oh4QajSAQ9n0kPp1xicq676h8i94yplVa1IHBQ1i7zqNn0cmFRl9OZZR4jDe5nl12s9_cbKeDhVf4eY0py_qlchGIXqsssInfjCJtaXQGsrxU27D7_osuQvgwvQzK0hGiZixAyVQSY8kRCu0kHLI0b5W6RdSZDcxdY" 
              alt="Featured Bike" 
              className="w-[500px] hover:scale-105 transition-transform duration-500 cursor-pointer"
            />
          </div>
        </div>

        {/* Explore Section */}
        <div className="mt-auto">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-2xl font-bold text-white">Explore Bikes</h3>
            <Link to="/blog" className="text-white text-sm border-b border-white hover:text-primary transition-colors">View All</Link>
          </div>
          <div className="grid grid-cols-3 gap-6">
            {bikes.map(bike => (
              <Link key={bike.id} to={`/detail/${bike.id}`} className="group relative bg-[#121212] border border-white/10 rounded-xl p-4 hover:border-primary/50 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <p className="text-[10px] text-white/50 font-bold uppercase">{bike.brand}</p>
                    <h4 className="text-white font-bold">{bike.name}</h4>
                  </div>
                  <span className="text-[10px] text-white/50 font-bold">{bike.type}</span>
                </div>
                <img src={bike.image} alt={bike.name} className="w-full h-32 object-contain mb-4 group-hover:scale-110 transition-transform" />
                <div className="flex justify-between items-center">
                  <span className="text-[10px] text-white/40">Available at Bike Station</span>
                  <span className="text-white font-black">{bike.price}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
