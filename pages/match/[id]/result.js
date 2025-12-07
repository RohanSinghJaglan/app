import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import dynamic from 'next/dynamic';
import Layout from '@/components/Layout';
import TrustCard from '@/components/TrustCard';
import { get } from '@/lib/api';
import { Download } from 'lucide-react';

const GraphViz = dynamic(() => import('@/components/GraphViz'), { ssr: false });

export default function MatchResult() {
    const router = useRouter();
    const { id } = router.query;
    const [data, setData] = useState(null);

    useEffect(() => {
        if (id) {
            get(`/api/match/${id}`).then(setData).catch(console.error);
        }
    }, [id]);

    const handleExport = async () => {
        const html2pdf = (await import('html2pdf.js')).default;
        const element = document.getElementById('report-content');
        const opt = {
            margin: 0.5,
            filename: `trust-report-${id}.pdf`,
            image: { type: 'jpeg', quality: 0.98 },
            html2canvas: { scale: 2, useCORS: true },
            jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
        };
        html2pdf().set(opt).from(element).save();
    };

    if (!data) return <Layout><div className="p-6 flex justify-center pt-20">Loading...</div></Layout>;

    return (
        <Layout title="Trust Report | SecretEye">
            <div className="p-6 space-y-6" id="report-content">
                <div className="flex items-center justify-between no-print">
                    <h1 className="text-2xl font-bold">Trust Report</h1>
                    <button
                        onClick={handleExport}
                        className="text-violet-600 hover:bg-violet-50 p-2 rounded-lg transition-colors"
                        aria-label="Export PDF"
                    >
                        <Download size={24} />
                    </button>
                </div>

                <TrustCard score={data.score} profile={data.targetUser} />

                <div className="space-y-2">
                    <h3 className="font-semibold text-zinc-700 dark:text-zinc-300">Network Graph</h3>
                    <div className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden">
                        <GraphViz nodes={data.graph.nodes} edges={data.graph.edges} />
                    </div>
                </div>

                <div className="bg-zinc-50 dark:bg-zinc-900 p-4 rounded-xl text-xs text-zinc-500">
                    <p>Report generated on {new Date().toLocaleDateString()}</p>
                    <p>ID: {id}</p>
                    <p className="mt-2 text-[10px] uppercase tracking-wider">Confidential - Do Not Distribute</p>
                </div>
            </div>
        </Layout>
    );
}
