interface Props {
    value: string;
    onChange: (value: string) => void;
}

const categories = [
    "All",
    "Work",
    "Meetings",
    "Jobs",
    "Promotions",
    "Social",
];

export default function CategoryFilter({
    value,
    onChange,
}: Props) {
    return (
        <select
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="rounded-lg border border-gray-300 px-4 py-3"
        >
            {categories.map((category) => (
                <option key={category}>
                    {category}
                </option>
            ))}
        </select>
    );
}