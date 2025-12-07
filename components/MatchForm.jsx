import { useState } from 'react';
import { useRouter } from 'next/router';
import { post } from '@/lib/api';
import { Search, ArrowRight } from 'lucide-react';

export default function MatchForm() {
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { id } = await post('/api/match/create', { targetName: name });
            router.push(`/match/${id}/result`);
        } catch (error) {
            alert('Error creating match check');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div className="space-y-2">
                <label className="text-sm font-medium">Who are you checking?</label>
                <div className="relative">
                    <Search className="absolute left-4 top-4 text-zinc-400" size={20} />
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name or ID"
                        className="w-full p-4 pl-12 rounded-xl border bg-zinc-50 dark:bg-zinc-900 outline-none focus:ring-2 focus:ring-violet-500"
                        required
                    />
                </div>
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all"
            >
                {loading ? 'Searching...' : 'Check Trust Score'}
                <ArrowRight size={20} />
            </button>
        </form>
    );
}
