import { useState } from 'react';
import { useRouter } from 'next/router';
import { post } from '@/lib/api';
import { UserPlus, Check, Smartphone } from 'lucide-react';

export default function AddRelative({ familyId }) {
    const [step, setStep] = useState(1);
    const [form, setForm] = useState({ name: '', phone: '', otp: '' });
    const [mockOtp, setMockOtp] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSendOtp = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Mock OTP generation
        const otp = Math.floor(1000 + Math.random() * 9000).toString();
        setMockOtp(otp);
        setStep(2);
        setLoading(false);
        // In real app, this would call an API to send SMS
        alert(`DEMO MODE: Your OTP is ${otp}`);
    };

    const handleVerify = async (e) => {
        e.preventDefault();
        if (form.otp !== mockOtp) {
            alert('Invalid OTP');
            return;
        }
        setLoading(true);
        try {
            await post(`/api/family/${familyId}/add-relative`, {
                name: form.name,
                phone: form.phone
            });
            router.push('/match/create');
        } catch (error) {
            alert('Error adding relative');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-6 p-6">
            {step === 1 ? (
                <form onSubmit={handleSendOtp} className="space-y-6">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Relative's Name</label>
                        <input
                            type="text"
                            value={form.name}
                            onChange={e => setForm({ ...form, name: e.target.value })}
                            className="w-full p-4 rounded-xl border bg-zinc-50 dark:bg-zinc-900"
                            required
                        />
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Phone Number</label>
                        <input
                            type="tel"
                            value={form.phone}
                            onChange={e => setForm({ ...form, phone: e.target.value })}
                            className="w-full p-4 rounded-xl border bg-zinc-50 dark:bg-zinc-900"
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-violet-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
                    >
                        {loading ? 'Sending...' : 'Send Invite'}
                        <Smartphone size={20} />
                    </button>
                </form>
            ) : (
                <form onSubmit={handleVerify} className="space-y-6 animate-in fade-in slide-in-from-right">
                    <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-xl text-green-800 dark:text-green-200 text-sm">
                        OTP sent to {form.phone}. (Demo: {mockOtp})
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Enter OTP</label>
                        <input
                            type="text"
                            value={form.otp}
                            onChange={e => setForm({ ...form, otp: e.target.value })}
                            className="w-full p-4 rounded-xl border bg-zinc-50 dark:bg-zinc-900 text-center text-2xl tracking-widest"
                            maxLength={4}
                            required
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
                    >
                        {loading ? 'Verifying...' : 'Verify & Add'}
                        <Check size={20} />
                    </button>
                </form>
            )}
        </div>
    );
}
