import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function InstallBanner() {
    const [deferredPrompt, setDeferredPrompt] = useState(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handler = (e) => {
            e.preventDefault();
            setDeferredPrompt(e);
            setIsVisible(true);
        };

        window.addEventListener('beforeinstallprompt', handler);

        return () => {
            window.removeEventListener('beforeinstallprompt', handler);
        };
    }, []);

    const handleInstall = async () => {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === 'accepted') {
            setDeferredPrompt(null);
            setIsVisible(false);
        }
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-zinc-900 border-t border-zinc-200 dark:border-zinc-800 p-4 shadow-lg z-50 flex items-center justify-between animate-in slide-in-from-bottom">
            <div className="flex items-center gap-3">
                <div className="bg-violet-100 dark:bg-violet-900/30 p-2 rounded-lg">
                    <img src="/icons/icon-192.png" alt="App Icon" className="w-8 h-8" />
                </div>
                <div>
                    <h3 className="font-semibold text-sm">Install SecretEye</h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">Add to home screen for offline access</p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => setIsVisible(false)}
                    className="p-2 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200"
                >
                    <X size={20} />
                </button>
                <button
                    onClick={handleInstall}
                    className="bg-violet-600 hover:bg-violet-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                >
                    Install
                </button>
            </div>
        </div>
    );
}
