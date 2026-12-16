"use client";

import { useUsername } from "@/hooks/use-username";
import { client } from "@/lib/client";
import { useRealtime } from "@/lib/realtime-client";
import { useMutation, useQuery } from "@tanstack/react-query";
import { format } from "date-fns";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as string;

  const router = useRouter();
  const [copyStatus, setCopyStatus] = useState("COPY");
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const { username } = useUsername();

  const { data: messages, refetch } = useQuery({
    queryKey: ["messages", roomId],
    queryFn: async () => {
      const res = await client.messages.get({ query: { roomId } });
      return res.data;
    },
  });

  const { data: ttlData } = useQuery({
    queryKey: ["ttl", roomId],
    queryFn: async () => {
      const res = await client.room.ttl.get({ query: { roomId } });
      return res.data;
    },
  });

  useEffect(() => {
    if (ttlData?.ttl !== undefined) {
      setTimeRemaining(ttlData.ttl);
    }
  }, [ttlData]);

  useEffect(() => {
    if (timeRemaining === null || timeRemaining < 0) return;

    if (timeRemaining === 0) {
      router.push("/?destroyed=true");
      return;
    }

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev === null || prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timeRemaining, router]);

  const { mutate: sendMessage, isPending } = useMutation({
    mutationFn: async ({ text }: { text: string }) => {
      await client.messages.post(
        { sender: username, text },
        { query: { roomId } },
      );
      setInput("");
    },
  });

  const { mutate: destroyRoom } = useMutation({
    mutationFn: async () => {
      await client.room.delete(null, { query: { roomId } });
    },
  });

  useRealtime({
    channels: [roomId],
    events: ["chat.message", "chat.destroy"],
    onData: ({ event }) => {
      if (event === "chat.message") {
        refetch();
      }
      if (event === "chat.destroy") {
        router.push("/?destroyed=true");
      }
    },
  });

  const formatTimeRemainig = (secends: number) => {
    const min = Math.floor(secends / 60);
    const secs = secends % 60;
    return `${min}:${secs.toString().padStart(2, "0")}`;
  };

  const copyLink = () => {
    const url = window.location.href;
    navigator.clipboard.writeText(url);
    setCopyStatus("COPIED!");
    setTimeout(() => {
      setCopyStatus("COPY");
    }, 2000);
  };

  return (
    <main className="flex flex-col h-dvh min-h-0 overflow-hidden w-full">
      <header className="shrink-0 border-b border-zinc-800 p-3 sm:p-4 flex flex-wrap items-center justify-between gap-3 bg-zinc-900/30">
        <div className="flex items-center gap-3 sm:gap-4 min-w-0">
          <div className="flex flex-col min-w-0">
            <span className="text-[10px] sm:text-xs text-zinc-500 uppercase">
              Room ID
            </span>

            <div className="flex items-center gap-2 min-w-0">
              <span className="font-bold text-green-500 text-sm sm:text-base truncate">
                {roomId}
              </span>

              <button
                onClick={copyLink}
                className="shrink-0 text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-1 rounded text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
              >
                {copyStatus}
              </button>
            </div>
          </div>

          <div className="h-8 w-px bg-zinc-800 shrink-0"></div>

          <div className="flex flex-col shrink-0">
            <span className="text-[10px] sm:text-xs text-zinc-500 uppercase">
              self_distruct
            </span>

            <span
              className={`text-sm font-bold flex items-center gap-2 ${
                timeRemaining !== null && timeRemaining < 60
                  ? "text-red-600"
                  : "text-amber-500"
              }`}
            >
              {timeRemaining !== null
                ? formatTimeRemainig(timeRemaining)
                : "--:--"}
            </span>
          </div>
        </div>

        <button
          onClick={() => {
            destroyRoom();
          }}
          className="shrink-0 text-xs sm:text-sm bg-zinc-800 hover:bg-red-600 px-3 py-2 rounded text-zinc-400 hover:text-white transition-all font-bold group flex items-center gap-2 cursor-pointer"
        >
          <span className="group-hover:animate-pulse">💣</span>
          DESTROY NOW
        </button>
      </header>

      <div className="flex-1 min-h-0 overflow-y-auto space-y-4 p-3 sm:p-4 scrollbar-thin">
        {messages?.messages.length === 0 && (
          <div className="flex items-center justify-center h-full text-z">
            <p className="text-xs sm:text-sm text-zinc-600 font-mono text-center">
              No messages yet, start the converstation.
            </p>
          </div>
        )}

        {messages?.messages.map((msg) => (
          <div className="flex items-start flex-col" key={msg.id}>
            <div className="max-w-[90%] sm:max-w-[80%] min-w-0">
              <div className="flex flex-wrap items-baseline gap-2 sm:gap-3 mb-1">
                <span
                  className={`text-xs font-bold ${
                    msg.sender === username ? "text-green-500" : "text-blue-500"
                  }`}
                >
                  {msg.sender === username ? "YOU" : msg.sender}
                </span>

                <span className="text-[10px] text-zinc-600">
                  {format(msg.timeStamp, "HH:mm")}
                </span>
              </div>

              <p className="text-sm text-zinc-300 leading-relaxed break-all">
                {msg.text}
              </p>
            </div>
          </div>
        ))}
      </div>

      <div className="shrink-0 p-3 sm:p-4 border-t border-zinc-800 bg-zinc-900/30">
        <div className="flex gap-2 sm:gap-4">
          <div className="flex-1 min-w-0 relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 animate-pulse">
              {">"}
            </span>

            <input
              ref={inputRef}
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && input.trim()) {
                  sendMessage({ text: input });
                  inputRef.current?.focus();
                }
              }}
              placeholder="Type message..."
              autoFocus
              type="text"
              className="w-full min-w-0 bg-black border border-zinc-800 focus:border-zinc-700 focus:outline-none transition-colors text-zinc-100 placeholder:text-zinc-700 text-sm py-3 pl-8 pr-3 sm:pr-4"
            />
          </div>

          <button
            disabled={!input.trim() || isPending}
            className="shrink-0 bg-zinc-800 text-zinc-400 px-4 sm:px-6 text-sm font-bold hover:text-zinc-200 transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            onClick={() => {
              sendMessage({ text: input });
              inputRef.current?.focus();
            }}
          >
            SEND
          </button>
        </div>
      </div>
    </main>
  );
}
