interface BadgeProps {
    text: string;
    color: string;
}

export default function Badge({
    text,
    color,
}: BadgeProps) {
    return (
        <span
            className={`${color} text-white text-xs font-semibold px-3 py-1 rounded-full`}
        >
            {text}
        </span>
    );
}