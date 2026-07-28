"use client";
import { useState } from "react";
import { fetcher } from "@/lib/api";

export default function MentalHealthChat() {
  const [message, setMessage] = useState("");
  const [chatLog, setChatLog] = useState<{sender: string, text: string}[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!message.trim()) return;
    const userMsg = message;
    setMessage("");
    setChatLog(prev => [...prev, { sender: "user", text: userMsg }]);
    setLoading(true);

    try {
      const res = await fetcher("/chat/message", {
        method: "POST",
        body: JSON.stringify({ message: userMsg })
      });
      setChatLog(prev => [...prev, { sender: "bot", text: res.reply }]);
    } catch (err: any) {
      setChatLog(prev => [...prev, { sender: "bot", text: "Error: " + (err.message || "Failed to connect") }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl h-[calc(100vh-8rem)] flex flex-col space-y-4">
      <h2 className="text-3xl font-bold text-gray-900 flex-shrink-0">Mental Health Assistant</h2>
      <div className="flex-1 bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col border border-gray-100">
        <div className="flex-1 p-6 overflow-y-auto space-y-6 bg-[#f4f7fc]">
          {chatLog.length === 0 && (
            <div className="text-center text-gray-400 mt-20 fade-in">
              <svg className="mx-auto h-16 w-16 text-blue-200 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="mt-2 text-xl font-medium text-gray-500">How can I help you today?</p>
              <p className="text-sm mt-1 text-gray-400">Remember, I am an AI and cannot prescribe medication.</p>
            </div>
          )}
          {chatLog.map((log, idx) => (
            <div key={idx} className={`flex ${log.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              <div className={`max-w-[80%] p-4 text-base rounded-3xl shadow-sm ${log.sender === 'user' ? 'bg-blue-600 text-white rounded-br-sm' : 'bg-white text-gray-800 border border-gray-200 rounded-bl-sm shadow-md'}`}>
                {log.text}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex justify-start">
               <div className="bg-white border border-gray-200 text-gray-500 p-4 rounded-3xl rounded-bl-sm shadow-md flex space-x-2 items-center">
                 <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce"></div>
                 <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                 <div className="w-2.5 h-2.5 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
               </div>
             </div>
          )}
        </div>
        <div className="p-4 bg-white border-t border-gray-100 flex space-x-4 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
          <input 
            type="text" 
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Type your message..."
            className="flex-1 bg-gray-50 border border-gray-200 text-gray-900 rounded-full px-6 py-4 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-inner"
          />
          <button 
            onClick={handleSend}
            disabled={loading || !message.trim()}
            className="bg-blue-600 text-white px-8 rounded-full font-bold hover:bg-blue-700 disabled:opacity-50 transition-all shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
}
