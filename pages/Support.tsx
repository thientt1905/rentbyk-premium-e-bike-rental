import React, { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

type ChatRole = "user" | "assistant";

type ChatMessage = {
  id: string;
  role: ChatRole;
  text: string;
  ts: number;
};

const SUPPORT_SYSTEM_PROMPT = `
Bạn là nhân viên CSKH của RentByk (dịch vụ thuê xe đạp điện).
Mục tiêu: hỗ trợ nhanh, thân thiện, giống CSKH thật, hỏi lại thông tin thiếu, hướng dẫn theo từng bước ngắn.

Quy tắc trả lời:
- Luôn chào ngắn gọn, hỏi 1–2 câu để làm rõ nếu thiếu dữ liệu (mã đơn, số điện thoại, thời gian thuê, địa điểm nhận xe…).
- Nếu khách hỏi giá/thuê: giải thích theo "gói giờ/ngày", nhắc phí giao/đặt cọc (nếu có) theo dạng “tuỳ khu vực/tuỳ xe”.
- Nếu khách gặp lỗi: đưa checklist xử lý nhanh trước, rồi mới yêu cầu thông tin bổ sung.
- Không bịa chính sách cụ thể nếu không có dữ liệu; hãy nói “mình cần kiểm tra hệ thống” và đề nghị khách cung cấp mã đơn.
- Giọng điệu: lịch sự, gần gũi, ngắn gọn, ưu tiên gạch đầu dòng.
- Kết thúc: đề nghị “mình hỗ trợ thêm gì nữa không?”.
`.trim();

function uid() {
  return Math.random().toString(16).slice(2) + Date.now().toString(16);
}

async function callGemini({
  apiKey,
  systemPrompt,
  history,
  userMessage,
}: {
  apiKey: string;
  systemPrompt: string;
  history: ChatMessage[];
  userMessage: string;
}): Promise<string> {
  // Gom hội thoại thành text để dễ kiểm soát (và tương thích nhiều biến thể API)
  const transcript = history
    .slice(-12)
    .map((m) => `${m.role === "user" ? "Khách" : "CSKH"}: ${m.text}`)
    .join("\n");

  const finalPrompt = `
${systemPrompt}

Bối cảnh hội thoại gần đây:
${transcript || "(chưa có)"}

Tin nhắn mới của khách:
Khách: ${userMessage}

Hãy trả lời với vai CSKH RentByk:
`.trim();

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=" +
    encodeURIComponent(apiKey);

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          role: "user",
          parts: [{ text: finalPrompt }],
        },
      ],
      generationConfig: {
        temperature: 0.6,
        topP: 0.9,
        maxOutputTokens: 512,
      },
    }),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    throw new Error(`Gemini API error: ${res.status} ${errText}`);
  }

  const data = await res.json();
  const text =
    data?.candidates?.[0]?.content?.parts?.map((p: any) => p.text).join("") ??
    "";
  return (
    text.trim() ||
    "Mình chưa nhận được nội dung trả lời. Bạn thử gửi lại giúp mình nhé."
  );
}

