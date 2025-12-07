import Link from 'next/link';
import { Shield, Users, ArrowRight } from 'lucide-react';

export default function Hero() {
    return (
        <div className="flex-1 flex flex-col items-center justify-center p-6 text-center space-y-8 bg-gradient-to-b from-violet-50 to-white dark:from-violet-950/20 dark:to-black">
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <div className="mx-auto w-20 h-20 bg-violet-600 rounded-2xl flex items-center justify-center shadow-lg shadow-violet-500/30">
                    <Shield className="w-10 h-10 text-white" />
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
                    Secret<span className="text-violet-600">Eye</span>
                </h1>
                <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xs mx-auto">
                    Secure your family's trust network. Verify relatives and prevent fraud.
                </p>
            </div>

            <div className="w-full space-y-3 max-w-xs animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
                <Link
                    href="/family/create"
                    className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-xl font-semibold shadow-lg shadow-violet-500/20 transition-all active:scale-95"
                >
                    <Users size={20} />
                    Create Family Network
                </Link>

                <Link
                    href="/demo-seed"
                    className="w-full flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white py-4 rounded-xl font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all active:scale-95"
                >
                    Try Demo Mode
                    <ArrowRight size={18} />
                </Link>
            </div>

            <div className="pt-8 text-xs text-zinc-400 dark:text-zinc-600">
                <p>Offline-first • Privacy-focused • Secure</p>
            </div>
        </div>
    );
}
