import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Home, Search, Users, MessageCircle, User } from 'lucide-react';
import InstallBanner from './InstallBanner';
import AiCompanion from './AiCompanion';

export default function Layout({ children, title = 'SoulSync' }) {
    const router = useRouter();
    const isActive = (path) => router.pathname === path ? 'text-primary' : 'text-secondary/60 hover:text-secondary';

    return (
        <div className="min-h-screen bg-gray-50 text-foreground font-sans flex justify-center">
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0" />
                <meta name="theme-color" content="#ff4d8d" />
                <link rel="manifest" href="/manifest.json" />
            </Head>
            <main className="w-full max-w-md bg-white min-h-screen relative flex flex-col shadow-2xl">
                <div className="flex-1 overflow-y-auto hide-scrollbar">
                    {children}
                </div>

                <InstallBanner />
                <AiCompanion />

                {/* SoulSync Premium Nav */}
                <nav className="fixed bottom-0 w-full max-w-md bg-white/90 backdrop-blur-xl border-t border-gray-100 flex justify-around py-4 z-50 pb-6 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
                    <Link href="/dashboard" className={`flex flex-col items-center gap-1 ${isActive('/dashboard')}`}>
                        <Home size={24} strokeWidth={isActive('/dashboard') ? 2.5 : 2} />
                    </Link>
                    <Link href="/explore" className={`flex flex-col items-center gap-1 ${isActive('/explore')}`}>
                        <Search size={24} strokeWidth={isActive('/explore') ? 2.5 : 2} />
                    </Link>
                    <div className="w-14 h-14 bg-gradient-to-br from-primary to-secondary rounded-full -mt-10 border-4 border-white flex items-center justify-center shadow-lg shadow-primary/30">
                        <Users size={26} className="text-white" />
                    </div>
                    <Link href="/chat" className={`flex flex-col items-center gap-1 ${isActive('/chat')}`}>
                        <MessageCircle size={24} strokeWidth={isActive('/chat') ? 2.5 : 2} />
                    </Link>
                    <Link href="/profile" className={`flex flex-col items-center gap-1 ${isActive('/profile')}`}>
                        <User size={24} strokeWidth={isActive('/profile') ? 2.5 : 2} />
                    </Link>
                </nav>
            </main>
        </div>
    );
}
