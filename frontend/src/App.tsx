import { useState, useRef, useEffect, type KeyboardEvent } from "react";
import axios from "axios";

const API = "http://localhost:3000";

type ChatMessage = {
  type: "user" | "bot";
  text: string;
  timestamp: string;
};

function Toast({ message, type, visible }: { message: string; type: string; visible: boolean }) {
  return (
    <div
      style={{
        position: "fixed",
        bottom: 24,
        left: "50%",
        transform: "translateX(-50%)",
        background: "white",
        border: `1px solid ${type === "success" ? "#b2dfdb" : type === "error" ? "#f5c6cb" : "#e0e0e0"}`,
        borderRadius: 12,
        padding: "10px 20px",
        fontSize: 13,
        color: type === "success" ? "#00875a" : type === "error" ? "#c0392b" : "#333",
        boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        opacity: visible ? 1 : 0,
        pointerEvents: "none" as const,
        transition: "opacity 0.2s",
        zIndex: 100,
        whiteSpace: "nowrap",
      }}
    >
      {message}
    </div>
  );
}

export default function App() {
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState<ChatMessage[]>([]);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [typing, setTyping] = useState(false);
  const [toast, setToast] = useState({ message: "", type: "", visible: false });
  const chatEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chat, typing]);

  function showToast(msg: string, type: string = "") {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message: msg, type, visible: true });
    toastTimer.current = setTimeout(() => setToast((t) => ({ ...t, visible: false })), 2600);
  }

  const register = async () => {
    setLoading(true);
    try {
      await axios.post(`${API}/auth/register`, { email: "test@test.com", password: "123456" });
      showToast("Registered successfully", "success");
    } catch {
      showToast("Registration failed. Check server connection.", "error");
    } finally {
      setLoading(false);
    }
  };

  const login = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/auth/login`, { email: "test@test.com", password: "123456" });
      setToken(res.data.token);
      showToast("Logged in successfully", "success");
    } catch {
      showToast("Login failed. Check server connection.", "error");
    } finally {
      setLoading(false);
    }
  };

  const validate = async () => {
    if (!code.trim()) { showToast("Enter a gift card code first"); return; }
    if (!token) { showToast("Please log in first", "error"); return; }
    try {
      await axios.post(
        `${API}/giftcard/validate`,
        { code },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      showToast("Gift card validated!", "success");
      setCode("");
    } catch {
      showToast("Invalid gift card code.", "error");
    }
  };

  const sendMessage = async () => {
    if (!message.trim() || !token) return;
    const userMsg = message;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setMessage("");
    if (textareaRef.current) textareaRef.current.style.height = "auto";

    setChat((prev) => [...prev, { type: "user", text: userMsg, timestamp: time }]);
    setTyping(true);

    try {
      const res = await axios.post(
        `${API}/chat`,
        { message: userMsg },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTyping(false);
      setChat((prev) => [...prev, { type: "bot", text: res.data.reply, timestamp: time }]);
    } catch {
      setTyping(false);
      setChat((prev) => [...prev, { type: "bot", text: "Something went wrong. Please try again.", timestamp: time }]);
    }
  };

  const handleKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const autoResize = (el: HTMLTextAreaElement) => {
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 120) + "px";
  };

  const BRAND = "#6C5CE7";
  const BRAND_DARK = "#4834d4";

  return (
    <div style={{ minHeight: "100vh", background: "#f4f3ff", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600&family=DM+Mono:wght@500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        textarea:focus, input:focus { outline: none; }
        textarea { font-family: inherit; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #d1cef5; border-radius: 99px; }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes bounce {
          0%, 60%, 100% { transform: translateY(0); }
          30% { transform: translateY(-5px); }
        }
        .msg-row { animation: fadeUp 0.22s ease both; }
        .typing-dot {
          width: 6px; height: 6px; border-radius: 99px;
          background: #b2bec3; display: inline-block;
          animation: bounce 1.2s infinite ease-in-out;
        }
        .typing-dot:nth-child(2) { animation-delay: 0.2s; }
        .typing-dot:nth-child(3) { animation-delay: 0.4s; }
        .btn-ghost {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px; font-weight: 500;
          border-radius: 10px; border: 1px solid #e0dff8;
          padding: 7px 14px; cursor: pointer;
          background: #fff; color: #555;
          transition: background 0.15s, border-color 0.15s, transform 0.1s;
          white-space: nowrap;
        }
        .btn-ghost:hover { background: #f4f3ff; border-color: #c5c0f0; }
        .btn-ghost:active { transform: scale(0.97); }
        .btn-primary {
          font-family: 'DM Sans', system-ui, sans-serif;
          font-size: 13px; font-weight: 500;
          border-radius: 10px; border: 1px solid ${BRAND_DARK};
          padding: 7px 14px; cursor: pointer;
          background: ${BRAND}; color: #fff;
          transition: background 0.15s, transform 0.1s;
          white-space: nowrap;
        }
        .btn-primary:hover { background: ${BRAND_DARK}; }
        .btn-primary:active { transform: scale(0.97); }
        .btn-primary:disabled { background: #b2bec3; border-color: #b2bec3; cursor: not-allowed; }
        .gc-input {
          flex: 1; font-family: 'DM Mono', monospace; font-size: 13px; font-weight: 500;
          background: #faf9ff; color: #333;
          border: 1px solid #e0dff8; border-radius: 10px;
          padding: 8px 12px; letter-spacing: 0.5px;
          transition: border-color 0.15s;
        }
        .gc-input:focus { border-color: ${BRAND}; }
        .gc-input::placeholder { color: #b0accc; letter-spacing: 0; font-family: 'DM Sans', system-ui; font-weight: 400; }
        .msg-textarea {
          flex: 1; font-size: 14px; line-height: 1.5;
          background: transparent; color: #333;
          border: none; resize: none; max-height: 120px;
          padding: 6px 0;
        }
        .msg-textarea::placeholder { color: #b0accc; }
        .msg-textarea:disabled { opacity: 0.4; cursor: not-allowed; }
        .send-btn {
          width: 38px; height: 38px; flex-shrink: 0;
          border-radius: 99px; background: ${BRAND}; border: none;
          cursor: pointer; display: flex; align-items: center; justify-content: center;
          transition: background 0.15s, transform 0.1s;
        }
        .send-btn:hover { background: ${BRAND_DARK}; }
        .send-btn:active { transform: scale(0.94); }
        .send-btn:disabled { background: #e0dff8; cursor: not-allowed; }
      `}</style>

      <div style={{ width: "100%", maxWidth: 760, height: "90vh", display: "flex", flexDirection: "column", gap: 10 }}>

        {/* ── HEADER ── */}
        <div style={{ background: "#fff", border: "1px solid #e8e6fb", borderRadius: 18, padding: "14px 18px", display: "flex", alignItems: "center", gap: 12 }}>
          {/* Avatar */}
          <div style={{ width: 42, height: 42, borderRadius: "50%", background: `linear-gradient(135deg, ${BRAND} 0%, #a29bfe 100%)`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 2a5 5 0 1 0 0 10A5 5 0 0 0 12 2z" />
              <path d="M12 14c-5 0-8 2-8 4v2h16v-2c0-2-3-4-8-4z" />
            </svg>
          </div>
          {/* Info */}
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: "#1a1a2e", letterSpacing: "-0.2px" }}>Gift Card Assistant</div>
            <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 2 }}>
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: token ? "#00b894" : "#b2bec3", flexShrink: 0, display: "inline-block" }} />
              <span style={{ fontSize: 12, color: "#888" }}>{token ? "Connected · ready to help" : "Not connected — log in to chat"}</span>
            </div>
          </div>
          {/* Actions */}
          <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
            <button className="btn-ghost" onClick={register} disabled={loading}>Register</button>
            {!token
              ? <button className="btn-primary" onClick={login} disabled={loading}>{loading ? "Logging in…" : "Log in"}</button>
              : <div style={{ fontSize: 12, fontWeight: 500, background: "#e8f8f2", color: "#00875a", border: "1px solid #b2dfdb", borderRadius: 99, padding: "5px 12px", display: "flex", alignItems: "center", gap: 5 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#00875a", display: "inline-block" }} />
                Authenticated
              </div>
            }
          </div>
        </div>

        {/* ── GIFT CARD BAR ── */}
        <div style={{ background: "#fff", border: "1px solid #e8e6fb", borderRadius: 14, padding: "10px 12px", display: "flex", gap: 8, alignItems: "center" }}>
          <span style={{ fontSize: 12, fontWeight: 500, color: "#888", whiteSpace: "nowrap", display: "flex", alignItems: "center", gap: 6 }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="7" width="20" height="14" rx="2" /><path d="M16 7V5a4 4 0 0 0-8 0v2" />
            </svg>
            Gift code
          </span>
          <input className="gc-input" placeholder="e.g. GIFT-XXXX-XXXX-XXXX" value={code} onChange={(e) => setCode(e.target.value)} />
          <button className="btn-ghost" onClick={validate} style={{ padding: "7px 16px" }}>Validate</button>
        </div>

        {/* ── CHAT AREA ── */}
        <div style={{ flex: 1, overflowY: "auto", display: "flex", flexDirection: "column", gap: 4, padding: "4px 2px" }}>
          {chat.length === 0 && !typing && (
            <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 10, padding: 40, textAlign: "center" }}>
              <div style={{ width: 52, height: 52, borderRadius: 14, background: "#f4f3ff", border: "1px solid #e8e6fb", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#b0accc" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </div>
              <div style={{ fontSize: 15, fontWeight: 500, color: "#333" }}>No messages yet</div>
              <div style={{ fontSize: 13, color: "#888", maxWidth: 240, lineHeight: 1.6 }}>Log in and start chatting with the Gift Card Assistant.</div>
            </div>
          )}

          {chat.map((msg, i) => (
            <div key={i} className="msg-row" style={{ display: "flex", flexDirection: msg.type === "user" ? "row-reverse" : "row", gap: 8, padding: "3px 0" }}>
              {/* Avatar */}
              <div style={{
                width: 30, height: 30, borderRadius: "50%", flexShrink: 0, marginTop: 2,
                display: "flex", alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 600,
                background: msg.type === "bot" ? `linear-gradient(135deg, ${BRAND} 0%, #a29bfe 100%)` : "#f4f3ff",
                border: msg.type === "user" ? "1px solid #e8e6fb" : "none",
                color: msg.type === "bot" ? "#fff" : "#888",
              }}>
                {msg.type === "bot" ? "AI" : "U"}
              </div>
              {/* Bubble */}
              <div style={{ display: "flex", flexDirection: "column", gap: 2, maxWidth: "70%", alignItems: msg.type === "user" ? "flex-end" : "flex-start" }}>
                <div style={{
                  padding: "9px 14px",
                  borderRadius: 16,
                  borderBottomLeftRadius: msg.type === "bot" ? 4 : 16,
                  borderBottomRightRadius: msg.type === "user" ? 4 : 16,
                  fontSize: 14, lineHeight: 1.55, wordBreak: "break-word",
                  background: msg.type === "user" ? BRAND : "#fff",
                  border: msg.type === "bot" ? "1px solid #e8e6fb" : "none",
                  color: msg.type === "user" ? "#fff" : "#1a1a2e",
                }}>
                  {msg.text}
                </div>
                <div style={{ fontSize: 10, color: "#b0accc", padding: "0 4px" }}>{msg.timestamp}</div>
              </div>
            </div>
          ))}

          {/* Typing indicator */}
          {typing && (
            <div className="msg-row" style={{ display: "flex", gap: 8, padding: "3px 0" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 600, background: `linear-gradient(135deg, ${BRAND} 0%, #a29bfe 100%)`, color: "#fff" }}>AI</div>
              <div style={{ background: "#fff", border: "1px solid #e8e6fb", borderRadius: 16, borderBottomLeftRadius: 4, padding: "12px 16px", display: "flex", gap: 4, alignItems: "center" }}>
                <span className="typing-dot" />
                <span className="typing-dot" />
                <span className="typing-dot" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* ── INPUT BAR ── */}
        <div style={{ background: "#fff", border: "1px solid #e8e6fb", borderRadius: 18, padding: "10px 10px 10px 16px", display: "flex", gap: 8, alignItems: "flex-end" }}>
          <textarea
            ref={textareaRef}
            className="msg-textarea"
            rows={1}
            placeholder={token ? "Ask me anything about gift cards…" : "Log in to start chatting…"}
            value={message}
            disabled={!token}
            onChange={(e) => { setMessage(e.target.value); autoResize(e.target); }}
            onKeyDown={handleKey}
          />
          <button className="send-btn" disabled={!token} onClick={sendMessage}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={token ? "#fff" : "#b0accc"} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="22" y1="2" x2="11" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </div>

      <Toast message={toast.message} type={toast.type} visible={toast.visible} />
    </div>
  );
}