import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import gmailRoutes from "./routes/gmail.routes.js";
import aiRoutes from "./routes/ai.routes";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);

app.use("/gmail", gmailRoutes);

app.use("/api/ai", aiRoutes);

app.get("/health", (_req, res) => {
    res.json({
        success: true,
        message: "Server is running"
    });
});

export default app;