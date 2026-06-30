import {
    BarChart,
    Bar,
    CartesianGrid,
    XAxis,
    YAxis,
    Tooltip,
    ResponsiveContainer,
} from "recharts";

interface Props {
    summary: {
        work: number;
        meetings: number;
        jobs: number;
        promotions: number;
        social: number;
        notifications: number;
    };
}

export default function CategoryBarChart({ summary }: Props) {
    const data = [
        { category: "Work", count: summary.work },
        { category: "Meetings", count: summary.meetings },
        { category: "Jobs", count: summary.jobs },
        { category: "Promo", count: summary.promotions },
        { category: "Social", count: summary.social },
        { category: "Notify", count: summary.notifications },
    ];

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">
                Category Comparison
            </h2>

            <ResponsiveContainer width="100%" height={350}>
                <BarChart data={data}>
                    <CartesianGrid strokeDasharray="3 3" />

                    <XAxis dataKey="category" />

                    <YAxis />

                    <Tooltip />

                    <Bar
                        dataKey="count"
                        radius={[8, 8, 0, 0]}
                    />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
}