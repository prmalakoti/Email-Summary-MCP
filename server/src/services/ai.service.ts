import gmailService from "./gmail.service";
import emailCategoryService from "./email-category.service";
import priorityService from "./priority.service";

class AIService {
    async chat(message: string) {
        const question = message.toLowerCase().trim();

        // Fetch Gmail once
        const emails = await gmailService.getMessages(
            "newer_than:1d",
            100
        );

        const summary =
            emailCategoryService.categorize(emails);

        const categories =
            emailCategoryService.categorizeEmails(emails);

        // ⭐ Rank emails
        const rankedEmails =
            priorityService.rank(emails);

        //--------------------------------------------------
        // SUMMARY
        //--------------------------------------------------

        if (
            question.includes("summary") ||
            question.includes("summarize") ||
            question.includes("today")
        ) {
            return {
                success: true,

                reply: `📬 Today's Inbox Summary

Total: ${summary.total}
Unread: ${summary.unread}
Work: ${summary.work}
Meetings: ${summary.meetings}
Jobs: ${summary.jobs}
Promotions: ${summary.promotions}
Social: ${summary.social}`,

                emails,

                insights: {
                    urgent:
                        rankedEmails.filter(
                            e => e.priority! >= 70
                        ).length,

                    important:
                        rankedEmails.filter(
                            e =>
                                e.priority! >= 40 &&
                                e.priority! < 70
                        ).length,
                },

                actions: [
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // ⭐ PRIORITY EMAILS
        //--------------------------------------------------

        if (
            question.includes("priority") ||
            question.includes("important")
        ) {

            const top =
                rankedEmails.slice(0, 5);

            return {
                success: true,
                reply: `⭐ Here are your ${top.length} highest priority emails.`,
                emails: top,
                actions: [
                    {
                        type: "SHOW_EMAILS",
                        emails: top,
                    },
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // UNREAD
        //--------------------------------------------------

        if (question.includes("unread")) {
            return {
                success: true,

                reply:
                    `You have ${summary.unread} unread emails.`,

                emails: categories.unread,

                actions: [
                    {
                        type: "FILTER",
                        value: "Unread",
                    },
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // MEETINGS
        //--------------------------------------------------

        if (
            question.includes("meeting") ||
            question.includes("meet")
        ) {
            return {
                success: true,

                reply:
                    `Found ${categories.meetings.length} meeting emails.`,

                emails: categories.meetings,

                actions: [
                    {
                        type: "FILTER",
                        value: "Meetings",
                    },
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // JOBS
        //--------------------------------------------------

        if (
            question.includes("job") ||
            question.includes("interview")
        ) {
            return {
                success: true,

                reply:
                    `Found ${categories.jobs.length} job emails.`,

                emails: categories.jobs,

                actions: [
                    {
                        type: "FILTER",
                        value: "Jobs",
                    },
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // PROMOTIONS
        //--------------------------------------------------

        if (
            question.includes("promotion") ||
            question.includes("offer")
        ) {
            return {
                success: true,

                reply:
                    `Found ${categories.promotions.length} promotions.`,

                emails: categories.promotions,

                actions: [
                    {
                        type: "FILTER",
                        value: "Promotions",
                    },
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // SOCIAL
        //--------------------------------------------------

        if (
            question.includes("social")
        ) {
            return {
                success: true,

                reply:
                    `Found ${categories.social.length} social emails.`,

                emails: categories.social,

                actions: [
                    {
                        type: "FILTER",
                        value: "Social",
                    },
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // ATTACHMENTS
        //--------------------------------------------------

        if (
            question.includes("attachment") ||
            question.includes("file")
        ) {
            return {
                success: true,

                reply:
                    `Found ${categories.attachments.length} emails with attachments.`,

                emails: categories.attachments,

                actions: [
                    {
                        type: "SCROLL",
                        target: "emails",
                    },
                ],
            };
        }

        //--------------------------------------------------
        // DEFAULT
        //--------------------------------------------------

        return {
            success: true,

            reply:
                `I can help you with:

• Summarize today's emails
• Show unread emails
• Show priority emails
• Show meeting emails
• Show jobs
• Show promotions
• Show social emails
• Show attachments`,
        };
    }
}

export default new AIService();