
import React from 'react';
import { useNavigate } from 'react-router-dom';

const Blog: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-jakarta">
       <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 border-b border-slate-100 dark:border-white/10">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
             <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-black/5">
                <span className="material-symbols-outlined">menu</span>
             </button>
             <h1 className="font-serif italic text-2xl font-black">RentByk <span className="text-primary">Blog</span></h1>
             <button className="p-2 rounded-full hover:bg-black/5">
                <span className="material-symbols-outlined">notifications</span>
             </button>
          </div>
       </header>

       <main className="max-w-4xl mx-auto p-4 md:p-8 flex flex-col gap-10">
          {/* Search & Filter */}
          <div className="space-y-6">
             <div className="relative">
                <input type="text" placeholder="Search articles, guides..." className="w-full bg-white dark:bg-white/5 border-none rounded-2xl py-4 pl-12 pr-6 shadow-sm" />
                <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">search</span>
             </div>
             <div className="flex gap-3 overflow-x-auto no-scrollbar">
                <button className="bg-primary px-6 py-2 rounded-full text-background-dark font-black text-sm">All</button>
                <button className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 px-6 py-2 rounded-full text-gray-500 font-bold text-sm">Maintenance</button>
                <button className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 px-6 py-2 rounded-full text-gray-500 font-bold text-sm">City Cycling</button>
                <button className="bg-white dark:bg-white/5 border border-slate-100 dark:border-white/5 px-6 py-2 rounded-full text-gray-500 font-bold text-sm">Safety</button>
             </div>
          </div>

          {/* Featured */}
          <section>
             <h3 className="text-xl font-black mb-6">Featured Story</h3>
             <div className="relative group cursor-pointer overflow-hidden rounded-[2.5rem] shadow-2xl">
                <div className="aspect-[16/10] bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuD-lNn93NMHXPCF39uD_8WUM5NCmFYpK-OBy-CbqllOggV_C7WUXOZzd93Nm9S3rBkUH1JHcl_71YkASg_LuCsjU5ploiQG-BiVm9fIYr4skMzV5OPP9i2vBHCAXm8J4ZlNG1BQ8bBHfQoQjePl6kNVExRXc0Ikt_GjDaJKz6O04k4WhbUTCZYsVqL3zDaSeRGchRc9oz16Qjs5xELLOR2H0LvbgfDLM98PzUTkOLK3sBpeNLW1otxIxJDzp7vftKUpmKYFiNAEixw")' }}></div>
                <div className="absolute top-4 left-4">
                   <span className="bg-primary/90 text-background-dark px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest backdrop-blur-md">Trending</span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-8 pt-20 bg-gradient-to-t from-black/80 to-transparent">
                   <div className="bg-white dark:bg-surface-dark p-8 rounded-3xl shadow-2xl -mt-10 relative">
                      <div className="flex items-center gap-3 text-xs font-black text-primary uppercase tracking-widest mb-4">
                         <span>Routes</span> <span className="text-gray-300">•</span> <span className="text-gray-400">5 min read</span>
                      </div>
                      <h2 className="text-3xl font-serif font-black leading-tight mb-4">Top 5 Scenic Routes for Weekend Rides in 2023</h2>
                      <p className="text-sm text-gray-400 font-medium leading-relaxed mb-6">Discover hidden trails and breathtaking views just outside the city. Perfect for beginners and pros alike.</p>
                      <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-white/5">
                         <div className="flex items-center gap-3">
                            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDX5O6qkt4GZNBIPvlUyzgp5M7wK4rxEpGdtnkIz_xNBC5WgPNlD6YjOMqbmU31DNic-sOg8gG3L3QIHSX0n652POxJilWnT08O8Qx-JW_ZxmkLxhSdTiFm1xLkgKGetvxDizRneem0es5MKEYqx7NmFPjMAuOCuTS32ML2trUPGF0sBPecnihVw7Z5QnXe4ImFRJFPoeZTo76xY6EelUEXdMUAS7vhF3C04IXtDt5MgpPhX7cO8nONdOvfQ_D_AE3pnP4Arzs5wdM" alt="Author" className="w-8 h-8 rounded-full object-cover" />
                            <span className="text-xs font-bold">Sarah Jenkins</span>
                         </div>
                         <span className="text-xs text-gray-400 font-bold">Oct 12</span>
                      </div>
                   </div>
                </div>
             </div>
          </section>

          {/* Latest */}
          <section className="pb-32">
             <div className="flex items-center justify-between mb-8">
                <h3 className="text-xl font-black">Latest Articles</h3>
                <button className="text-primary font-bold text-sm">View all</button>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {[
                  { title: 'Essential Bike Maintenance 101', cat: 'Maintenance', time: '3 min', date: 'Oct 10', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBLx2cF7VAleURt6cItI_FVKWTY1BxvUFRDkHU_xP_3sCbVZ7SAdaRT-lF20Z-Dc_CnkLISzKk0nEanOPxusA8k1wUTYB7qwrXNxGjIsSjktpOHUebiQpmfUF3yIgIXua_EM7FpB2MtDFWfNitWewa2eOnAbGCWOEIYFRKDnUA0cj57BBiv-2zTmJCAqW4pC17IeX9RoESk8wslrsKujbrVBNRQ4qLtS4rmbw2qv7ZlIai6CUJEWwQdIdrHqacSLshC2GlPOeB2VRc' },
                  { title: 'Choosing the Right Helmet Size', cat: 'Safety', time: '4 min', date: 'Oct 08', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDv9oJyYZefjrX0-nom_FdrulnnARx2qnB1uwcwLdsVjFYhn6UpZnOAXMHIB3ti_D7yy12HkbuiRiriGQPBqOlrf76S05xZ_3nXE0Nk4k3N5i6U4jN3J86Yaecp7NHxdbxO8Bd99S9f64qAHK1-bCW79xyPJP6Iq_vimf-IsOd3Ojto_mmafWcBp5QLjzHi7xWHrb2Xp0RZBOtJFUv8TUQRvg83BRN3a9Q5AGEQ3cU5KanHBsvQk-6ByV0Z4eUQlB6D8cVSakPo9Tk' }
                ].map((post, i) => (
                  <article key={i} className="flex flex-col bg-white dark:bg-surface-dark rounded-[2rem] overflow-hidden shadow-sm group cursor-pointer hover:shadow-xl transition-all">
                     <div className="aspect-video overflow-hidden">
                        <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                     </div>
                     <div className="p-6 flex flex-col flex-1">
                        <div className="flex items-center justify-between mb-4">
                           <span className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-widest">{post.cat}</span>
                           <span className="text-[10px] text-gray-400 font-bold">{post.date}</span>
                        </div>
                        <h4 className="text-xl font-serif font-black leading-tight mb-4 flex-1">{post.title}</h4>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-50 dark:border-white/5 mt-auto">
                           <span className="text-xs text-gray-400 font-bold flex items-center gap-1">
                              <span className="material-symbols-outlined text-[16px]">schedule</span> {post.time} read
                           </span>
                           <span className="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
                        </div>
                     </div>
                  </article>
                ))}
             </div>
          </section>
       </main>

       {/* Tab Bar */}
       <nav className="fixed bottom-0 inset-x-0 p-4 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 z-50">
          <div className="flex justify-between items-center max-w-md mx-auto px-4">
             <button onClick={() => navigate('/')} className="flex flex-col items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined">home</span>
                <span className="text-[10px] font-bold">Home</span>
             </button>
             <button onClick={() => navigate('/blog')} className="flex flex-col items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined">directions_bike</span>
                <span className="text-[10px] font-bold">Rent</span>
             </button>
             <button className="flex flex-col items-center gap-1 text-primary">
                <span className="material-symbols-outlined filled">article</span>
                <span className="text-[10px] font-black">Blog</span>
             </button>
             <button onClick={() => navigate('/account')} className="flex flex-col items-center gap-1 text-gray-400">
                <span className="material-symbols-outlined">person</span>
                <span className="text-[10px] font-bold">Profile</span>
             </button>
          </div>
       </nav>
    </div>
  );
};

export default Blog;
