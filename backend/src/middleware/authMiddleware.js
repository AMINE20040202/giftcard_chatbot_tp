import jwt from "jsonwebtoken";
import { getUsers } from "../utils/data.js";

export const authenticate = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "Unauthorized" });

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const users = getUsers();
        const user = users.find(u => u.email === decoded.email);
        if (!user) return res.status(401).json({ error: "Unauthorized" });

        req.user = user;
        next();
    } catch (err) {
        return res.status(401).json({ error: "Unauthorized" });
    }
};