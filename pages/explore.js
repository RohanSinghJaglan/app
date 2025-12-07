import { useState } from 'react';
import Layout from '@/components/Layout';
import { Filter, Grid, Layers, MapPin, Briefcase, Shield } from 'lucide-react';
import Link from 'next/link';

// Mock Data Import (In real app, fetch from API)
import users from '@/data/mock/users.json';

const ExploreCard = ({ user }) => (
    <Link href={`/profile/${user.id}`} className="block group">
        <div className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm relative aspect-[3/4]">
            <img src={user.photos[0]} alt={user.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80" />

            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-full shadow-sm flex items-center gap-1">
                <Shield size={12} className="text-secondary" fill="currentColor" />
                <span className="text-xs font-bold text-secondary">{user.trustScore}</span>
            </div>

            <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1 text-white">
                <h3 className="text-xl font-bold">{user.name}, {user.age}</h3>
                <div className="flex items-center gap-2 text-xs opacity-90">
                    <Briefcase size={12} /> {user.profession}
                </div>
                <div className="flex items-center gap-2 text-xs opacity-90">
                    <MapPin size={12} /> {user.location}
                </div>
            </div>
        </div>
    </Link>
);

export default function Explore() {
    const [view, setView] = useState('grid');

    return (
        <Layout title="Explore | SoulSync">
            <div className="pb-24 bg-gray-50 min-h-screen">
                {/* Header */}
                <div className="sticky top-0 z-30 bg-white/80 backdrop-blur-xl px-6 py-4 flex items-center justify-between border-b border-gray-100">
                    <h1 className="text-xl font-bold text-gray-900">Discover</h1>
                    <div className="flex gap-3">
                        <button className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 shadow-sm">
                            <Filter size={18} />
                        </button>
                        <div className="bg-white border border-gray-200 rounded-full p-1 flex shadow-sm">
                            <button
                                onClick={() => setView('grid')}
                                className={`p-2 rounded-full transition-colors ${view === 'grid' ? 'bg-gray-100 text-primary' : 'text-gray-400'}`}
                            >
                                <Grid size={16} />
                            </button>
                            <button
                                onClick={() => setView('swipe')}
                                className={`p-2 rounded-full transition-colors ${view === 'swipe' ? 'bg-gray-100 text-primary' : 'text-gray-400'}`}
                            >
                                <Layers size={16} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="p-4 grid grid-cols-2 gap-3">
                    {users.map(u => <ExploreCard key={u.id} user={u} />)}
                    {users.map(u => <ExploreCard key={`${u.id}-copy`} user={u} />)}
                </div>
            </div>
        </Layout>
    );
}
