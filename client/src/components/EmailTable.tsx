import { Paperclip } from "lucide-react";

interface Email {
    id: string;
    subject: string;
    from: string;
    date: string;
    labels: string[];
    hasAttachment: boolean;
    priority?: number;
    priorityLabel?: string;
}

interface Props {
    emails: Email[];
}

export default function EmailTable({ emails }: Props) {
    if (!emails.length) {
        return (
            <div className="text-center py-12 text-gray-500">
                No emails found.
            </div>
        );
    }

    return (
        <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">

                {/* Header */}
                <thead className="bg-gray-50">
                    <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                            Subject
                        </th>

                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                            From
                        </th>

                        <th className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
                            Date
                        </th>

                        <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-600">
                            Attachment
                        </th>

                        <th className="px-6 py-3 text-center text-xs font-semibold uppercase tracking-wider text-gray-600">
                            Priority
                        </th>
                    </tr>
                </thead>

                {/* Body */}
                <tbody className="bg-white divide-y divide-gray-100">

                    {emails.map((email) => (

                        <tr
                            key={email.id}
                            className="hover:bg-gray-50 transition-colors"
                        >
                            {/* Subject */}
                            <td className="px-6 py-4">
                                <div className="font-medium text-gray-900">
                                    {email.subject || "(No Subject)"}
                                </div>
                            </td>

                            {/* From */}
                            <td className="px-6 py-4 text-sm text-gray-700">
                                {email.from}
                            </td>

                            {/* Date */}
                            <td className="px-6 py-4 text-sm text-gray-500 whitespace-nowrap">
                                {new Date(email.date).toLocaleString()}
                            </td>

                            {/* Attachment */}
                            <td className="px-6 py-4 text-center">
                                {email.hasAttachment ? (
                                    <Paperclip
                                        size={18}
                                        className="inline text-indigo-600"
                                    />
                                ) : (
                                    <span className="text-gray-300">—</span>
                                )}
                            </td>

                            {/* Priority */}
                            <td className="px-6 py-4 text-center">

                                {email.priorityLabel ? (

                                    <span
                                        className={`inline-flex px-3 py-1 rounded-full text-xs font-semibold
                                        ${email.priorityLabel === "High"
                                                ? "bg-red-100 text-red-700"

                                                : email.priorityLabel === "Medium"
                                                    ? "bg-yellow-100 text-yellow-700"

                                                    : "bg-green-100 text-green-700"
                                            }`}
                                    >
                                        {email.priorityLabel}
                                    </span>

                                ) : (

                                    <span className="text-gray-400">
                                        —
                                    </span>

                                )}

                            </td>

                        </tr>

                    ))}

                </tbody>
            </table>
        </div>
    );
}