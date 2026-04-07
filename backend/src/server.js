import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.js";
import giftCardRoutes from "./routes/giftcard.js";
import chatRoutes from "./routes/chat.js";




console.log("API KEY:", process.env.OPENROUTER_API_KEY);
const app = express();


app.use(cors());
app.use(express.json());
app.use("/auth", authRoutes);
app.use("/giftcard", giftCardRoutes);
app.use("/chat", chatRoutes);
app.get("/", (req, res) => {
    res.send("🚀 API is running...");
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});