import React, { useState, useEffect, useRef } from 'react';
import { Send, MessageSquare, X } from 'lucide-react';
import { createChatSession } from '../services/gemini';
import { Chat, GenerateContentResponse } from "@google/genai";

const ChatInterface: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<{role: 'user'|'model', text: string}[]>([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const chatSessionRef = useRef<Chat | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Guidelines: Removed chatSession creation from useEffect to ensure instance creation only happens right before the API call.

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;
        
        // Guidelines: Create a new GoogleGenAI instance right before making an API call.
        // Lazy initialization ensures we don't create the instance during component render.
        if (!chatSessionRef.current) {
            chatSessionRef.current = createChatSession();
        }

        const userMsg = input;
        setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
        setInput('');
        setLoading(true);

        try {
            const result: GenerateContentResponse = await chatSessionRef.current.sendMessage({ message: userMsg });
            setMessages(prev => [...prev, { role: 'model', text: result.text || "Error." }]);
        } catch (e) {
            setMessages(prev => [...prev, { role: 'model', text: "Hubo un error en la conexión." }]);
        }
        setLoading(false);
    };

    return (
        <>
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="fixed bottom-32 right-4 z-40 bg-indigo-600 hover:bg-indigo-500 text-white p-3 md:p-4 rounded-full shadow-[0_0_20px_rgba(79,70,229,0.5)] transition-all hover:scale-110 active:scale-95"
            >
                {isOpen ? <X size={24} /> : <MessageSquare size={24} />}
            </button>

            {isOpen && (
                <div className="fixed bottom-32 right-4 w-[calc(100vw-2rem)] md:w-96 h-[50vh] md:h-[500px] bg-[#0f172a] border border-white/10 rounded-3xl shadow-2xl z-50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-10">
                    <div className="bg-slate-900/50 p-4 border-b border-white/5 flex justify-between items-center backdrop-blur-md">
                        <h3 className="font-bold text-white uppercase flex items-center text-xs tracking-wider"><MessageSquare size={14} className="mr-2 text-indigo-400"/> Asistente Fab Twelve</h3>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar bg-[#0f172a]">
                        {messages.length === 0 && (
                            <div className="text-center text-slate-600 text-xs mt-10 p-8">
                                <MessageSquare size={32} className="mx-auto mb-3 opacity-20"/>
                                <p>Pregúntame sobre estadísticas, reglas o consejos de fantasy.</p>
                            </div>
                        )}
                        {messages.map((m, i) => (
                            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-slate-800 text-slate-200 rounded-bl-none border border-white/5'}`}>
                                    {m.text}
                                </div>
                            </div>
                        ))}
                        {loading && (
                             <div className="flex justify-start">
                                <div className="bg-slate-800 p-3 rounded-2xl rounded-bl-none border border-white/5 flex space-x-1">
                                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce"></div>
                                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-75"></div>
                                    <div className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce delay-150"></div>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="p-3 bg-slate-900/50 border-t border-white/5 flex space-x-2 backdrop-blur-md">
                        <input 
                            type="text" 
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                            placeholder="Escribe tu mensaje..."
                            className="flex-1 bg-black/20 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 text-xs placeholder:text-slate-600"
                        />
                        <button 
                            onClick={handleSend}
                            disabled={loading || !input.trim()}
                            className="bg-indigo-600 hover:bg-indigo-500 text-white p-3 rounded-xl transition-colors disabled:opacity-50"
                        >
                            <Send size={16} />
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};

export default ChatInterface;