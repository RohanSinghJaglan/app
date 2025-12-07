import Link from 'next/link';
import Layout from '@/components/Layout';
import { motion } from 'framer-motion';
import { Shield, Users, Zap, ChevronRight, Eye, Heart, Sparkles, Lock, MapPin } from 'lucide-react';

const MatchCard = ({ match }) => (
    <div className="min-w-[260px] h-[340px] bg-white rounded-3xl overflow-hidden relative border border-gray-100 shadow-lg shadow-gray-200/50 snap-center group">
        <img src={match.photos[0]} alt={match.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent z-10" />

        {/* Trust Badge */}
        <div className="absolute top-3 right-3 z-20 bg-white/90 backdrop-blur px-3 py-1 rounded-full shadow-sm flex items-center gap-1">
            <Shield size={12} className="text-secondary" fill="currentColor" />
            <span className="text-xs font-bold text-secondary">{match.trustScore}% Trust</span>
        </div>

        {/* Content */}
        <div className="absolute bottom-0 left-0 right-0 p-5 z-20 text-white">
            <div className="flex justify-between items-end mb-1">
                <h3 className="text-2xl font-bold">{match.name}, {match.age}</h3>
                <div className="bg-primary/20 backdrop-blur-md p-2 rounded-full mb-1">
                    <Heart size={16} className="text-white" fill="currentColor" />
                </div>
            </div>
            <p className="text-sm opacity-90 font-medium">{match.profession}</p>
            <div className="flex items-center gap-1 mt-2 text-xs opacity-80">
                <MapPin size={12} /> {match.location || 'Mumbai'}
            </div>
        </div>
    </div>
);

export default function Dashboard() {
    // Mock Data
    const matches = [
        { id: 1, name: 'Aarav', age: 29, profession: 'Product Designer', trustScore: 92, location: 'Mumbai', photos: ['https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400'] },
        { id: 2, name: 'Priya', age: 27, profession: 'Dermatologist', trustScore: 88, location: 'Bangalore', photos: ['https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400'] },
        { id: 3, name: 'Rohan', age: 30, profession: 'Founder', trustScore: 95, location: 'Delhi', photos: ['https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400'] },
    ];

    return (
        <Layout title="Home | SoulSync">
            <div className="pb-32 bg-white min-h-screen font-sans">

                {/* 1. Hero Section */}
                <div className="relative bg-gradient-to-br from-primary to-secondary pt-12 pb-16 px-6 rounded-b-[50px] shadow-xl shadow-primary/20 overflow-hidden">
                    {/* Abstract Shapes */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16" />
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/10 rounded-full blur-2xl -ml-10 -mb-10" />

                    <div className="relative z-10 text-center text-white space-y-4">
                        <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold tracking-wide uppercase mb-2 border border-white/20">
                            <Shield size={12} fill="currentColor" /> Family Verified
                        </div>
                        <h1 className="text-4xl font-bold leading-tight">
                            Find Your Perfect Match With Trust.
                        </h1>
                        <p className="text-white/90 text-sm max-w-xs mx-auto leading-relaxed">
                            Because love deserves safety, clarity, and real connections verified by families.
                        </p>

                        <div className="pt-6 flex flex-col gap-3">
                            <Link href="/explore" className="w-full bg-white text-primary font-bold py-4 rounded-2xl shadow-lg shadow-black/10 hover:shadow-xl hover:scale-[1.02] transition-all flex items-center justify-center gap-2">
                                Explore Matches <ChevronRight size={18} />
                            </Link>
                            <button className="text-xs font-medium text-white/80 hover:text-white transition-colors">
                                Try Demo Mode
                            </button>
                        </div>
                    </div>
                </div>

                <div className="px-6 -mt-8 relative z-20 space-y-8">

                    {/* 2. How SoulSync Works */}
                    <div className="bg-white rounded-3xl p-6 shadow-xl shadow-gray-200/50 border border-gray-100">
                        <h2 className="text-lg font-bold text-gray-900 mb-6 text-center">How SoulSync Works</h2>
                        <div className="space-y-6">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 text-primary relative">
                                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-secondary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">1</span>
                                    <Users size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm">Create Family Network</h3>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Invite trusted relatives to vouch for you and verify your profile.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0 text-secondary relative">
                                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-primary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">2</span>
                                    <Shield size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm">Get Verified Matches</h3>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Connect with profiles that have high trust scores and family backing.</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 rounded-2xl bg-green-50 flex items-center justify-center shrink-0 text-green-600 relative">
                                    <span className="absolute -top-2 -right-2 w-5 h-5 bg-secondary text-white text-[10px] font-bold flex items-center justify-center rounded-full border-2 border-white">3</span>
                                    <Heart size={20} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-sm">Find True Love</h3>
                                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Start meaningful conversations with confidence and safety.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 4. Trust Score Summary */}
                    <div className="bg-gradient-to-r from-secondary/10 to-primary/5 rounded-3xl p-6 border border-secondary/20 flex items-center justify-between">
                        <div>
                            <p className="text-xs font-bold text-secondary uppercase tracking-wider mb-1">Trust Network</p>
                            <h3 className="text-xl font-bold text-gray-900">82% Strong</h3>
                            <p className="text-xs text-gray-500 mt-1">You are highly trusted.</p>
                        </div>
                        <div className="w-16 h-16 relative">
                            <svg viewBox="0 0 36 36" className="w-full h-full transform -rotate-90">
                                <path className="text-gray-200" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" />
                                <path className="text-secondary" strokeDasharray="82, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-xs font-bold text-secondary">
                                82%
                            </div>
                        </div>
                    </div>

                    {/* 3. Daily Recommendations */}
                    <div className="space-y-4">
                        <div className="flex justify-between items-end px-1">
                            <h2 className="text-xl font-bold text-gray-900">People You May Like</h2>
                            <Link href="/explore" className="text-xs text-primary font-bold hover:underline">See All</Link>
                        </div>
                        <div className="flex gap-4 overflow-x-auto pb-6 -mx-6 px-6 snap-x hide-scrollbar">
                            {matches.map(m => <MatchCard key={m.id} match={m} />)}
                        </div>
                    </div>

                    {/* 5. AI Teaser */}
                    <div className="bg-gray-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-xl">
                        <div className="absolute top-0 right-0 w-40 h-40 bg-primary/30 rounded-full blur-3xl -mr-10 -mt-10" />
                        <div className="relative z-10">
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles className="text-yellow-400" size={20} />
                                <span className="text-sm font-bold text-gray-300 uppercase tracking-wide">New Feature</span>
                            </div>
                            <h3 className="text-2xl font-bold mb-2">SoulSync AI Companion</h3>
                            <p className="text-gray-400 text-sm mb-6">Ask for date ideas, places to visit, or find matches based on your vibe.</p>
                            <button className="w-full bg-white/10 backdrop-blur border border-white/20 text-white py-3 rounded-xl font-bold hover:bg-white/20 transition-colors flex items-center justify-center gap-2">
                                Open AI Chat <ChevronRight size={16} />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </Layout>
    );
}
