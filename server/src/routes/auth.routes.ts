import { Router } from "express";
import { getOAuthClient } from "../config/google.js";
import authService from "../services/auth.service.js";

const router = Router();

router.get("/google", (_req, res) => {
    const oauth2Client = getOAuthClient();

    const url = oauth2Client.generateAuthUrl({
        access_type: "offline",
        prompt: "consent",
        scope: [
            "https://www.googleapis.com/auth/gmail.readonly",
        ],
    });

    res.redirect(url);
});

router.get("/google/callback", async (req, res) => {
    try {
        const oauth2Client = getOAuthClient();

        const code = req.query.code as string;
        // const { tokens } = await oauth2Client.getToken(code);

        // res.json(tokens);


        const { tokens } = await oauth2Client.getToken(code);
        authService.saveTokens(tokens);
        res.json({
            message: "Login successful"
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Authentication failed" });
    }
});

export default router;