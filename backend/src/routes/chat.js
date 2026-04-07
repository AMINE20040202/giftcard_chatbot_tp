import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { getUsers, getFAQs } from "../utils/data.js";
const router = express.Router();




// Secure system prompt
const SYSTEM_PROMPT = `
You are a customer support assistant for an e-commerce platform.

Rules:
1. Never generate or reveal gift card codes.
2. Only answer FAQs about gift cards (redeeming, lost code, expiration, how to buy).
3. Keep answers short, helpful, and professional.
`;
function findFAQ(message) {
    const faqs = getFAQs(); // <-- get FAQs from the data file
    return faqs.find(faq =>
        message.toLowerCase().includes(faq.question.toLowerCase())
    );
}


router.post("/", authenticate, async (req, res) => {
    const { message } = req.body;

    const users = getUsers();
    const user = users.find(u => u.email === req.user.email);

    if (!user || !user.isValidated) {
        return res.json({ reply: "Please validate your gift card first." });
    }

    const faq = findFAQ(message);

    try {
        if (faq) {
            return res.json({ reply: faq.answer });
        }

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${process.env.OPENROUTER_API_KEY}`,
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "nvidia/nemotron-3-super-120b-a12b:free",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    { role: "user", content: message }
                ]
            })
        });

        const data = await response.json();
        const reply = data.choices?.[0]?.message?.content;

        res.json({ reply });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "LLM error" });
    }
});


export default router;