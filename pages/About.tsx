
import React from 'react';
import { useNavigate } from 'react-router-dom';

const About: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-jakarta pb-24">
       <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 border-b border-slate-100 dark:border-white/10">
          <div className="max-w-7xl mx-auto flex items-center">
             <button onClick={() => navigate(-1)} className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/5">
                <span className="material-symbols-outlined">arrow_back</span>
             </button>
             <h1 className="flex-1 text-center font-bold text-lg mr-12">Về RentByk</h1>
          </div>
       </header>

       <main className="max-w-4xl mx-auto">
          {/* Hero */}
          <div className="relative h-[400px] overflow-hidden">
             <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCEEZ_HlmYuiX6tkYE-BPHQ3sdfOmDRYaeqgUsfBEq3CwFX5qeN_J5RGF0k0_8The0r-VbRqLe8NDeYZ4lHazRbQkieVXRV3qVZUxQRRDgo30e0VPrKiLx4VjqpP4aMSh65tHD-2CmXklEJMqdCCkwaKYnHk9vM0FjgXZJAEodWEztj482tR0pkEXtUV_kmBHzmJ4LdT3OgrfJBo97eIzrI1VZBnyPA-P1_94wPLoyF2CaxxE4IzYYrCEdfVRonm189S9YTPTky0QI" alt="Cyclist" className="w-full h-full object-cover" />
             <div className="absolute inset-0 bg-gradient-to-t from-background-dark/80 to-transparent flex flex-col justify-end p-8">
                <span className="bg-primary text-background-dark font-black text-[10px] px-3 py-1 rounded-md w-fit mb-3">SINCE 2020</span>
                <h2 className="text-4xl font-black text-white leading-tight">Hành trình của những <br/>vòng quay</h2>
             </div>
          </div>

          <div className="p-8 space-y-12">
             {/* Story */}
             <section>
                <h3 className="text-3xl font-black mb-6">Câu chuyện của chúng tôi</h3>
                <p className="text-gray-500 leading-relaxed font-medium">RentByk bắt đầu với một ý tưởng đơn giản: giải quyết vấn đề giao thông đô thị và khuyến khích lối sống xanh. Từ một cửa hàng nhỏ, chúng tôi đã phát triển thành cộng đồng yêu xe đạp, nơi mỗi chuyến đi là một trải nghiệm tự do.</p>
             </section>

             {/* Mission/Vision */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white dark:bg-surface-dark p-8 rounded-[2rem] shadow-sm border border-slate-50 dark:border-white/5">
                   <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined text-3xl">rocket_launch</span>
                   </div>
                   <h4 className="text-xl font-black mb-2">Sứ mệnh</h4>
                   <p className="text-sm text-gray-500 leading-relaxed">Mang lại sự tự do di chuyển xanh cho mọi người, giảm thiểu khí thải carbon và xây dựng thành phố đáng sống hơn.</p>
                </div>
                <div className="bg-white dark:bg-surface-dark p-8 rounded-[2rem] shadow-sm border border-slate-50 dark:border-white/5">
                   <div className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mb-6">
                      <span className="material-symbols-outlined text-3xl">visibility</span>
                   </div>
                   <h4 className="text-xl font-black mb-2">Tầm nhìn</h4>
                   <p className="text-sm text-gray-500 leading-relaxed">Trở thành nền tảng chia sẻ xe đạp hàng đầu Đông Nam Á, kết nối con người và thiên nhiên qua những vòng quay.</p>
                </div>
             </div>

             {/* Timeline */}
             <section>
                <h3 className="text-xl font-black mb-8">Cột mốc đáng nhớ</h3>
                <div className="space-y-0">
                   {[
                      { year: '2020', label: 'Thành lập năm 2020', desc: 'Khởi đầu tại Garage nhỏ ở Hà Nội', icon: 'flag' },
                      { year: '2022', label: 'Mở rộng ra 5 thành phố', desc: 'Có mặt tại Đà Nẵng, TP.HCM và hơn thế nữa', icon: 'location_on' },
                      { year: '2023', label: 'Đạt mốc 10.000 chuyến đi', desc: 'Cộng đồng người dùng tăng trưởng mạnh mẽ', icon: 'emoji_events' }
                   ].map((milestone, i, arr) => (
                      <div key={i} className="flex gap-4">
                         <div className="flex flex-col items-center">
                            <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center relative z-10 border-4 border-background-light dark:border-background-dark">
                               <span className="material-symbols-outlined text-xl">{milestone.icon}</span>
                            </div>
                            {i !== arr.length - 1 && <div className="w-0.5 h-16 bg-slate-200 dark:bg-white/10 my-1"></div>}
                         </div>
                         <div className="pt-1 pb-10">
                            <h5 className="font-black text-lg leading-tight">{milestone.label}</h5>
                            <p className="text-sm text-gray-400 font-medium">{milestone.desc}</p>
                         </div>
                      </div>
                   ))}
                </div>
             </section>

             {/* Values */}
             <section className="bg-white dark:bg-surface-dark p-10 rounded-[3rem] shadow-sm">
                <h3 className="text-2xl font-black mb-10 text-center">Giá trị cốt lõi</h3>
                <div className="grid grid-cols-2 gap-8">
                   <div className="flex flex-col items-center text-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-primary">verified</span>
                      <h6 className="font-black text-sm uppercase tracking-widest">Chất lượng</h6>
                      <p className="text-[10px] text-gray-400 font-bold">Xe được bảo dưỡng hàng ngày</p>
                   </div>
                   <div className="flex flex-col items-center text-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-primary">eco</span>
                      <h6 className="font-black text-sm uppercase tracking-widest">Sống Xanh</h6>
                      <p className="text-[10px] text-gray-400 font-bold">100% không khí thải</p>
                   </div>
                   <div className="flex flex-col items-center text-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-primary">groups</span>
                      <h6 className="font-black text-sm uppercase tracking-widest">Cộng đồng</h6>
                      <p className="text-[10px] text-gray-400 font-bold">Kết nối người yêu xe đạp</p>
                   </div>
                   <div className="flex flex-col items-center text-center gap-2">
                      <span className="material-symbols-outlined text-4xl text-primary">support_agent</span>
                      <h6 className="font-black text-sm uppercase tracking-widest">Hỗ trợ 24/7</h6>
                      <p className="text-[10px] text-gray-400 font-bold">Luôn sẵn sàng giúp đỡ</p>
                   </div>
                </div>
             </section>

             {/* Team */}
             <section>
                <div className="flex justify-between items-end mb-8">
                   <h3 className="text-2xl font-black">Đội ngũ sáng lập</h3>
                   <button className="text-primary font-bold text-sm">Xem tất cả</button>
                </div>
                <div className="flex gap-6 overflow-x-auto no-scrollbar pb-4">
                   {[
                      { name: 'Minh Hoàng', role: 'Founder & CEO', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCzuIoRDs9kyoaskwMQOAFr2tM179oDQ95Ywa6fbduUJJbsyagcyAMlguCTqcHVVKdhZ66gYjSoWW105wbLdy2mBDX0I21TITZAjLi4tVppAAwIHZdEggUWcUtsDtvYEtFa9BHiQaNKxE28VN2J2BeJErXo4dmaS0e2NX3WKPCv5fNwUcmJMTTSowCYQ1BiVRsPGqc-JPsX4VgiHKb2_UdnJiSbB2UNu6ymqFRdtA88jfAkEKUZXTRDGexzuzLXVCKl3SY-OPxM-Ug' },
                      { name: 'Lan Anh', role: 'COO', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAi76H0FkSB6nugtjk0Ije3FpxYeDQPUkf3GirvXitUXuF3bPxpeIEXsVTDA9p7wdaUBC8Mk8dSGn-7RhCOmw4qcLYBfErxywcVYRbrarsCSqKqw1AF8-QiFY2nLCE-hrteSt-fQ36gsJRInMNAtVJSSFuCrxr7Yhnzx6IrOCTBMsKcqU-Ph-kUPwCTP89FrEUYjLLKBI7nq7-WnS1k7JfGCdVsCDADT-5w6CgUPAgp8kPqHSUE3eMuvt8WCFRdHndioWN-NrHWvo4' },
                      { name: 'Tuấn Kiệt', role: 'Tech Lead', img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuACRw5zCIpzsswC3P2GLG6_dAw4BKnaZy-M7K-PC_2TM7-bH6_rBJv0gU7BL75HAsDnDhIzFnLz0exGVW5zdkwG_HTFz8AH3uKixu2Dt-vwiY5Xr_QTcEdbYYZE0OTBPhXkmxq3yRzYgEe0lpFVJOhne2FCGVRIsmhgSn8ExwJvxO11pq9DucUXflGg1xZ3r6ntv-jvd53oV31snUBu9dOhtEWRou1BrGA6fGS8YH11aZiDSEyMtsyp209-lRQQ_TcPXlQ6UA9lMCI' }
                   ].map((person, i) => (
                      <div key={i} className="flex flex-col items-center gap-3 min-w-[140px]">
                         <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-primary/20">
                            <img src={person.img} alt={person.name} className="w-full h-full object-cover" />
                         </div>
                         <div className="text-center">
                            <p className="font-black text-sm">{person.name}</p>
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">{person.role}</p>
                         </div>
                      </div>
                   ))}
                   <div className="flex flex-col items-center gap-3 min-w-[140px]">
                      <div className="w-24 h-24 rounded-full bg-slate-50 dark:bg-white/5 border-2 border-dashed border-gray-300 flex items-center justify-center text-gray-300">
                         <span className="material-symbols-outlined text-4xl">add</span>
                      </div>
                      <div className="text-center">
                         <p className="font-black text-sm text-gray-300">Tham gia</p>
                         <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Tuyển dụng</p>
                      </div>
                   </div>
                </div>
             </section>
          </div>
       </main>

       {/* Sticky Footer CTA */}
       <div className="fixed bottom-0 inset-x-0 p-4 bg-white/80 dark:bg-background-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 z-50">
          <button onClick={() => navigate('/')} className="w-full bg-primary hover:bg-primary-hover text-background-dark font-black py-4 rounded-3xl shadow-lg shadow-primary/20 transition-all active:scale-95 flex items-center justify-center gap-3">
             Khám phá các loại xe <span className="material-symbols-outlined">arrow_forward</span>
          </button>
       </div>
    </div>
  );
};

export default About;
