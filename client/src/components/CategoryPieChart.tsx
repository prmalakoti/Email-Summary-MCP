import {
    PieChart,
    Pie,
    Cell,
    Tooltip,
    ResponsiveContainer,
    Legend,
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

const COLORS = [
    "#3B82F6",
    "#10B981",
    "#F59E0B",
    "#EF4444",
    "#8B5CF6",
    "#06B6D4",
];

export default function CategoryPieChart({ summary }: Props) {
    const data = [
        { name: "Work", value: summary.work },
        { name: "Meetings", value: summary.meetings },
        { name: "Jobs", value: summary.jobs },
        { name: "Promotions", value: summary.promotions },
        { name: "Social", value: summary.social },
        { name: "Notifications", value: summary.notifications },
    ].filter((item) => item.value > 0);

    return (
        <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold mb-4">
                Email Categories
            </h2>

            <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                    <Pie
                        data={data}
                        dataKey="value"
                        nameKey="name"
                        outerRadius={120}
                        label
                    >
                        {data.map((_, index) => (
                            <Cell
                                key={index}
                                fill={COLORS[index % COLORS.length]}
                            />
                        ))}
                    </Pie>

                    <Tooltip />

                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
}