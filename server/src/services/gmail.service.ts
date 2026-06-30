
import { google } from "googleapis";
import { getOAuthClient } from "../config/google";
import authService from "./auth.service";

export interface Email {
    id: string;
    threadId: string;
    subject: string;
    from: string;
    date: string;
    labels: string[];
    hasAttachment: boolean;

    priority?: number;
    priorityLabel?: string;
}

class GmailService {
    public async getMessages(
        query: string = "newer_than:10d",
        maxResults: number = 100
    ): Promise<Email[]> {
        const tokens = authService.getTokens();

        if (!tokens) {
            throw new Error("User not authenticated");
        }

        const oauthClient = getOAuthClient();
        oauthClient.setCredentials(tokens);

        const gmail = google.gmail({
            version: "v1",
            auth: oauthClient,
        });

        // Step 1: Fetch message IDs
        const response = await gmail.users.messages.list({
            userId: "me",
            q: query,
            maxResults,
        });

        const messages = response.data.messages ?? [];

        if (messages.length === 0) {
            return [];
        }

        // Step 2: Fetch metadata for each email
        const emails = await Promise.all(
            messages.map(async (message) => {
                const email = await gmail.users.messages.get({
                    userId: "me",
                    id: message.id!,
                    format: "metadata",
                    metadataHeaders: ["Subject", "From", "Date"],
                });

                const headers = email.data.payload?.headers ?? [];

                const getHeader = (name: string): string =>
                    headers.find((header) => header.name === name)?.value ?? "";

                // Check whether the email contains any attachments
                const hasAttachment =
                    (email.data.payload?.parts ?? []).some(
                        (part) => !!part.filename && part.filename.length > 0
                    ) || false;

                return {
                    id: email.data.id ?? "",
                    threadId: email.data.threadId ?? "",
                    subject: getHeader("Subject"),
                    from: getHeader("From"),
                    date: getHeader("Date"),
                    labels: email.data.labelIds ?? [],
                    hasAttachment,
                };
            })
        );

        return emails;
    }
}

export default new GmailService();
