import { useState } from "react";
import {
    Bot,
    Send,
    Sparkles,
    Loader2,
} from "lucide-react";

interface Message {
    role: "user" | "assistant";
    content: string;
}

export default function AIChatPanel() {
    const [input, setInput] = useState("");

    const [loading, setLoading] = useState(false);

    const [messages, setMessages] = useState<Message[]>([
        {
            role: "assistant",
            content:
                "👋 Hi! I'm your Email Copilot.\n\nAsk me anything about your inbox.",
        },
    ]);

    const suggestions = [
        "Summarize today's emails",
        "Show unread emails",
        "Any interview emails?",
        "Any invoices today?",
    ];

    const sendMessage = async (text?: string) => {
        const question = (text ?? input).trim();

        if (!question) return;

        const userMessage: Message = {
            role: "user",
            content: question,
        };

        setMessages((prev) => [...prev, userMessage]);

        setInput("");

        setLoading(true);

        // Placeholder until backend is connected
        setTimeout(() => {
            setMessages((prev) => [
                ...prev,
                {
                    role: "assistant",
                    content:
                        "🚀 AI integration coming soon.\n\nNext step: Connect this panel to your Node.js API, MCP Server, and LLM.",
                },
            ]);

            setLoading(false);
        }, 800);
    };

    return (
        <div className="bg-white rounded-xl shadow-lg h-full flex flex-col">
            {/* Header */}
            <div className="border-b p-5 flex items-center gap-3">
                <div className="bg-blue-600 p-2 rounded-lg text-white">
                    <Bot size={22} />
                </div>

                <div>
                    <h2 className="font-bold text-lg">
                        AI Email Copilot
                    </h2>

                    <p className="text-sm text-gray-500">
                        Powered by MCP + LLM
                    </p>
                </div>
            </div>

            {/* Suggestions */}
            <div className="p-4 border-b">
                <p className="font-semibold mb-3 flex items-center gap-2">
                    <Sparkles size={18} />
                    Suggested Questions
                </p>

                <div className="flex flex-wrap gap-2">
                    {suggestions.map((item) => (
                        <button
                            key={item}
                            onClick={() => sendMessage(item)}
                            className="text-sm bg-blue-100 hover:bg-blue-200 text-blue-700 px-3 py-2 rounded-full transition"
                        >
                            {item}
                        </button>
                    ))}
                </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`max-w-[90%] rounded-xl px-4 py-3 ${message.role === "user"
                                ? "ml-auto bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-800"
                            }`}
                    >
                        <p className="whitespace-pre-line">
                            {message.content}
                        </p>
                    </div>
                ))}

                {loading && (
                    <div className="flex items-center gap-2 text-gray-500">
                        <Loader2
                            className="animate-spin"
                            size={18}
                        />
                        Thinking...
                    </div>
                )}
            </div>

            {/* Input */}
            <div className="border-t p-4">
                <div className="flex gap-3">
                    <input
                        className="flex-1 border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Ask about your emails..."
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) =>
                            e.key === "Enter" && sendMessage()
                        }
                    />

                    <button
                        onClick={() => sendMessage()}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg transition"
                    >
                        <Send size={20} />
                    </button>
                </div>
            </div>
        </div>
    );
}