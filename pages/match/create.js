import Layout from '@/components/Layout';
import MatchForm from '@/components/MatchForm';

export default function CreateMatch() {
    return (
        <Layout title="New Check | SecretEye">
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-2">Trust Check</h1>
                <p className="text-zinc-500 mb-8">See if anyone in your network knows this person.</p>
                <MatchForm />
            </div>
        </Layout>
    );
}
