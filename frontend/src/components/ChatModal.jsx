import { useState, useEffect, useCallback, useRef } from "react";
import api from "../api"; 
import { Send, X } from "lucide-react";

const ChatModal = ({ listing, hostId, onClose }) => {
  const [msg, setMsg] = useState("");
  const [history, setHistory] = useState([]);
  const scrollRef = useRef(null);

  // 1. Memoize the fetch function
  const fetchMessages = useCallback(async () => {
    try {
      const res = await api.get(`/api/chat/${listing.id}/${hostId}/`);
      setHistory(res.data);
    } catch (error) {
      console.error("Vro, fetch failed:", error);
    }
  }, [listing.id, hostId]);

  // 2. Fixed Effect: Handles polling and initial load safely
  useEffect(() => {
    // We use a small timeout to move the initial call out of the synchronous render cycle
    const initialTimeout = setTimeout(() => {
      fetchMessages();
    }, 0);

    const interval = setInterval(() => {
      fetchMessages();
    }, 3000);

    return () => {
      clearTimeout(initialTimeout);
      clearInterval(interval);
    };
  }, [fetchMessages]);

  // 3. Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history]);

  const sendMsg = async (e) => {
    e.preventDefault();
    if (!msg.trim()) return;

    try {
      await api.post(`/api/chat/${listing.id}/${hostId}/`, { content: msg });
      setMsg("");
      fetchMessages(); 
    } catch (error) {
      console.error("Send failed:", error);
    }
  };

  return (
    <div className="fixed bottom-10 right-10 w-80 bg-white shadow-2xl rounded-2xl border flex flex-col h-[450px] z-50 animate-in slide-in-from-right-5">
      {/* Header */}
      <div className="bg-[#FF5A5F] p-4 text-white font-bold rounded-t-2xl flex justify-between items-center">
        <span>Chat with Host</span>
        <button onClick={onClose} className="hover:scale-110 transition">
          <X size={20} />
        </button>
      </div>

      {/* Message History */}
      <div 
        ref={scrollRef}
        className="flex-grow p-4 overflow-y-auto space-y-3 bg-gray-50 flex flex-col scroll-smooth"
      >
        {history.length > 0 ? (
          history.map((m, index) => (
            <div 
              key={index} 
              className={`max-w-[85%] p-3 rounded-2xl text-sm shadow-sm transition-all ${
                m.is_sender 
                  ? "bg-[#FF5A5F] text-white ml-auto rounded-tr-none" 
                  : "bg-white text-gray-800 mr-auto rounded-tl-none border border-gray-100"
              }`}
            >
              {m.content}
            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 text-xs mt-10 italic">Start the conversation, vro! 👋</p>
        )}
      </div>

      {/* Input Area */}
      <form onSubmit={sendMsg} className="p-4 border-t bg-white flex gap-2">
        <input 
          value={msg} 
          onChange={(e) => setMsg(e.target.value)} 
          className="flex-grow border rounded-full px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-[#FF5A5F]/20 focus:border-[#FF5A5F] transition-all" 
          placeholder="Type a message..." 
        />
        <button 
          type="submit" 
          disabled={!msg.trim()}
          className="bg-[#FF5A5F] text-white p-2 rounded-full hover:bg-[#e34c51] transition disabled:opacity-50 disabled:bg-gray-300"
        >
          <Send size={18} />
        </button>
      </form>
    </div>
  );
};

export default ChatModal;