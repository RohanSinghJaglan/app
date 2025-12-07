import Layout from '@/components/Layout';
import { Check, Star, Shield, Zap } from 'lucide-react';

export default function Premium() {
    return (
        <Layout title="Premium | SoulSync">
            <div className="pb-24 bg-gray-50 min-h-screen p-6">
                <div className="text-center space-y-4 mb-10 mt-4">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-full mx-auto flex items-center justify-center shadow-xl shadow-primary/20">
                        <Star size={40} className="text-white" fill="currentColor" />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Go Premium</h1>
                    <p className="text-gray-500 max-w-xs mx-auto">
                        Unlock the full power of the Family Trust Network.
                    </p>
                </div>

                {/* Features */}
                <div className="space-y-6 mb-10">
                    <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                            <Shield size={24} className="text-primary" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Advanced Trust Analytics</h3>
                            <p className="text-sm text-gray-500">See exactly who knows who in the chain.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                            <Zap size={24} className="text-secondary" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Priority Verification</h3>
                            <p className="text-sm text-gray-500">Get family responses 3x faster.</p>
                        </div>
                    </div>
                    <div className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm border border-gray-100">
                        <div className="w-12 h-12 rounded-full bg-yellow-100 flex items-center justify-center shrink-0">
                            <Star size={24} className="text-yellow-600" />
                        </div>
                        <div>
                            <h3 className="font-bold text-gray-900">Profile Boost</h3>
                            <p className="text-sm text-gray-500">Be seen by 10x more high-trust families.</p>
                        </div>
                    </div>
                </div>

                {/* Plans */}
                <div className="space-y-4">
                    <div className="bg-white border border-gray-200 rounded-3xl p-6 relative overflow-hidden shadow-sm">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold text-gray-900">Gold</h3>
                            <span className="text-2xl font-bold text-gray-900">₹999<span className="text-sm text-gray-500 font-normal">/mo</span></span>
                        </div>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-500" /> 5 Verified Requests/mo</li>
                            <li className="flex items-center gap-2 text-sm text-gray-600"><Check size={16} className="text-green-500" /> Unlimited Chat</li>
                        </ul>
                        <button className="w-full bg-gray-100 text-gray-900 py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors">
                            Choose Gold
                        </button>
                    </div>

                    <div className="bg-gradient-to-br from-primary to-secondary rounded-3xl p-6 relative overflow-hidden shadow-xl shadow-primary/20 text-white">
                        <div className="absolute top-0 right-0 bg-white text-primary text-xs font-bold px-4 py-1.5 rounded-bl-2xl">
                            BEST VALUE
                        </div>
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">Platinum</h3>
                            <span className="text-2xl font-bold">₹2499<span className="text-sm text-white/80 font-normal">/3mo</span></span>
                        </div>
                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center gap-2 text-sm font-medium"><Check size={16} className="text-white" /> Unlimited Verifications</li>
                            <li className="flex items-center gap-2 text-sm font-medium"><Check size={16} className="text-white" /> Dedicated Consultant</li>
                            <li className="flex items-center gap-2 text-sm font-medium"><Check size={16} className="text-white" /> Profile Spotlight</li>
                        </ul>
                        <button className="w-full bg-white text-primary py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors shadow-lg">
                            Choose Platinum
                        </button>
                    </div>
                </div>
            </div>
        </Layout>
    );
}