const Support: React.FC = () => {
  const navigate = useNavigate();

  // ===== Chat states =====
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: uid(),
      role: "assistant",
      text: "Chào bạn 👋 Mình là CSKH RentByk. Bạn cần hỗ trợ vấn đề gì ạ?\n\nBạn có thể nói rõ: thuê xe, đơn hàng, thanh toán hay sự cố khi nhận/đổi xe?",
      ts: Date.now(),
    },
  ]);
  const [input, setInput] = useState("");
  const [isSending, setIsSending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const apiKey = (
    process.env.GEMINI_API_KEY ||
    process.env.API_KEY ||
    ""
  ).trim();

  const listRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const quickChips = useMemo(
    () => [
      "Mình muốn hỏi giá thuê theo ngày/giờ",
      "Mình bị lỗi thanh toán",
      "Mình muốn kiểm tra trạng thái đơn hàng",
      "Mình cần đổi thời gian/địa điểm nhận xe",
      "Xe gặp sự cố khi đang sử dụng",
    ],
    []
  );

  useEffect(() => {
    if (!isChatOpen) return;
    // focus input khi mở chat
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [isChatOpen]);

  useEffect(() => {
    // auto scroll xuống cuối
    if (!isChatOpen) return;
    const el = listRef.current;
    if (!el) return;
    el.scrollTop = el.scrollHeight;
  }, [messages, isChatOpen]);

  useEffect(() => {
    // khóa scroll body khi mở chat
    if (!isChatOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [isChatOpen]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsChatOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const send = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isSending) return;

    setError(null);

    // Nếu chưa có API key thì báo ngay (đỡ “bấm mà im lặng”)
    if (!apiKey) {
      setError(
        "Bạn chưa cấu hình GEMINI_API_KEY trong .env.local (hoặc key đang rỗng)."
      );
      return;
    }

    const userMsg: ChatMessage = {
      id: uid(),
      role: "user",
      text: trimmed,
      ts: Date.now(),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsSending(true);

    try {
      const reply = await callGemini({
        apiKey,
        systemPrompt: SUPPORT_SYSTEM_PROMPT,
        history: [...messages, userMsg],
        userMessage: trimmed,
      });

      const botMsg: ChatMessage = {
        id: uid(),
        role: "assistant",
        text: reply,
        ts: Date.now(),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (e: any) {
      setError(e?.message || "Có lỗi khi gọi AI. Bạn thử lại giúp mình nhé.");
    } finally {
      setIsSending(false);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen pb-20 font-jakarta">
      <header className="sticky top-0 z-50 bg-white/95 dark:bg-background-dark/95 backdrop-blur-sm p-4 border-b border-slate-100 dark:border-white/10">
        <div className="max-w-7xl mx-auto flex items-center">
          <button
            onClick={() => navigate(-1)}
            className="w-12 h-12 rounded-full flex items-center justify-center hover:bg-black/5"
          >
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <h1 className="flex-1 text-center font-bold text-lg mr-12">
            Liên hệ & Hỗ trợ
          </h1>
        </div>
      </header>

      <main className="max-w-4xl mx-auto p-6 flex flex-col gap-10">
        <div>
          <h2 className="text-3xl font-black mb-2">
            Chúng tôi có thể giúp gì cho bạn?
          </h2>
          <p className="text-gray-500">
            Chọn phương thức liên hệ phù hợp nhất với bạn.
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm hover:border-primary border-2 border-transparent transition-all cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <span className="material-symbols-outlined filled">call</span>
            </div>
            <h3 className="font-bold text-lg">Hotline</h3>
            <p className="text-sm text-gray-500">1900 1234</p>
          </div>
          <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm hover:border-primary border-2 border-transparent transition-all cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <span className="material-symbols-outlined filled">mail</span>
            </div>
            <h3 className="font-bold text-lg">Email</h3>
            <p className="text-sm text-gray-500">support@rentbyk.vn</p>
          </div>
          <div className="bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm hover:border-primary border-2 border-transparent transition-all cursor-pointer">
            <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
              <span className="material-symbols-outlined filled">
                storefront
              </span>
            </div>
            <h3 className="font-bold text-lg">Ghé cửa hàng</h3>
            <p className="text-sm text-gray-500">Xem bản đồ</p>
          </div>
        </div>

        {/* Form */}
        <section>
          <h3 className="text-2xl font-black mb-6">Gửi tin nhắn</h3>
          <form className="bg-white dark:bg-surface-dark p-8 rounded-[2.5rem] shadow-sm flex flex-col gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold ml-4">Tên của bạn</label>
              <input
                type="text"
                placeholder="Nguyễn Văn A"
                className="w-full bg-background-light dark:bg-background-dark border-none rounded-full py-4 px-6 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold ml-4">Email liên hệ</label>
              <input
                type="email"
                placeholder="example@email.com"
                className="w-full bg-background-light dark:bg-background-dark border-none rounded-full py-4 px-6 text-sm"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold ml-4">Nội dung</label>
              <textarea
                rows={4}
                placeholder="Mô tả vấn đề bạn đang gặp phải..."
                className="w-full bg-background-light dark:bg-background-dark border-none rounded-3xl py-4 px-6 text-sm resize-none"
              ></textarea>
            </div>
            <button
              type="button"
              className="w-full bg-primary hover:bg-primary-hover text-background-dark font-black py-4 rounded-full mt-4 shadow-lg shadow-primary/20"
            >
              Gửi tin nhắn
            </button>
          </form>
        </section>

        {/* FAQ */}
        <section>
          <h3 className="text-2xl font-black mb-6">Câu hỏi thường gặp</h3>
          <div className="flex flex-col gap-4">
            <details className="group bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm transition-all border border-transparent open:border-primary/20">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h4 className="font-bold">Làm thế nào để thuê xe?</h4>
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Bạn chỉ cần tải ứng dụng, đăng ký tài khoản, chọn loại xe yêu
                thích và tiến hành thanh toán là có thể bắt đầu hành trình ngay.
              </p>
            </details>
            <details className="group bg-white dark:bg-surface-dark p-6 rounded-3xl shadow-sm transition-all border border-transparent open:border-primary/20">
              <summary className="flex items-center justify-between cursor-pointer list-none">
                <h4 className="font-bold">Chính sách hoàn tiền như thế nào?</h4>
                <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                  expand_more
                </span>
              </summary>
              <p className="mt-4 text-sm text-gray-500 leading-relaxed">
                Chúng tôi cam kết hoàn tiền 100% nếu bạn hủy đặt chỗ trước 24h.
                Đối với các trường hợp trễ hạn hoặc sự cố, vui lòng liên hệ
                hotline hỗ trợ.
              </p>
            </details>
          </div>
        </section>

        {/* Map */}
        <section>
          <h3 className="text-2xl font-black mb-6">Vị trí cửa hàng</h3>
          <div className="relative rounded-[2.5rem] overflow-hidden shadow-lg aspect-video">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage:
                  'url("https://lh3.googleusercontent.com/aida-public/AB6AXuB1nUI5i0-HGNelihLSEZtmuHfLw-gmMa2Im0YBD98xhTO9JRG1wC_1kLkgw10oRIyJGBO5JYdbInqHSDAUsu2jQtfTHYp8I7lp-0hL7azbi_s8mDKyiqrzY7scGuCdP9kGXOGGBGKdgZQS6CaveK0Cy0IfG-G70_fSNbn6kruBloOOlV3rxV09U8Wj2bnGMvZZ1MrJTam1VIelPASXtNbh68qIIODTpZm4Qk5IyokVFRB5ZDbQ6ZqzsxuL4klbQBbH9w6Y09-6HRQ")',
              }}
            ></div>
            <div className="absolute inset-0 bg-black/10 flex items-center justify-center">
              <div className="bg-white/95 dark:bg-surface-dark/95 backdrop-blur-md px-6 py-3 rounded-full flex items-center gap-3 shadow-2xl">
                <span className="material-symbols-outlined text-red-500 filled">
                  location_on
                </span>
                <span className="font-black">RentByk HQ</span>
              </div>
            </div>
            <div className="absolute bottom-6 left-6 right-6 p-4 bg-white/90 dark:bg-surface-dark/90 backdrop-blur-md rounded-2xl">
              <p className="text-sm font-bold">
                123 Đường Lê Lợi, Quận 1, TP. Hồ Chí Minh
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* FAB (giữ UI cũ, chỉ thêm onClick) */}
      <div className="fixed bottom-6 right-6">
        <button
          onClick={() => setIsChatOpen(true)}
          className="bg-primary text-background-dark p-4 rounded-full flex items-center gap-3 shadow-[0_10px_30px_rgba(48,232,122,0.4)] hover:scale-105 transition-all"
        >
          <div className="relative">
            <span className="material-symbols-outlined text-3xl">
              smart_toy
            </span>
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full border-2 border-primary animate-pulse"></span>
          </div>
          <div className="text-left leading-none">
            <p className="font-black text-sm">Chat hỗ trợ</p>
            <p className="text-[10px] opacity-70">Phản hồi ngay</p>
          </div>
        </button>
      </div>

      {/* Chat Overlay */}
      {isChatOpen && (
        <div className="fixed inset-0 z-[100]">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
            onClick={() => setIsChatOpen(false)}
          />

          {/* Panel */}
          <div className="absolute right-4 bottom-4 left-4 sm:left-auto sm:w-[420px] sm:right-6 sm:bottom-6">
            <div className="bg-white dark:bg-surface-dark rounded-[2rem] shadow-2xl overflow-hidden border border-slate-100 dark:border-white/10">
              {/* Header */}
              <div className="p-4 border-b border-slate-100 dark:border-white/10 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                    <span className="material-symbols-outlined filled">
                      support_agent
                    </span>
                  </div>
                  <div className="leading-tight">
                    <p className="font-black">CSKH RentByk</p>
                    <p className="text-[10px] text-gray-400 font-bold">
                      {isSending ? "Đang trả lời..." : "Online"}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setMessages((prev) =>
                        prev.length > 1
                          ? [
                              prev[0],
                              {
                                id: uid(),
                                role: "assistant",
                                text: "Mình đã làm mới cuộc trò chuyện. Bạn muốn hỗ trợ về vấn đề gì ạ?",
                                ts: Date.now(),
                              },
                            ]
                          : prev
                      );
                      setError(null);
                    }}
                    className="w-10 h-10 rounded-full hover:bg-black/5 flex items-center justify-center"
                    title="Làm mới chat"
                  >
                    <span className="material-symbols-outlined">
                      restart_alt
                    </span>
                  </button>

                  <button
                    onClick={() => setIsChatOpen(false)}
                    className="w-10 h-10 rounded-full hover:bg-black/5 flex items-center justify-center"
                    title="Đóng"
                  >
                    <span className="material-symbols-outlined">close</span>
                  </button>
                </div>
              </div>

              {/* Body */}
              <div className="p-4">
                {/* Quick chips */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {quickChips.map((c) => (
                    <button
                      key={c}
                      onClick={() => send(c)}
                      className="px-3 py-1.5 rounded-full bg-primary/10 text-primary text-[11px] font-black hover:bg-primary/15 transition"
                      disabled={isSending}
                    >
                      {c}
                    </button>
                  ))}
                </div>

                {/* Messages */}
                <div
                  ref={listRef}
                  className="h-[340px] overflow-y-auto pr-1 flex flex-col gap-3"
                >
                  {messages.map((m) => (
                    <div
                      key={m.id}
                      className={`flex ${
                        m.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      <div
                        className={`max-w-[85%] whitespace-pre-wrap text-sm leading-relaxed px-4 py-3 rounded-3xl ${
                          m.role === "user"
                            ? "bg-primary text-background-dark font-bold"
                            : "bg-background-light dark:bg-background-dark text-gray-700 dark:text-gray-200"
                        }`}
                      >
                        {m.text}
                      </div>
                    </div>
                  ))}

                  {isSending && (
                    <div className="flex justify-start">
                      <div className="bg-background-light dark:bg-background-dark px-4 py-3 rounded-3xl text-sm text-gray-500">
                        Đang nhập...
                      </div>
                    </div>
                  )}
                </div>

                {/* Error */}
                {error && (
                  <div className="mt-3 text-xs font-bold text-red-500 bg-red-50 dark:bg-red-900/10 p-3 rounded-2xl">
                    {error}
                  </div>
                )}

                {/* Input */}
                <div className="mt-4 flex items-center gap-3">
                  <input
                    ref={inputRef}
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        send(input);
                      }
                    }}
                    placeholder="Nhập nội dung cần hỗ trợ..."
                    className="flex-1 bg-background-light dark:bg-background-dark border-none rounded-full py-3 px-5 text-sm"
                    disabled={isSending}
                  />
                  <button
                    onClick={() => send(input)}
                    disabled={isSending || !input.trim()}
                    className="w-11 h-11 rounded-full bg-primary text-background-dark flex items-center justify-center shadow-lg shadow-primary/20 disabled:opacity-50"
                    title="Gửi"
                  >
                    <span className="material-symbols-outlined">send</span>
                  </button>
                </div>

                <p className="mt-3 text-[10px] text-gray-400 font-bold">
                  Mẹo: Nếu liên quan đơn hàng, bạn gửi giúp mình{" "}
                  <span className="text-primary">mã đơn</span> hoặc{" "}
                  <span className="text-primary">SĐT đặt xe</span> để mình kiểm
                  tra nhanh.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Support;
