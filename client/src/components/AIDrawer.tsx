import {
    Bot,
    X,
    Send,
    Sparkles,
    Loader2,
} from "lucide-react";
import { useState } from "react";
import axios from "axios";

interface Props {
    open: boolean;
    onClose: () => void;
    onAction?: (action: any) => void;
    onEmails?: (emails: any[]) => void;
}

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function AIDrawer({
    open,
    onClose,
    onAction,
    onEmails,
}: Props) {
    const [input, setInput] = useState("");
    const [loading, setLoading] = useState(false);

    const [resultEmails, setResultEmails] = useState<any[]>([]);

    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content:
                "👋 Hi! I'm your AI Email Copilot. Ask me anything about your inbox.",
        },
    ]);

    const suggestions = [
        "Summarize today's emails",
        "Show unread emails",
        "Show job emails",
        "Show priority emails",
        "Show meeting emails",
        "Show promotions",
        "Show social emails",
        "Show attachment emails",
    ];

    const sendMessage = async (text?: string) => {
        const message = (text ?? input).trim();

        if (!message) return;

        setMessages((prev) => [
            ...prev,
            {
                role: "user",
                content: message,
            },
        ]);

        setInput("");
        setLoading(true);

        try {
            const res = await axios.post(
                "http://localhost:5000/api/ai/chat",
                {
                    message,
                }
            );

            const {
                reply,
                emails,
                actions,
                insights,
            } = res.data;

            // Update drawer results
            setResultEmails(emails || []);

            // Update dashboard table
            onEmails?.(emails || []);

            // Execute dashboard actions
            actions?.forEach((action: any) => {
                onAction?.(action);
            });

            // Update dashboard insights
            if (insights) {
                onAction?.({
                    type: "INSIGHT",
                    value: insights,
                });
            }

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content: reply,
                },
            ]);
        } catch (error) {
            console.error(error);

            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content:
                        "❌ Error connecting to AI service.",
                },
            ]);
        }

        setLoading(false);
    };

    if (!open) return null;

    return (
        <>
            {/* Overlay */}
            <div
                onClick={onClose}
                className="fixed inset-0 bg-black/40 z-40"
            />

            {/* Drawer */}
            <div className="fixed top-0 right-0 h-screen w-[420px] bg-white shadow-2xl z-50 flex flex-col">

                {/* Header */}
                <div className="border-b p-5 flex items-center justify-between">

                    <div className="flex items-center gap-3">

                        <div className="bg-blue-600 text-white p-2 rounded-lg">
                            <Bot size={22} />
                        </div>

                        <div>
                            <h2 className="font-bold text-xl">
                                AI Email Copilot
                            </h2>

                            <p className="text-sm text-gray-500">
                                Powered by Express API
                            </p>
                        </div>

                    </div>

                    <button
                        onClick={onClose}
                        className="hover:bg-gray-100 p-2 rounded-lg"
                    >
                        <X />
                    </button>

                </div>

                {/* Suggestions */}
                <div className="p-4 border-b">

                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles size={16} />
                        <span className="font-semibold">
                            Suggestions
                        </span>
                    </div>

                    <div className="flex flex-wrap gap-2">

                        {suggestions.map((suggestion) => (
                            <button
                                key={suggestion}
                                onClick={() => sendMessage(suggestion)}
                                className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-1 rounded-full"
                            >
                                {suggestion}
                            </button>
                        ))}

                    </div>

                </div>

                {/* Chat */}
                <div className="flex-1 overflow-y-auto p-4 space-y-3">

                    {messages.map((msg, index) => (
                        <div
                            key={index}
                            className={`max-w-[85%] px-4 py-3 rounded-xl whitespace-pre-line ${msg.role === "user"
                                    ? "ml-auto bg-blue-600 text-white"
                                    : "bg-gray-100 text-gray-800"
                                }`}
                        >
                            {msg.content}
                        </div>
                    ))}

                    {loading && (
                        <div className="flex items-center gap-2 text-gray-500">
                            <Loader2
                                className="animate-spin"
                                size={16}
                            />
                            Thinking...
                        </div>
                    )}

                    {/* Matching Emails */}
                    {resultEmails.length > 0 && (
                        <div className="border-t pt-4 mt-4">

                            <h3 className="font-semibold mb-3">
                                Matching Emails
                            </h3>

                            <div className="space-y-3">

                                {resultEmails.map((email) => (
                                    <div
                                        key={email.id}
                                        className="bg-white border rounded-xl p-4 shadow-sm hover:shadow-md transition"
                                    >
                                        <h4 className="font-semibold">
                                            📧 {email.subject}
                                        </h4>

                                        <p className="text-sm text-blue-600 mt-1">
                                            {email.from}
                                        </p>

                                        <p className="text-xs text-gray-400 mt-2">
                                            {email.date}
                                        </p>

                                        {email.priorityLabel && (
                                            <span
                                                className={`inline-block mt-2 px-3 py-1 rounded-full text-xs font-semibold ${email.priorityLabel === "High"
                                                        ? "bg-red-100 text-red-700"
                                                        : email.priorityLabel === "Medium"
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : "bg-green-100 text-green-700"
                                                    }`}
                                            >
                                                {email.priorityLabel}
                                            </span>
                                        )}
                                    </div>
                                ))}

                            </div>

                        </div>
                    )}

                </div>

                {/* Footer */}
                <div className="border-t p-4 flex gap-2">

                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) =>
                            e.key === "Enter" && sendMessage()
                        }
                        placeholder="Ask anything..."
                        className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                    <button
                        onClick={() => sendMessage()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 rounded-lg"
                    >
                        <Send size={18} />
                    </button>

                </div>

            </div>
        </>
    );
}