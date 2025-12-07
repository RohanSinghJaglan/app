import { useState } from 'react';
import { useRouter } from 'next/router';
import { motion } from 'framer-motion';
import { ArrowRight, Smartphone } from 'lucide-react';

export default function Login() {
    const [phone, setPhone] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState(1);
    const router = useRouter();

    const handleSendOtp = (e) => {
        e.preventDefault();
        if (phone.length < 10) return;
        setStep(2);
        // Mock OTP
        setTimeout(() => alert('Your OTP is 1234'), 1000);
    };

    const handleVerify = (e) => {
        e.preventDefault();
        if (otp === '1234') {
            router.push('/dashboard');
        } else {
            alert('Invalid OTP');
        }
    };

    return (
        <div className="min-h-screen bg-black text-white p-6 flex flex-col">
            <div className="flex-1 flex flex-col justify-center max-w-sm mx-auto w-full space-y-8">
                <div>
                    <h1 className="text-3xl font-bold mb-2">
                        {step === 1 ? 'What\'s your number?' : 'Enter the code'}
                    </h1>
                    <p className="text-zinc-400">
                        {step === 1 ? 'We need it to verify your account.' : `Sent to +91 ${phone}`}
                    </p>
                </div>

                {step === 1 ? (
                    <form onSubmit={handleSendOtp} className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-xs font-medium text-zinc-500 uppercase">Mobile Number</label>
                            <div className="flex gap-3">
                                <div className="bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-zinc-400 font-mono">
                                    +91
                                </div>
                                <input
                                    type="tel"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    className="flex-1 bg-zinc-900 border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-violet-500 transition-colors font-mono text-lg"
                                    placeholder="98765 43210"
                                    autoFocus
                                />
                            </div>
                        </div>
                        <button
                            type="submit"
                            disabled={phone.length < 10}
                            className="w-full bg-violet-600 disabled:opacity-50 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-violet-700 transition-all"
                        >
                            Send OTP <ArrowRight size={20} />
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleVerify} className="space-y-6">
                        <div className="flex gap-2 justify-center">
                            {[0, 1, 2, 3].map((i) => (
                                <input
                                    key={i}
                                    type="text"
                                    maxLength={1}
                                    className="w-14 h-16 bg-zinc-900 border border-zinc-800 rounded-xl text-center text-2xl font-bold outline-none focus:border-pink-500 transition-colors"
                                    value={otp[i] || ''}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        if (val) {
                                            const newOtp = otp.split('');
                                            newOtp[i] = val;
                                            setOtp(newOtp.join(''));
                                            // Auto focus next logic omitted for brevity
                                        }
                                    }}
                                />
                            ))}
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-pink-600 text-white py-4 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-pink-700 transition-all"
                        >
                            Verify & Login <ArrowRight size={20} />
                        </button>
                        <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="w-full text-zinc-500 text-sm hover:text-white"
                        >
                            Change Number
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
}
