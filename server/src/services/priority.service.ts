import { Email } from "./gmail.service";

class PriorityService {

    score(email: Email) {

        let score = 0;

        const subject = email.subject.toLowerCase();
        const from = email.from.toLowerCase();

        // unread
        if (email.labels.includes("UNREAD"))
            score += 20;

        // attachment
        if (email.hasAttachment)
            score += 10;

        // interview
        if (
            subject.includes("interview") ||
            subject.includes("assessment")
        )
            score += 40;

        // meeting
        if (
            subject.includes("meeting") ||
            subject.includes("invite")
        )
            score += 30;

        // security
        if (
            subject.includes("security") ||
            subject.includes("alert")
        )
            score += 50;

        // jobs
        if (
            from.includes("indeed") ||
            from.includes("linkedin") ||
            from.includes("naukri")
        )
            score += 25;

        // work
        if (
            from.includes("github") ||
            from.includes("jira")
        )
            score += 25;

        return score;
    }

    rank(emails: Email[]) {

        return emails
            .map((email) => {

                const score = this.score(email);

                return {
                    ...email,
                    priority: score,
                    priorityLabel:
                        score >= 70
                            ? "High"
                            : score >= 40
                                ? "Medium"
                                : "Low",
                };

            })
            .sort((a, b) => b.priority - a.priority);

    }

}

export default new PriorityService();