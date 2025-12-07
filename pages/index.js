import Link from 'next/link';
import Layout from '@/components/Layout';
import { Shield, Users, Heart, CheckCircle, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <Layout>
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-b from-violet-50 via-white to-white dark:from-violet-950/20 dark:via-black dark:to-black pt-12 pb-20 px-6 text-center">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-violet-200/30 dark:bg-violet-900/20 rounded-full blur-3xl -z-10" />

        <div className="inline-flex items-center gap-2 bg-white dark:bg-zinc-900 border border-violet-100 dark:border-violet-900 rounded-full px-4 py-1.5 shadow-sm mb-8 animate-in fade-in slide-in-from-bottom-4">
          <Shield size={14} className="text-violet-600" fill="currentColor" />
          <span className="text-xs font-medium text-zinc-600 dark:text-zinc-300">#1 Trusted Matrimonial Network</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-zinc-900 dark:text-white mb-6 leading-tight">
          Find Verified Matches with <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-pink-500">Family Trust</span>
        </h1>

        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xs mx-auto mb-10 leading-relaxed">
          No fake profiles. No privacy breaches. Only matches verified by your trusted family network.
        </p>

        <div className="space-y-3 max-w-xs mx-auto">
          <Link
            href="/explore"
            className="w-full flex items-center justify-center gap-2 bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-xl font-semibold shadow-lg shadow-violet-500/20 transition-all active:scale-95"
          >
            Explore Matches
            <ArrowRight size={20} />
          </Link>
          <Link
            href="/demo-seed"
            className="w-full flex items-center justify-center gap-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white py-4 rounded-xl font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-all active:scale-95"
          >
            Try Demo Mode
          </Link>
        </div>
      </div>

      {/* How it Works */}
      <div className="px-6 py-12 bg-zinc-50 dark:bg-zinc-900/50">
        <h2 className="text-2xl font-bold text-center mb-10">How SecretEye Works</h2>
        <div className="space-y-12 max-w-sm mx-auto">
          <div className="flex gap-4">
            <div className="w-12 h-12 shrink-0 bg-violet-100 dark:bg-violet-900/30 rounded-2xl flex items-center justify-center text-violet-600 font-bold text-xl">1</div>
            <div>
              <h3 className="font-bold text-lg mb-2">Create Family Network</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Add trusted relatives (Uncles, Aunts) who can vouch for you and verify others.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 shrink-0 bg-pink-100 dark:bg-pink-900/30 rounded-2xl flex items-center justify-center text-pink-600 font-bold text-xl">2</div>
            <div>
              <h3 className="font-bold text-lg mb-2">Request Verification</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">Found a match? Ask your network if they know the family. Get private feedback.</p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-12 shrink-0 bg-green-100 dark:bg-green-900/30 rounded-2xl flex items-center justify-center text-green-600 font-bold text-xl">3</div>
            <div>
              <h3 className="font-bold text-lg mb-2">See Trust Score</h3>
              <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed">View the "Trust Chain" — exactly how you are connected to the match.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Signals */}
      <div className="px-6 py-12 text-center space-y-8">
        <h2 className="text-2xl font-bold">Why Families Trust Us</h2>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <Shield className="w-8 h-8 text-violet-600 mx-auto mb-3" />
            <h3 className="font-semibold text-sm">Privacy First</h3>
          </div>
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <Users className="w-8 h-8 text-pink-600 mx-auto mb-3" />
            <h3 className="font-semibold text-sm">Real Humans</h3>
          </div>
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <CheckCircle className="w-8 h-8 text-green-600 mx-auto mb-3" />
            <h3 className="font-semibold text-sm">Verified IDs</h3>
          </div>
          <div className="p-4 bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-100 dark:border-zinc-800 shadow-sm">
            <Heart className="w-8 h-8 text-red-500 mx-auto mb-3" />
            <h3 className="font-semibold text-sm">Serious Matches</h3>
          </div>
        </div>
      </div>
    </Layout>
  );
}
