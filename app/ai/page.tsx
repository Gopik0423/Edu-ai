"use client";

import { useState, useEffect, useRef } from "react";

interface Message {
    role: "user" | "assistant";
    content: string;
    audioUrl?: string;
}

interface Chat {
    id: string;
    title: string;
    messages: Message[];
}

interface Project {
    id: string;
    name: string;
    chats: Chat[];
}

export default function AIMentorPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
    const [activeChatId, setActiveChatId] = useState<string | null>(null);
    const [input, setInput] = useState("");
    const [recording, setRecording] = useState(false);
    const mediaRecorderRef = useRef<MediaRecorder | null>(null);
    const audioChunks = useRef<Blob[]>([]);

    // Load saved data
    useEffect(() => {
        const saved = localStorage.getItem("aiProjects");
        if (saved) {
            const parsed = JSON.parse(saved);
            setProjects(parsed);
            if (parsed.length > 0) {
                setActiveProjectId(parsed[0].id);
                if (parsed[0].chats.length > 0)
                    setActiveChatId(parsed[0].chats[0].id);
            }
        } else {
            createProject("General");
        }
    }, []);

    useEffect(() => {
        localStorage.setItem("aiProjects", JSON.stringify(projects));
    }, [projects]);

    const createProject = (name: string) => {
        const newProject: Project = {
            id: Date.now().toString(),
            name,
            chats: [],
        };
        setProjects((prev) => [...prev, newProject]);
        setActiveProjectId(newProject.id);
    };

    const createChat = () => {
        if (!activeProjectId) return;

        const newChat: Chat = {
            id: Date.now().toString(),
            title: "New Chat",
            messages: [],
        };

        setProjects((prev) =>
            prev.map((p) =>
                p.id === activeProjectId
                    ? { ...p, chats: [newChat, ...p.chats] }
                    : p
            )
        );

        setActiveChatId(newChat.id);
    };

    const activeProject = projects.find(
        (p) => p.id === activeProjectId
    );

    const activeChat = activeProject?.chats.find(
        (c) => c.id === activeChatId
    );

    const sendMessage = () => {
        if (!input.trim() || !activeProjectId || !activeChatId) return;

        setProjects((prev) =>
            prev.map((p) =>
                p.id === activeProjectId
                    ? {
                        ...p,
                        chats: p.chats.map((c) =>
                            c.id === activeChatId
                                ? {
                                    ...c,
                                    title:
                                        c.messages.length === 0
                                            ? input.slice(0, 20)
                                            : c.title,
                                    messages: [
                                        ...c.messages,
                                        { role: "user", content: input },
                                        {
                                            role: "assistant",
                                            content:
                                                "This is a demo AI response. Connect OpenAI API for real answers.",
                                        },
                                    ],
                                }
                                : c
                        ),
                    }
                    : p
            )
        );

        setInput("");
    };

    // Voice Recording
    const startRecording = async () => {
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: true,
        });

        const recorder = new MediaRecorder(stream);
        mediaRecorderRef.current = recorder;

        recorder.ondataavailable = (event) => {
            audioChunks.current.push(event.data);
        };

        recorder.onstop = () => {
            const blob = new Blob(audioChunks.current, {
                type: "audio/webm",
            });
            const url = URL.createObjectURL(blob);

            if (!activeProjectId || !activeChatId) return;

            setProjects((prev) =>
                prev.map((p) =>
                    p.id === activeProjectId
                        ? {
                            ...p,
                            chats: p.chats.map((c) =>
                                c.id === activeChatId
                                    ? {
                                        ...c,
                                        messages: [
                                            ...c.messages,
                                            {
                                                role: "user",
                                                content: "Voice Message",
                                                audioUrl: url,
                                            },
                                        ],
                                    }
                                    : c
                            ),
                        }
                        : p
                )
            );

            audioChunks.current = [];
        };

        recorder.start();
        setRecording(true);
    };

    const stopRecording = () => {
        mediaRecorderRef.current?.stop();
        setRecording(false);
    };

    return (
        <div className="flex h-screen bg-gray-100">

            {/* SIDEBAR */}
            <div className="w-72 bg-white border-r border-gray-200 flex flex-col">

                <div className="p-4 space-y-3 border-b">
                    <button
                        onClick={() =>
                            createProject(prompt("Project name") || "Untitled")
                        }
                        className="w-full bg-indigo-600 text-white py-2 rounded-md font-medium hover:bg-indigo-700"
                    >
                        + New Project
                    </button>

                    <button
                        onClick={createChat}
                        className="w-full bg-gray-200 text-gray-900 py-2 rounded-md hover:bg-gray-300"
                    >
                        + New Chat
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-3 space-y-4">
                    {projects.map((project) => (
                        <div key={project.id}>
                            <div className="font-semibold text-gray-700 text-sm mb-2">
                                📁 {project.name}
                            </div>

                            {project.chats.map((chat) => (
                                <div
                                    key={chat.id}
                                    onClick={() => {
                                        setActiveProjectId(project.id);
                                        setActiveChatId(chat.id);
                                    }}
                                    className="px-3 py-2 rounded-md text-sm cursor-pointer hover:bg-gray-100 text-gray-800"
                                >
                                    {chat.title}
                                </div>
                            ))}
                        </div>
                    ))}
                </div>
            </div>

            {/* CHAT AREA */}
            <div className="flex-1 flex flex-col bg-gray-50">

                <div className="flex-1 overflow-y-auto p-8 space-y-6 max-w-4xl mx-auto w-full">
                    {activeChat?.messages.map((msg, i) => (
                        <div
                            key={i}
                            className={`flex ${msg.role === "user"
                                ? "justify-end"
                                : "justify-start"
                                }`}
                        >
                            <div
                                className={`max-w-xl px-5 py-4 rounded-lg shadow-sm text-sm ${msg.role === "user"
                                    ? "bg-indigo-600 text-white"
                                    : "bg-white border border-gray-200 text-gray-900"
                                    }`}
                            >
                                {msg.content}

                                {msg.audioUrl && (
                                    <audio
                                        controls
                                        src={msg.audioUrl}
                                        className="mt-3 w-full"
                                    />
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {activeChatId && (
                    <div className="border-t bg-white p-4">
                        <div className="max-w-4xl mx-auto flex gap-3">

                            <input
                                value={input}
                                onChange={(e) =>
                                    setInput(e.target.value)
                                }
                                onKeyDown={(e) =>
                                    e.key === "Enter" && sendMessage()
                                }
                                placeholder="Ask your question..."
                                className="flex-1 border border-gray-300 rounded-md px-4 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                            />

                            <button
                                onClick={sendMessage}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md font-medium hover:bg-indigo-700"
                            >
                                Send
                            </button>

                            {!recording ? (
                                <button
                                    onClick={startRecording}
                                    className="bg-gray-200 px-4 py-2 rounded-md hover:bg-gray-300"
                                >
                                    🎤
                                </button>
                            ) : (
                                <button
                                    onClick={stopRecording}
                                    className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600"
                                >
                                    Stop
                                </button>
                            )}

                        </div>
                    </div>
                )}
            </div>
        </div>
    );
} 