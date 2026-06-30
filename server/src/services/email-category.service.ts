import { Email } from "./gmail.service";

export interface EmailSummary {
    total: number;
    work: number;
    meetings: number;
    jobs: number;
    promotions: number;
    social: number;
    notifications: number;
    attachments: number;
    unread: number;
}
export interface CategorizedEmails {
    work: Email[];
    meetings: Email[];
    jobs: Email[];
    promotions: Email[];
    social: Email[];
    notifications: Email[];
    attachments: Email[];
    unread: Email[];
}

class EmailCategoryService {
    public categorize(emails: Email[]): EmailSummary {
        const summary: EmailSummary = {
            total: emails.length,
            work: 0,
            meetings: 0,
            jobs: 0,
            promotions: 0,
            social: 0,
            notifications: 0,
            attachments: 0,
            unread: 0,
        };

        emails.forEach((email) => {
            const from = (email.from ?? "").toLowerCase();
            const subject = (email.subject ?? "").toLowerCase();
            const labels = email.labels ?? [];

            // -------------------------
            // Work
            // -------------------------
            if (
                from.includes("github") ||
                from.includes("gitlab") ||
                from.includes("bitbucket") ||
                from.includes("jira") ||
                from.includes("atlassian") ||
                from.includes("slack") ||
                from.includes("microsoft") ||
                from.includes("teams")
            ) {
                summary.work++;
            }

            // -------------------------
            // Meetings
            // -------------------------
            if (
                from.includes("calendar") ||
                from.includes("zoom") ||
                from.includes("meet") ||
                from.includes("teams") ||
                subject.includes("meeting") ||
                subject.includes("invite") ||
                subject.includes("invitation")
            ) {
                summary.meetings++;
            }

            // -------------------------
            // Jobs
            // -------------------------
            if (
                from.includes("linkedin") ||
                from.includes("naukri") ||
                from.includes("indeed") ||
                from.includes("wellfound") ||
                from.includes("foundit")
            ) {
                summary.jobs++;
            }

            // -------------------------
            // Promotions
            // -------------------------
            if (
                labels.includes("CATEGORY_PROMOTIONS") ||
                from.includes("amazon") ||
                from.includes("flipkart") ||
                from.includes("myntra") ||
                from.includes("ajio")
            ) {
                summary.promotions++;
            }

            // -------------------------
            // Social
            // -------------------------
            if (
                labels.includes("CATEGORY_SOCIAL") ||
                from.includes("facebook") ||
                from.includes("instagram") ||
                from.includes("x.com") ||
                from.includes("twitter") ||
                from.includes("reddit")
            ) {
                summary.social++;
            }

            // -------------------------
            // Notifications
            // -------------------------
            if (
                from.includes("noreply") ||
                from.includes("notification") ||
                from.includes("no-reply")
            ) {
                summary.notifications++;
            }

            // -------------------------
            // Attachments
            // -------------------------
            if (email.hasAttachment) {
                summary.attachments++;
            }

            // -------------------------
            // Unread
            // -------------------------
            if (labels.includes("UNREAD")) {
                summary.unread++;
            }
        });

        return summary;
    }

    public categorizeEmails(emails: Email[]): CategorizedEmails {

        const categorized: CategorizedEmails = {
            work: [],
            meetings: [],
            jobs: [],
            promotions: [],
            social: [],
            notifications: [],
            attachments: [],
            unread: [],
        };

        emails.forEach((email) => {

            const from = email.from.toLowerCase();
            const subject = email.subject.toLowerCase();
            const labels = email.labels;

            if (
                from.includes("github") ||
                from.includes("gitlab") ||
                from.includes("jira") ||
                from.includes("slack") ||
                from.includes("teams")
            ) {
                categorized.work.push(email);
            }

            if (
                from.includes("calendar") ||
                from.includes("zoom") ||
                subject.includes("meeting") ||
                subject.includes("invite")
            ) {
                categorized.meetings.push(email);
            }

            if (
                from.includes("linkedin") ||
                from.includes("naukri") ||
                from.includes("indeed") ||
                from.includes("wellfound")
            ) {
                categorized.jobs.push(email);
            }

            if (
                labels.includes("CATEGORY_PROMOTIONS") ||
                from.includes("amazon") ||
                from.includes("flipkart")
            ) {
                categorized.promotions.push(email);
            }

            if (
                labels.includes("CATEGORY_SOCIAL") ||
                from.includes("facebook") ||
                from.includes("instagram")
            ) {
                categorized.social.push(email);
            }

            if (
                from.includes("noreply") ||
                from.includes("notification")
            ) {
                categorized.notifications.push(email);
            }

            if (email.hasAttachment) {
                categorized.attachments.push(email);
            }

            if (labels.includes("UNREAD")) {
                categorized.unread.push(email);
            }

        });

        return categorized;
    }
}

export default new EmailCategoryService();
