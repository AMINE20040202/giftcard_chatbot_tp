// src/routes/auth.js
import express from "express";
import jwt from "jsonwebtoken";
import { getUsers, saveUsers } from "../utils/data.js";
import { hashPassword, comparePassword } from "../utils/hash.js";

const router = express.Router();

// ------------------------
// REGISTER
// ------------------------
router.post("/register", async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: "Email and password are required" });
    }

    const users = getUsers();
    const exists = users.find(u => u.email === email);
    if (exists) return res.status(400).json({ error: "User already exists" });

    const hashed = await hashPassword(password);
    const newUser = { email, password: hashed, isValidated: false };
    users.push(newUser);
    saveUsers(users);

    res.json({ message: "User registered successfully" });
});

// ------------------------
// LOGIN
// ------------------------
router.post("/login", async (req, res) => {
    const { email, password } = req.body;
    const users = getUsers();
    const user = users.find(u => u.email === email);
    if (!user) return res.status(401).json({ error: "Invalid credentials" });

    const match = await comparePassword(password, user.password);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const token = jwt.sign({ email: user.email }, process.env.JWT_SECRET, { expiresIn: "1h" });
    res.json({ token });
});

export default router;