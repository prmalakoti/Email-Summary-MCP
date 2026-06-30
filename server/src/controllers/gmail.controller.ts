// import { Request, Response } from "express";
// import gmailService from "../services/gmail.service";

// class GmailController {
//     public async getMessages(
//         req: Request,
//         res: Response
//     ): Promise<void> {
//         try {
//             const emails = await gmailService.getMessages();

//             res.status(200).json({
//                 success: true,
//                 count: emails.length,
//                 emails,
//             });
//         } catch (error) {
//             console.error(error);

//             res.status(500).json({
//                 success: false,
//                 message:
//                     error instanceof Error ? error.message : "Unknown error",
//             });
//         }
//     }
// }

// export default new GmailController();


import { Request, Response } from "express";
import gmailService from "../services/gmail.service";
import emailCategoryService from "../services/email-category.service";

class GmailController {

    async getMessages(req: Request, res: Response) {
        try {
            const emails = await gmailService.getMessages();

            res.json({
                success: true,
                count: emails.length,
                emails,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
    }

    async getDashboard(req: Request, res: Response) {
        try {
            const emails = await gmailService.getMessages();

            const summary = emailCategoryService.categorize(emails);

            res.json({
                success: true,
                summary,
                emails,
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                message: error instanceof Error ? error.message : "Unknown error",
            });
        }
    }
}

export default new GmailController();