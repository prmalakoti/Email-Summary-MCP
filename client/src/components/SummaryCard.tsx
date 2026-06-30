import type { LucideIcon } from "lucide-react";

interface SummaryCardProps {
    title: string;
    value: number;
    icon: LucideIcon;
    bgColor: string;
}

export default function SummaryCard({
    title,
    value,
    icon: Icon,
    bgColor,
}: SummaryCardProps) {
    return (
        <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition duration-300">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm">{title}</p>

                    <h2 className="text-3xl font-bold mt-2">
                        {value}
                    </h2>
                </div>

                <div className={`${bgColor} p-4 rounded-full`}>
                    <Icon className="w-7 h-7 text-white" />
                </div>
            </div>
        </div>
    );
}