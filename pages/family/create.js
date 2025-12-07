import Layout from '@/components/Layout';
import FamilyForm from '@/components/FamilyForm';

export default function CreateFamily() {
    return (
        <Layout title="Create Family | SecretEye">
            <div className="p-6">
                <h1 className="text-2xl font-bold mb-2">Start your Network</h1>
                <p className="text-zinc-500 mb-8">Create a secure space for your family.</p>
                <FamilyForm />
            </div>
        </Layout>
    );
}
