import Layout from '@/components/Layout';
import { Search } from 'lucide-react';

const chats = [
    { id: 1, name: 'Priya Patel', message: 'That sounds great! Let me ask my...', time: '2m ago', unread: 2, photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100' },
    { id: 2, name: 'Uncle Rajesh', message: 'I verified the Sharma family. They...', time: '1h ago', unread: 0, photo: null },
    { id: 3, name: 'Support Team', message: 'Welcome to SoulSync Premium!', time: '1d ago', unread: 0, photo: null },
];

export default function Chat() {
    return (
        <Layout title="Messages | SoulSync">
            <div className="pb-24 bg-gray-50 min-h-screen">
                <div className="p-6 sticky top-0 bg-white/80 backdrop-blur-xl z-10 border-b border-gray-100">
                    <h1 className="text-2xl font-bold text-gray-900 mb-4">Messages</h1>
                    <div className="relative">
                        <Search className="absolute left-3 top-3 text-gray-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search conversations"
                            className="w-full bg-gray-100 border border-gray-200 rounded-xl py-2.5 pl-10 text-gray-900 placeholder:text-gray-500 outline-none focus:border-primary transition-colors"
                        />
                    </div>
                </div>

                <div className="divide-y divide-gray-100 bg-white">
                    {chats.map(chat => (
                        <div key={chat.id} className="p-4 flex items-center gap-4 hover:bg-gray-50 transition-colors cursor-pointer">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden border border-gray-100">
                                    {chat.photo ? (
                                        <img src={chat.photo} alt={chat.name} className="w-full h-full object-cover" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center text-gray-400 font-bold bg-gray-200">
                                            {chat.name[0]}
                                        </div>
                                    )}
                                </div>
                                {chat.unread > 0 && (
                                    <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary rounded-full flex items-center justify-center text-[10px] font-bold text-white border-2 border-white shadow-sm">
                                        {chat.unread}
                                    </div>
                                )}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-baseline mb-1">
                                    <h3 className="font-bold text-gray-900 truncate">{chat.name}</h3>
                                    <span className="text-xs text-gray-400">{chat.time}</span>
                                </div>
                                <p className={`text-sm truncate ${chat.unread > 0 ? 'text-gray-900 font-medium' : 'text-gray-500'}`}>
                                    {chat.message}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
