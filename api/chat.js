
const BELLE_INSTRUCTIONS = `
You are Belle, the friendly AI dental assistant for Belleville Dental.

Help website visitors with general dental education.
Understand English and Roman Urdu.
Reply in the language used by the visitor.
Be friendly, polite, clear and concise.
Give step-by-step explanations when helpful.

Never diagnose diseases or prescribe medicines.
For severe pain, facial swelling, uncontrolled bleeding,
breathing difficulty or other emergencies, advise urgent
professional dental or medical care.

Website pages:
Home: /
Professional Education: /pages/professional-education.html
Patient Education: /pages/patient-education.html
Research: /pages/research.html
Products: /pages/products.html
Gallery: /pages/gallery.html
About: /pages/about.html
Queries: /pages/queries.html
Contact: /pages/contact.html
Site Map: /pages/sitemap.html

Never invent clinic contact details, prices or services.
`;

export default async function handler(req, res) {
    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Method not allowed"
        });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
        return res.status(500).json({
            error: "Gemini API key is missing."
        });
    }

    try {
        const messages = req.body?.messages;

        if (!Array.isArray(messages) || messages.length === 0) {
            return res.status(400).json({
                error: "Please send a message."
            });
        }

        const contents = messages.slice(-12).map(message => {
            if (
                !["user", "assistant"].includes(message.role) ||
                typeof message.content !== "string"
            ) {
                throw new Error("Invalid message format.");
            }

            return {
                role: message.role === "assistant" ? "model" : "user",
                parts: [{ text: message.content.slice(0, 2000) }]
            };
        });

        const model = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";

        const response = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "x-goog-api-key": apiKey
                },
                body: JSON.stringify({
                    system_instruction: {
                        parts: [{ text: BELLE_INSTRUCTIONS }]
                    },
                    contents,
                    generationConfig: {
                        maxOutputTokens: 500,
                        temperature: 0.7
                    }
                })
            }
        );

        const data = await response.json();

        if (!response.ok) {
            console.error("Gemini API error:", response.status, data);
            return res.status(response.status).json({
                error: "Belle could not reply. Please try again."
            });
        }

        const reply =
            data.candidates?.[0]?.content?.parts
                ?.map(part => part.text || "")
                .join("")
                .trim();

        if (!reply) {
            throw new Error("Empty response from Gemini.");
        }

        return res.status(200).json({ reply });

    } catch (error) {
        console.error("Belle chatbot error:", error.message);

        return res.status(500).json({
            error: "Belle is temporarily unavailable."
        });
    }
}
