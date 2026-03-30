import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, Plus, Bot, User, Sparkles, MessageSquare, Menu, X } from "lucide-react";



const CHIPS = ["What's new in AI?", "Write a Python script", "Explain LangGraph", "Help me debug"];

const BotIcon = () => (
  <Sparkles className="w-6 h-6 text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.7)]" />
);

export default function App() {

  const [threadId, setThreadId] = useState(Date.now().toString());
  const [chatList, setChatList] = useState([]);

  const [input, setInput] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const chatRef = useRef(null);

  // ✅ ADD THIS ABOVE sendMessage (IMPORTANT)
  const fetchThreads = async () => {
    const res = await fetch("http://localhost:3000/threads");
    const data = await res.json();
    setChatList(data);
  };

  // ✅ FIX THIS useEffect
  useEffect(() => {
    fetchThreads();
  }, []);

  // ✅ FIXED sendMessage
  const sendMessage = async (overrideInput) => {
    const messageToSend = overrideInput || input;
    if (!messageToSend.trim()) return;

    const userMessage = { role: "user", content: messageToSend };
    setMessages((prev) => [...prev, userMessage]);
    setLoading(true);
    setInput("");

    try {
      const res = await fetch("http://localhost:3000/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: messageToSend, threadId }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply }
      ]);

      // 🔥 IMPORTANT
      await fetchThreads();

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };
  const loadChat = async (id) => {
    setThreadId(id);

    const res = await fetch(`http://localhost:3000/history?threadId=${id}`);
    const data = await res.json();

    setMessages(data);
  };
  useEffect(() => {
    chatRef.current?.scrollTo({ top: chatRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="flex h-screen bg-[#0b0f1a] text-slate-200 overflow-hidden font-sans">

      {/* Sidebar */}
      <motion.div
        initial={false}
        animate={{ width: sidebarOpen ? 260 : 0 }}
        className="bg-[#0b0f1a] border-r border-white/10 flex flex-col relative overflow-hidden"
      >
        <div className="p-5 flex flex-col h-full min-w-[260px]">
          <div className="flex items-center gap-3 mb-8 px-2">
            <div className="bg-blue-500 p-2 rounded-xl shadow-lg shadow-blue-500/20">
              <Sparkles size={20} className="text-white" />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-white">AI Agent</h2>
          </div>

          <button
            onClick={() => {
              setThreadId(Date.now().toString());
              setMessages([]);
            }}
            className="flex items-center gap-2 w-full bg-white/5 hover:bg-white/10 border border-white/10 p-3 rounded-xl transition-all duration-200 text-sm font-medium"
          >
            <Plus size={18} /> New Chat
          </button>

          <div className="mt-8 flex-1 overflow-y-auto space-y-2">
            <p className="text-[10px] uppercase tracking-[2px] text-slate-500 font-bold px-2 mb-4">
              Recent History
            </p>

            {chatList.map((chat) => (
              <div
                key={chat._id}
                onClick={() => loadChat(chat._id)}
                className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg text-xs text-blue-400 truncate cursor-pointer hover:bg-blue-500/20"
              >
                {chat.lastMessage?.slice(0, 30)}
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex flex-col flex-1 relative h-screen">

        {/* Header */}
        <header className="h-16 border-b border-white/5 flex items-center justify-between px-6 bg-[#0b0f1a]/50 backdrop-blur-xl z-10">
          <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2 hover:bg-white/5 rounded-lg transition-colors">
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">System Online</span>
          </div>
        </header>

        {/* Chat Scroll Area */}
        <div ref={chatRef} className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar">
          <div className="max-w-5xl mx-auto w-full">
            <AnimatePresence>
              {/* Welcome Screen */}
              {messages.length === 0 && !loading && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-20 text-center"
                >
                  <div className="w-16 h-16 rounded-2xl bg-[#161b26] border border-white/10 flex items-center justify-center mb-6 shadow-[0_0_25px_rgba(139,92,246,0.35),0_0_60px_rgba(139,92,246,0.15)]">
                    <Sparkles size={20} className="text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-white mb-2">How can I help?</h3>
                  <p className="text-slate-400 max-w-sm mb-10">Ask me anything — I can search the web, write code, debug errors, and more.</p>

                  <div className="flex flex-wrap gap-2 justify-center max-w-xl">
                    {CHIPS.map((chip, i) => (
                      <button
                        key={i}
                        onClick={() => sendMessage(chip)}
                        className="
        px-6 py-3
        rounded-full
        bg-[#161b26]
        border border-white/10
        text-base text-slate-300
        hover:bg-white/10
        hover:text-white
        transition-all duration-200
        shadow-[0_0_10px_rgba(139,92,246,0.15)]
      "
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Message List */}
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex items-start gap-4 mb-6 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                >
                  <div className={`p-2.5 rounded-xl shrink-0 shadow-lg ${msg.role === "user" ? "bg-blue-600" : "bg-slate-800 border border-white/10"}`}>
                    {msg.role === "user" ? <User size={18} /> : <Bot size={18} />}
                  </div>
                  <div className={`relative px-5 py-3.5 rounded-2xl max-w-[80%] text-[15px] leading-relaxed shadow-sm ${msg.role === "user"
                    ? "bg-blue-600 text-white rounded-tr-none"
                    : "bg-[#161b26] text-slate-200 rounded-tl-none border border-white/5 prose-custom"
                    }`}>
                    {msg.role === "user" ? (
                      <p>{msg.content}</p>
                    ) : (
                      <ReactMarkdown
                        remarkPlugins={[remarkGfm]}   // ← yeh add karo
                        rehypePlugins={[rehypeHighlight]}
                        components={{
                          // Headings
                          h1: ({ node, ...props }) => (
                            <h1 className="text-xl font-bold text-white mt-6 mb-3 pb-2 border-b border-white/10" {...props} />
                          ),
                          h2: ({ node, ...props }) => (
                            <h2 className="text-lg font-semibold text-white mt-5 mb-2 pb-1 border-b border-white/5" {...props} />
                          ),
                          h3: ({ node, ...props }) => (
                            <h3 className="text-base font-semibold text-blue-300 mt-4 mb-2" {...props} />
                          ),

                          // Paragraph
                          p: ({ node, ...props }) => (
                            <p className="text-slate-300 leading-[1.8] mb-3 last:mb-0" {...props} />
                          ),

                          // Bold & Italic
                          strong: ({ node, ...props }) => (
                            <strong className="font-semibold text-white" {...props} />
                          ),
                          em: ({ node, ...props }) => (
                            <em className="italic text-slate-400" {...props} />
                          ),

                          // Inline code
                          code: ({ node, inline, className, children, ...props }) =>
                            inline ? (
                              <code className="bg-white/10 text-blue-300 px-1.5 py-0.5 rounded-md text-[13px] font-mono" {...props}>
                                {children}
                              </code>
                            ) : (
                              <code className={className} {...props}>{children}</code>
                            ),

                          // Code block
                          pre: ({ node, ...props }) => (
                            <pre className="bg-[#0d1117] border border-white/10 rounded-xl p-4 overflow-x-auto text-[13px] my-4 font-mono" {...props} />
                          ),

                          // Bullet list
                          ul: ({ node, ...props }) => (
                            <ul className="my-3 space-y-1.5 pl-1" {...props} />
                          ),
                          ol: ({ node, ...props }) => (
                            <ol className="my-3 space-y-1.5 pl-4 list-decimal" {...props} />
                          ),
                          li: ({ node, children, ...props }) => (
                            <li className="flex items-start gap-2 text-slate-300 leading-relaxed" {...props}>
                              <span className="mt-[9px] w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                              <span>{children}</span>
                            </li>
                          ),

                          // ✅ TABLE - yeh sabse important hai
                          table: ({ node, ...props }) => (
                            <div className="overflow-x-auto my-4 rounded-xl border border-white/10">
                              <table className="w-full text-sm text-left border-collapse" {...props} />
                            </div>
                          ),
                          thead: ({ node, ...props }) => (
                            <thead className="bg-blue-500/10 text-slate-300 text-[11px] uppercase tracking-wider" {...props} />
                          ),
                          tbody: ({ node, ...props }) => (
                            <tbody className="divide-y divide-white/5" {...props} />
                          ),
                          tr: ({ node, ...props }) => (
                            <tr className="hover:bg-white/3 transition-colors" {...props} />
                          ),
                          th: ({ node, ...props }) => (
                            <th className="px-4 py-3 font-semibold text-blue-300 border-b border-white/10" {...props} />
                          ),
                          td: ({ node, ...props }) => (
                            <td className="px-4 py-2.5 text-slate-300" {...props} />
                          ),

                          // Blockquote
                          blockquote: ({ node, ...props }) => (
                            <blockquote className="border-l-2 border-blue-500 pl-4 my-3 text-slate-400 italic bg-white/3 py-2 rounded-r-lg" {...props} />
                          ),

                          // HR
                          hr: () => <hr className="border-white/10 my-5" />,

                          // Link
                          a: ({ node, ...props }) => (
                            <a className="text-blue-400 underline underline-offset-2 hover:text-blue-300 transition-colors" target="_blank" rel="noreferrer" {...props} />
                          ),
                        }}
                      >
                        {msg.content}
                      </ReactMarkdown>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Typing Loader */}
              {loading && (
                <div className="flex items-center gap-4">
                  <div className="p-2.5 rounded-xl bg-slate-800 border border-white/10"><Bot size={18} /></div>
                  <div className="flex gap-1.5 px-5 py-4 bg-[#161b26] rounded-2xl rounded-tl-none border border-white/5">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></span>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-t from-[#0b0f1a] via-[#0b0f1a] to-transparent">
          <div className="max-w-4xl mx-auto relative">
            <textarea
              rows="1"
              className="w-full bg-[#161b26] border border-white/10 p-4 pr-16 rounded-2xl outline-none focus:border-blue-500/50 focus:ring-4 focus:ring-blue-500/10 transition-all resize-none shadow-2xl placeholder:text-slate-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message..."
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), sendMessage())}
            />
            <button
              onClick={() => sendMessage()}
              className="absolute right-3 bottom-3 p-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-500 hover:scale-105 transition-all shadow-lg shadow-blue-600/30"
            >
              <Send size={18} />
            </button>
          </div>
          <p className="text-center text-[10px] text-slate-500 mt-4 font-medium uppercase tracking-widest">
            AI can make mistakes. Verify important info.
          </p>
        </div>
      </div>
    </div>
  );
}