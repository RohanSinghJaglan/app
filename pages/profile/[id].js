import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import { Shield, MapPin, Briefcase, GraduationCap, Heart, Share2, ChevronLeft, CheckCircle } from 'lucide-react';
import users from '@/data/mock/users.json';

export default function Profile() {
    const router = useRouter();
    const { id } = router.query;
    const profile = users.find(u => u.id === id) || users[0]; // Fallback to first

    if (!profile) return null;

    return (
        <Layout title={`${profile.name} | SoulSync`}>
            <div className="pb-24 bg-white min-h-screen">
                {/* Hero Image */}
                <div className="relative h-[50vh]">
                    <img src={profile.photos[0]} alt={profile.name} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                    <button
                        onClick={() => router.back()}
                        className="absolute top-6 left-6 w-10 h-10 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-white border border-white/20"
                    >
                        <ChevronLeft size={24} />
                    </button>

                    <div className="absolute bottom-0 left-0 right-0 p-6 space-y-2">
                        <div className="flex items-end justify-between">
                            <div>
                                <h1 className="text-3xl font-bold text-white">{profile.name}, {profile.age}</h1>
                                <p className="text-white/90">{profile.profession}</p>
                            </div>
                            <div className="flex flex-col items-center">
                                <div className="w-14 h-14 rounded-full border-4 border-secondary bg-white flex items-center justify-center text-xl font-bold text-secondary shadow-lg">
                                    {profile.trustScore}
                                </div>
                                <span className="text-[10px] uppercase font-bold text-white mt-1 bg-secondary px-2 py-0.5 rounded-full">Trust</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <div className="px-6 py-6 space-y-8 rounded-t-[40px] -mt-6 bg-white relative z-10">

                    {/* Stats Grid */}
                    <div className="grid grid-cols-3 gap-3">
                        <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                            <p className="text-xs text-gray-400 uppercase">Height</p>
                            <p className="font-bold text-gray-900">{profile.height}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                            <p className="text-xs text-gray-400 uppercase">Religion</p>
                            <p className="font-bold text-gray-900">{profile.religion}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-2xl border border-gray-100 text-center">
                            <p className="text-xs text-gray-400 uppercase">Salary</p>
                            <p className="font-bold text-gray-900 text-xs mt-1">{profile.salary}</p>
                        </div>
                    </div>

                    {/* Trust Badges */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-400 uppercase mb-3">Verification</h3>
                        <div className="flex flex-wrap gap-2">
                            {profile.badges.map(badge => (
                                <div key={badge} className="bg-secondary/10 border border-secondary/20 px-3 py-1.5 rounded-full flex items-center gap-2">
                                    <CheckCircle size={14} className="text-secondary" />
                                    <span className="text-xs font-bold text-secondary">{badge}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Bio */}
                    <div>
                        <h3 className="text-sm font-bold text-gray-400 uppercase mb-2">About</h3>
                        <p className="text-gray-600 leading-relaxed text-sm">
                            {profile.bio}
                        </p>
                    </div>

                    {/* Details */}
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 text-sm">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                                <Briefcase size={18} />
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase">Work</p>
                                <p className="text-gray-900">{profile.profession} at {profile.company}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
                                <GraduationCap size={18} />
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase">Education</p>
                                <p className="text-gray-900">{profile.education}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 text-sm">
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500">
                                <MapPin size={18} />
                            </div>
                            <div>
                                <p className="text-gray-400 text-xs uppercase">Location</p>
                                <p className="text-gray-900">{profile.location}</p>
                            </div>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-4">
                        <button className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-900 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                            <Share2 size={20} />
                            Share
                        </button>
                        <button className="flex-[2] bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-primary/30 transition-opacity">
                            <Heart size={20} fill="currentColor" />
                            Send Interest
                        </button>
                    </div>

                    <button className="w-full border border-secondary/30 text-secondary py-4 rounded-xl font-bold text-sm hover:bg-secondary/5 transition-colors">
                        Request Family Verification
                    </button>

                </div>
            </div>
        </Layout>
    );
}
