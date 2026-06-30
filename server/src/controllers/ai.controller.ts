import { Request, Response } from "express";
import aiService from "../services/ai.service";

class AIController {

    async chat(req: Request, res: Response) {

        try {

            const { message } = req.body;

            if (!message) {
                return res.status(400).json({
                    success: false,
                    message: "Message is required",
                });
            }

            const response = await aiService.chat(message);

            return res.json(response);

        } catch (error) {

            console.error(error);

            return res.status(500).json({
                success: false,
                message: "Internal Server Error",
            });

        }

    }

}

export default new AIController();