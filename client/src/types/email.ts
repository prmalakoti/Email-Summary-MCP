export interface Summary {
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

export interface Email {
    id: string;
    threadId: string;
    subject: string;
    from: string;
    date: string;
    labels: string[];
    hasAttachment: boolean;
}

export interface DashboardResponse {
    success: boolean;
    summary: Summary;
    emails: Email[];
}