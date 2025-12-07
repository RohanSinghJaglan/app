import { getTrustLabel } from '@/lib/trustScore';

export default function TrustCard({ score, profile }) {
    const { label, color } = getTrustLabel(score);

    return (
        <div className="bg-white dark:bg-zinc-900 rounded-2xl p-6 shadow-lg border border-zinc-100 dark:border-zinc-800">
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-xl font-bold">{profile.name}</h2>
                    <p className={`text-sm font-medium ${color}`}>{label}</p>
                </div>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center ${score >= 80 ? 'bg-green-100 text-green-600' : score >= 50 ? 'bg-yellow-100 text-yellow-600' : 'bg-red-100 text-red-600'}`}>
                    <span className="font-bold">{score}</span>
                </div>
            </div>

            <div className="space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
                <div className="flex justify-between">
                    <span>ID Verified</span>
                    <span className={profile.verifiedID ? 'text-green-600' : 'text-zinc-400'}>{profile.verifiedID ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex justify-between">
                    <span>Mobile Verified</span>
                    <span className={profile.verifiedMobile ? 'text-green-600' : 'text-zinc-400'}>{profile.verifiedMobile ? 'Yes' : 'No'}</span>
                </div>
            </div>
        </div>
    );
}
