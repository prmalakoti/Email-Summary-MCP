import { useEffect, useMemo, useState } from "react";
import {
    Mail,
    MailOpen,
    Briefcase,
    Calendar,
    BriefcaseBusiness,
    ShoppingBag,
    Users,
    Paperclip,
    Bot,
} from "lucide-react";

import SummaryCard from "../components/SummaryCard";
import EmailTable from "../components/EmailTable";
import CategoryPieChart from "../components/CategoryPieChart";
import CategoryBarChart from "../components/CategoryBarChart";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import useDashboard from "../hooks/useDashboard";
import AIDrawer from "../components/AIDrawer";

export default function Dashboard() {

    const { data, loading } = useDashboard();

    // Search & Filters
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    // AI
    const [open, setOpen] = useState(false);
    const [aiActions, setAiActions] = useState<any[]>([]);
    const [insights, setInsights] = useState<any>(null);

    // ⭐ Dashboard emails shown in table
    const [displayEmails, setDisplayEmails] = useState<any[]>([]);

    const summary = data?.summary;
    const emails = data?.emails ?? [];

    // Load dashboard emails initially
    useEffect(() => {
        setDisplayEmails(emails);
    }, [emails]);

    // Handle AI actions
    useEffect(() => {

        if (!aiActions.length) return;

        const action = aiActions[aiActions.length - 1];

        switch (action.type) {

            case "FILTER":
                setCategory(action.value);
                break;

            case "SCROLL":
                document
                    .getElementById(action.target)
                    ?.scrollIntoView({
                        behavior: "smooth",
                    });
                break;

            case "INSIGHT":
                setInsights(action.value);
                break;

            default:
                break;
        }

    }, [aiActions]);

    const filteredEmails = useMemo(() => {

        return displayEmails.filter((email) => {

            const subject =
                email.subject?.toLowerCase() || "";

            const from =
                email.from?.toLowerCase() || "";

            const matchesSearch =
                subject.includes(search.toLowerCase()) ||
                from.includes(search.toLowerCase());

            if (!matchesSearch) return false;

            switch (category) {

                case "Work":
                    return (
                        from.includes("github") ||
                        from.includes("jira") ||
                        from.includes("slack")
                    );

                case "Meetings":
                    return (
                        from.includes("calendar") ||
                        subject.includes("meeting") ||
                        subject.includes("invite")
                    );

                case "Jobs":
                    return (
                        from.includes("linkedin") ||
                        from.includes("indeed") ||
                        from.includes("naukri")
                    );

                case "Promotions":
                    return email.labels?.includes(
                        "CATEGORY_PROMOTIONS"
                    );

                case "Social":
                    return email.labels?.includes(
                        "CATEGORY_SOCIAL"
                    );

                default:
                    return true;
            }

        });

    }, [
        displayEmails,
        search,
        category,
    ]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold">
                    Loading Dashboard...
                </h2>
            </div>
        );
    }

    if (!data || !summary) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <h2 className="text-xl font-semibold text-red-500">
                    Failed to load dashboard
                </h2>
            </div>
        );
    }
    return (
        <div className="min-h-screen bg-slate-100">

            {/* HEADER */}
            <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-8 py-5">

                    <div className="flex items-center justify-between">

                        <div>
                            <h1 className="text-3xl font-bold">
                                📧 Gmail Dashboard
                            </h1>

                            <p className="text-gray-500 mt-1">
                                Last 24 Hours Email Analytics
                            </p>
                        </div>

                        <div className="flex items-center gap-3">

                            <button
                                onClick={() => setOpen(true)}
                                className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-5 py-2 rounded-lg"
                            >
                                <Bot size={18} />
                                AI Assistant
                            </button>

                            <button
                                onClick={() => {
                                    setDisplayEmails(emails);
                                    setCategory("All");
                                    setSearch("");
                                }}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg"
                            >
                                Refresh
                            </button>

                        </div>

                    </div>

                </div>
            </header>

            {/* MAIN */}
            <main className="max-w-7xl mx-auto p-8">

                {/* SUMMARY */}
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

                    <SummaryCard
                        title="Total Emails"
                        value={summary.total}
                        icon={Mail}
                        bgColor="bg-blue-500"
                    />

                    <SummaryCard
                        title="Unread"
                        value={summary.unread}
                        icon={MailOpen}
                        bgColor="bg-red-500"
                    />

                    <SummaryCard
                        title="Work"
                        value={summary.work}
                        icon={Briefcase}
                        bgColor="bg-green-500"
                    />

                    <SummaryCard
                        title="Meetings"
                        value={summary.meetings}
                        icon={Calendar}
                        bgColor="bg-purple-500"
                    />

                    <SummaryCard
                        title="Jobs"
                        value={summary.jobs}
                        icon={BriefcaseBusiness}
                        bgColor="bg-yellow-500"
                    />

                    <SummaryCard
                        title="Promotions"
                        value={summary.promotions}
                        icon={ShoppingBag}
                        bgColor="bg-pink-500"
                    />

                    <SummaryCard
                        title="Social"
                        value={summary.social}
                        icon={Users}
                        bgColor="bg-cyan-500"
                    />

                    <SummaryCard
                        title="Attachments"
                        value={summary.attachments}
                        icon={Paperclip}
                        bgColor="bg-indigo-500"
                    />

                </div>

                {/* CHARTS */}
                <div className="grid lg:grid-cols-2 gap-8 mt-10">

                    <CategoryPieChart summary={summary} />

                    <CategoryBarChart summary={summary} />

                </div>

                {/* EMAILS */}
                <div className="mt-10 bg-white rounded-xl shadow-md p-6">

                    <h2 className="text-2xl font-bold mb-5">
                        Recent Emails
                    </h2>

                    <div className="flex flex-col md:flex-row gap-4 mb-6">

                        <div className="flex-1">
                            <SearchBar
                                value={search}
                                onChange={setSearch}
                            />
                        </div>

                        <CategoryFilter
                            value={category}
                            onChange={setCategory}
                        />

                    </div>

                    {/* AI Insights */}
                    {insights && (
                        <div className="bg-gradient-to-r from-purple-500 to-indigo-600 text-white p-4 rounded-xl mb-6">

                            <h3 className="font-bold text-lg mb-2">
                                🧠 AI Insights
                            </h3>

                            <div className="flex gap-8">

                                <div>
                                    🔥 Urgent: {insights.urgent}
                                </div>

                                <div>
                                    ⭐ Important: {insights.important}
                                </div>

                            </div>

                        </div>
                    )}

                    <div id="emails">

                        <EmailTable
                            emails={filteredEmails}
                        />

                    </div>

                </div>

            </main>

            {/* AI Drawer */}

            <AIDrawer
                open={open}
                onClose={() => setOpen(false)}
                onAction={(action) =>
                    setAiActions((prev) => [
                        ...prev,
                        action,
                    ])
                }
                onEmails={(emails) => {
                    setDisplayEmails(emails);
                }}
            />

        </div>
    );
}