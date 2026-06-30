import { Router } from "express";
import gmailController from "../controllers/gmail.controller";

const router = Router();

router.get("/messages", gmailController.getMessages);

router.get("/dashboard", gmailController.getDashboard);

export default router;