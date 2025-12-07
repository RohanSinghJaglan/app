import { useRouter } from 'next/router';
import Layout from '@/components/Layout';
import AddRelative from '@/components/AddRelative';

export default function AddRelativePage() {
    const router = useRouter();
    const { id } = router.query;

    if (!id) return null;

    return (
        <Layout title="Add Relative | SecretEye">
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-2">Add Relative</h1>
                <p className="text-zinc-500 mb-8">Verify and add a trusted family member.</p>
                <AddRelative familyId={id} />
            </div>
        </Layout>
    );
}
