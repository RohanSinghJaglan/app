import Link from 'next/link';
import { Shield, MapPin, Briefcase } from 'lucide-react';

export default function ProfileCard({ profile }) {
    return (
        <Link href={`/profile/${profile.id}`} className="block">
            <div className="bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-sm border border-zinc-100 dark:border-zinc-800 hover:shadow-md transition-shadow">
                <div className="h-48 bg-zinc-200 dark:bg-zinc-800 relative">
                    {/* Placeholder for Image */}
                    <div className="absolute inset-0 flex items-center justify-center text-zinc-400">
                        <span className="text-4xl">📷</span>
                    </div>
                    {profile.verified && (
                        <div className="absolute top-3 right-3 bg-white/90 dark:bg-black/80 backdrop-blur px-2 py-1 rounded-full flex items-center gap-1 text-xs font-medium text-violet-600 shadow-sm">
                            <Shield size={12} fill="currentColor" />
                            Verified
                        </div>
                    )}
                </div>
                <div className="p-4 space-y-2">
                    <div className="flex justify-between items-start">
                        <h3 className="font-bold text-lg">{profile.name}, {profile.age}</h3>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                        <MapPin size={14} />
                        {profile.location}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400">
                        <Briefcase size={14} />
                        {profile.profession}
                    </div>
                </div>
            </div>
        </Link>
    );
}
