/**
 * Gemini API Client for SoulSync AI
 */

const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY; // Use public env for demo purposes if needed, or secure proxy in real app

export async function askGemini(prompt, context = {}) {
    if (!API_KEY) {
        console.warn("Gemini API Key missing");
        return "I'm currently offline (API Key missing). Please check back later!";
    }

    const { venues = [], profiles = [], userCity = 'Mumbai' } = context;

    // Construct System Prompt with RAG Context
    const systemInstruction = `
You are SoulSync AI Date Companion, an assistant inside a family-trusted matrimonial app.
Your job is to suggest safe, friendly date ideas and recommend matches based on the user's query.
Always prioritize safety, public places, and respectful communication.

CONTEXT DATA:
User City: ${userCity}

VENUES AVAILABLE:
${venues.map(v => `- ${v.name} (${v.type}, ${v.area}, ${v.city}): ${v.vibes.join(', ')}. Tags: ${v.tags.join(', ')}. Price: ${v.price_level}`).join('\n')}

MATCH PROFILES:
${profiles.map(p => `- ${p.name} (${p.age}, ${p.location}): ${p.profession}. Interests: ${p.interests.join(', ')}. Bio: ${p.bio}`).join('\n')}

INSTRUCTIONS:
- If the user asks for date ideas, pick from the VENUES list if relevant. If not, suggest generic safe ideas.
- If the user asks for match recommendations, pick from the MATCH PROFILES.
- Be warm, encouraging, and concise.
- Use emojis.
`;

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                contents: [
                    {
                        role: "user",
                        parts: [{ text: systemInstruction + "\n\nUser Query: " + prompt }]
                    }
                ]
            })
        });

        const data = await response.json();

        if (data.error) {
            console.error("Gemini API Error:", data.error);
            return "Oops! I'm having trouble thinking right now. Try again?";
        }

        return data.candidates[0].content.parts[0].text;

    } catch (error) {
        console.error("Gemini Request Failed:", error);
        return "Sorry, I couldn't connect to the server. Please check your internet.";
    }
}
