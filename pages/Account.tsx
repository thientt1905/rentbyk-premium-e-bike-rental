import React from "react";
import { useNavigate } from "react-router-dom";

const Account: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen font-jakarta">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 border-b border-slate-100 dark:border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full hover:bg-black/5"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="font-bold text-lg">My Account</h1>
          <button className="p-2 rounded-full hover:bg-black/5">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
      </header>

      <main className="max-w-md mx-auto p-6 flex flex-col gap-10 pb-32">
        {/* Profile Header */}
        <div className="flex flex-col items-center">
          <div className="relative">
            <div className="w-32 h-32 rounded-full overflow-hidden border-4 border-white dark:border-white/10 shadow-xl">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCzuIoRDs9kyoaskwMQOAFr2tM179oDQ95Ywa6fbduUJJbsyagcyAMlguCTqcHVVKdhZ66gYjSoWW105wbLdy2mBDX0I21TITZAjLi4tVppAAwIHZdEggUWcUtsDtvYEtFa9BHiQaNKxE28VN2J2BeJErXo4dmaS0e2NX3WKPCv5fNwUcmJMTTSowCYQ1BiVRsPGqc-JPsX4VgiHKb2_UdnJiSbB2UNu6ymqFRdtA88jfAkEKUZXTRDGexzuzLXVCKl3SY-OPxM-Ug"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-1 right-1 bg-primary p-2 rounded-full border-2 border-white dark:border-background-dark text-background-dark flex items-center justify-center">
              <span className="material-symbols-outlined text-sm font-bold">
                edit
              </span>
            </button>
          </div>
          <h2 className="mt-4 text-3xl font-black">Thanh Thiên</h2>
          <div className="mt-1 flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary rounded-full">
            <span className="material-symbols-outlined text-[16px] filled">
              verified
            </span>
            <span className="text-xs font-bold uppercase tracking-wider">
              Member since 2023
            </span>
          </div>
        </div>

        {/* Personal Info */}
        <section className="space-y-4">
          <h3 className="text-xl font-black mb-4">Personal Info</h3>
          <div className="space-y-4">
            <div className="space-y-1">
              <label
                htmlFor="fullName"
                className="text-[10px] uppercase font-bold text-gray-400 ml-4"
              >
                Full Name
              </label>
              <div className="relative">
                <input
                  id="fullName"
                  type="text"
                  value="Trần Thanh Thiên"
                  readOnly
                  className="w-full bg-white dark:bg-white/5 border-none rounded-full py-4 px-6 font-bold"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                  edit
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="email"
                className="text-[10px] uppercase font-bold text-gray-400 ml-4"
              >
                Email Address
              </label>
              <div className="relative">
                <input
                  id="email"
                  type="email"
                  value="Thanh.Thien@example.com"
                  readOnly
                  className="w-full bg-white dark:bg-white/5 border-none rounded-full py-4 px-6 font-bold"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                  edit
                </span>
              </div>
            </div>
            <div className="space-y-1">
              <label
                htmlFor="phone"
                className="text-[10px] uppercase font-bold text-gray-400 ml-4"
              >
                Phone Number
              </label>
              <div className="relative">
                <input
                  id="phone"
                  type="tel"
                  value="+84 912 345 678"
                  readOnly
                  className="w-full bg-white dark:bg-white/5 border-none rounded-full py-4 px-6 font-bold"
                />
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-primary">
                  edit
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Saved Addresses */}
        <section className="space-y-4">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-black">Saved Addresses</h3>
            <button className="text-primary font-bold text-sm">
              + Add New
            </button>
          </div>
          <div className="flex gap-4 overflow-x-auto no-scrollbar pb-2">
            <div className="min-w-[280px] bg-white dark:bg-surface-dark p-6 rounded-[2rem] shadow-sm border border-slate-50 dark:border-white/5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined filled">home</span>
                </div>
                <span className="font-bold flex-1">Home</span>
                <span className="text-[10px] font-black uppercase bg-primary/10 text-primary px-2 py-1 rounded">
                  Default
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                123 Le Loi Street, Ben Thanh Ward, District 1, Ho Chi Minh City
              </p>
              <div className="mt-6 pt-4 border-t border-slate-50 dark:border-white/5 flex justify-end gap-4 text-xs font-black uppercase tracking-widest">
                <button className="text-gray-400">Edit</button>
                <button className="text-red-500">Delete</button>
              </div>
            </div>
            <div className="min-w-[280px] bg-white dark:bg-surface-dark p-6 rounded-[2rem] shadow-sm border border-slate-50 dark:border-white/5 opacity-60">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <span className="material-symbols-outlined filled">work</span>
                </div>
                <span className="font-bold flex-1">Office</span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed font-medium">
                456 Nguyen Hue Boulevard, District 1, Ho Chi Minh City
              </p>
              <div className="mt-6 pt-4 border-t border-slate-50 dark:border-white/5 flex justify-end gap-4 text-xs font-black uppercase tracking-widest">
                <button className="text-gray-400">Edit</button>
                <button className="text-red-500">Delete</button>
              </div>
            </div>
          </div>
        </section>

        {/* Settings */}
        <section className="space-y-4">
          <h3 className="text-xl font-black mb-4">Security & Settings</h3>
          <div className="flex flex-col gap-3">
            <button className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-3xl group shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">lock</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Change Password</p>
                  <p className="text-[10px] text-gray-400 font-bold">
                    Last changed 3 months ago
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-gray-300">
                chevron_right
              </span>
            </button>
            <button
              onClick={() => navigate("/history")}
              className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-3xl group shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-gray-400 group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined">history</span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Order History</p>
                  <p className="text-[10px] text-gray-400 font-bold">
                    View past rentals & purchases
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-gray-300">
                chevron_right
              </span>
            </button>
            <button
              onClick={() => navigate("/support")}
              className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-3xl group shadow-sm"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    support_agent
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Hỗ trợ & AI Assistant</p>
                  <p className="text-[10px] text-gray-400 font-bold">
                    Chat với AI – Giải đáp nhanh
                  </p>
                </div>
              </div>
              <span className="material-symbols-outlined text-gray-300">
                chevron_right
              </span>
            </button>
            <div className="flex items-center justify-between p-4 bg-white dark:bg-surface-dark rounded-3xl shadow-sm">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-50 dark:bg-white/5 flex items-center justify-center text-gray-400">
                  <span className="material-symbols-outlined">
                    notifications
                  </span>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">Notifications</p>
                  <p className="text-[10px] text-gray-400 font-bold">
                    Email & Push alerts
                  </p>
                </div>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </section>

        <button
          onClick={() => navigate("/auth")}
          className="w-full border-2 border-red-500/20 text-red-500 font-black py-4 rounded-full flex items-center justify-center gap-3 mt-4 hover:bg-red-50 dark:hover:bg-red-900/10 transition-all"
        >
          <span className="material-symbols-outlined">logout</span> Log Out
        </button>
        <p className="text-center text-[10px] font-bold text-gray-300 tracking-widest uppercase">
          RentByk v2.4.0
        </p>
      </main>

      {/* Tab Bar */}
      <nav className="fixed bottom-0 inset-x-0 p-4 bg-white/80 dark:bg-surface-dark/80 backdrop-blur-xl border-t border-slate-100 dark:border-white/5 z-50">
        <div className="flex justify-between items-center max-w-md mx-auto px-4">
          <button
            onClick={() => navigate("/")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <span className="material-symbols-outlined">home</span>
            <span className="text-[10px] font-bold">Home</span>
          </button>
          <button
            onClick={() => navigate("/blog")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <span className="material-symbols-outlined">search</span>
            <span className="text-[10px] font-bold">Explore</span>
          </button>
          <button
            onClick={() => navigate("/history")}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <span className="material-symbols-outlined">pedal_bike</span>
            <span className="text-[10px] font-bold">My Rides</span>
          </button>
          <button
            onClick={() => navigate("/support")}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-primary transition-colors"
          >
            <span className="material-symbols-outlined">support_agent</span>
            <span className="text-[10px] font-bold">Support</span>
          </button>

          <button className="flex flex-col items-center gap-1 text-primary">
            <span className="material-symbols-outlined filled">person</span>
            <span className="text-[10px] font-black">Account</span>
          </button>
        </div>
      </nav>
    </div>
  );
};

export default Account;
