import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, Send, X, MessageSquare, MapPin, Heart } from 'lucide-react';
import { askGemini } from '@/lib/gemini';
import venues from '@/data/mock/venues.json';
import profiles from '@/data/mock/users.json';

export default function AiCompanion() {
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, role: 'ai', text: "Hi! I'm your SoulSync Date Companion. ✨ Ask me for date ideas or help finding your perfect match!" }
    ]);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), role: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsLoading(true);

        // Simple RAG Context Building
        const lowerInput = input.toLowerCase();
        const context = {
            userCity: 'Mumbai', // Default for demo
            venues: lowerInput.match(/date|place|cafe|restaurant|meet|go/) ? venues : [],
            profiles: lowerInput.match(/match|who|person|profile|partner/) ? profiles : []
        };

        // If no specific keywords, pass a mix
        if (context.venues.length === 0 && context.profiles.length === 0) {
            context.venues = venues.slice(0, 3);
            context.profiles = profiles.slice(0, 2);
        }

        const aiResponseText = await askGemini(userMsg.text, context);

        setMessages(prev => [...prev, { id: Date.now() + 1, role: 'ai', text: aiResponseText }]);
        setIsLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter') handleSend();
    };

    return (
        <>
            {/* Floating Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-24 right-6 w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full shadow-lg shadow-primary/30 flex items-center justify-center z-40 text-white"
                    >
                        <Sparkles size={24} fill="currentColor" />
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Chat Interface */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed inset-0 z-50 flex flex-col bg-white sm:max-w-md sm:mx-auto sm:right-0 sm:left-0 sm:bottom-0 sm:h-[90vh] sm:rounded-t-3xl shadow-2xl"
                    >
                        {/* Header */}
                        <div className="p-4 bg-gradient-to-r from-primary to-secondary text-white flex justify-between items-center rounded-b-2xl sm:rounded-t-3xl shadow-md shrink-0">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                                    <Sparkles size={20} fill="currentColor" />
                                </div>
                                <div>
                                    <h2 className="font-bold text-lg">SoulSync AI</h2>
                                    <p className="text-xs text-white/80">Your Date Companion</p>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        {/* Messages */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
                            {messages.map((msg) => (
                                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                    <div
                                        className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-sm ${msg.role === 'user'
                                                ? 'bg-primary text-white rounded-tr-none'
                                                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                                            }`}
                                    >
                                        {msg.text}
                                    </div>
                                </div>
                            ))}
                            {isLoading && (
                                <div className="flex justify-start">
                                    <div className="bg-white p-3 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm flex gap-1">
                                        <span className="w-2 h-2 bg-secondary rounded-full animate-bounce" />
                                        <span className="w-2 h-2 bg-secondary rounded-full animate-bounce delay-75" />
                                        <span className="w-2 h-2 bg-secondary rounded-full animate-bounce delay-150" />
                                    </div>
                                </div>
                            )}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Quick Chips (Optional) */}
                        {messages.length === 1 && (
                            <div className="px-4 pb-2 flex gap-2 overflow-x-auto hide-scrollbar shrink-0">
                                <button onClick={() => setInput("Best cafes near me?")} className="whitespace-nowrap px-3 py-1.5 bg-white border border-secondary/20 rounded-full text-xs text-secondary font-medium hover:bg-secondary/5">
                                    ☕ Best cafes?
                                </button>
                                <button onClick={() => setInput("Plan a date under ₹1000")} className="whitespace-nowrap px-3 py-1.5 bg-white border border-secondary/20 rounded-full text-xs text-secondary font-medium hover:bg-secondary/5">
                                    💸 Budget Date
                                </button>
                                <button onClick={() => setInput("Find a match who loves travel")} className="whitespace-nowrap px-3 py-1.5 bg-white border border-secondary/20 rounded-full text-xs text-secondary font-medium hover:bg-secondary/5">
                                    ✈️ Travel Match
                                </button>
                            </div>
                        )}

                        {/* Input */}
                        <div className="p-4 bg-white border-t border-gray-100 shrink-0 pb-8 sm:pb-4">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={handleKeyPress}
                                    placeholder="Ask for advice..."
                                    className="flex-1 bg-gray-100 border-transparent focus:bg-white focus:border-primary border rounded-xl px-4 py-3 text-sm outline-none transition-all"
                                />
                                <button
                                    onClick={handleSend}
                                    disabled={!input.trim() || isLoading}
                                    className="bg-primary hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed text-white p-3 rounded-xl transition-colors shadow-lg shadow-primary/20"
                                >
                                    <Send size={20} />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
