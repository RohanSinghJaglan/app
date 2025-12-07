import { useState } from 'react';
import { useRouter } from 'next/router';
import { post } from '@/lib/api';
import { Users, ArrowRight } from 'lucide-react';

export default function FamilyForm() {
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const { id } = await post('/api/family/create', { name });
            router.push(`/family/${id}/add-relative`);
        } catch (error) {
            alert('Error creating family');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6 p-6">
            <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Family Name</label>
                <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. The Smiths"
                    className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 focus:ring-2 focus:ring-violet-500 outline-none transition-all"
                    required
                />
            </div>
            <button
                type="submit"
                disabled={loading}
                className="w-full bg-violet-600 hover:bg-violet-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all disabled:opacity-50"
            >
                {loading ? 'Creating...' : 'Create Family'}
                <ArrowRight size={20} />
            </button>
        </form>
    );
}
