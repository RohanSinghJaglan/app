export const translations = {
    en: {
        heroTitle: "Find Verified Matches",
        heroSub: "Privacy-first matrimonial trust network.",
        getStarted: "Get Started",
        demoMode: "Try Demo Mode",
        explore: "Explore",
        dashboard: "Family Dashboard",
        trustScore: "Trust Score",
        verify: "Verify",
        addRelative: "Add Relative",
        install: "Install App",
    },
    hi: {
        heroTitle: "सत्यापित रिश्ते खोजें",
        heroSub: "गोपनीयता-प्रथम पारिवारिक विश्वास नेटवर्क।",
        getStarted: "शुरू करें",
        demoMode: "डेमो मोड आज़माएं",
        explore: "खोजें",
        dashboard: "परिवार डैशबोर्ड",
        trustScore: "विश्वास स्कोर",
        verify: "सत्यापित करें",
        addRelative: "रिश्तेदार जोड़ें",
        install: "ऐप इंस्टॉल करें",
    }
};

export const useTranslation = (lang = 'en') => {
    return translations[lang] || translations['en'];
};
