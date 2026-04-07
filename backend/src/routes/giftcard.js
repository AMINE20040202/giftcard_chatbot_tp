import express from "express";
import { authenticate } from "../middleware/authMiddleware.js";
import { getGiftCards, validateUser } from "../utils/data.js";


const router = express.Router();

router.post("/validate", authenticate, (req, res) => {
    const { code } = req.body;

    const cards = getGiftCards();
    const card = cards.find(c => c.code === code);

    if (!card) return res.status(400).json({ error: "Invalid gift card" });
    if (card.redeemed) return res.status(400).json({ error: "Card already used" });
    if (new Date() > new Date(card.expiresAt)) return res.status(400).json({ error: "Card expired" });

    validateUser(req.user.email);
    res.json({ message: "Gift card valid 🎉" });
});


export default router;