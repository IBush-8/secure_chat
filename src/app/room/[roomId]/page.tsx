"use client";

import { useParams } from "next/navigation";
import { useRef, useState } from "react";

export default function RoomPage() {
  const params = useParams();
  const roomId = params.roomId as String;

  const [copyStatus, setCopyStatus] = useState("COPY");
  const [timeRemaining, setTimeRemaining] = useState<number | null>(null);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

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
    <main className="flex flex-col h-screen max-h-screen overflow-hidden">
      <header className="border-b border-zinc-800 p-4 flex items-center justify-between bg-zinc-900/30">
        <div className="flex items-center gap-4">
          <div className="flex flex-col">
            <span className="text-xs text-zinc-500 uppercase">Room ID</span>
            <div className="flex items-center gap-2">
              <span className="font-bold text-green-500">{roomId}</span>
              <button
                onClick={copyLink}
                className="text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-0.5 rounded
               text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer disabled:cursor-not-allowed"
              >
                {copyStatus}
              </button>
            </div>
          </div>
          <div className="h-8 w-px bg-zinc-800"></div>
          <div className="flex flex-col">
            <span className="text-xs text-zinc-500 uppercase">
              self_distruct
            </span>
            <span
              className={`text-sm font-bold flex items-center gap-2 ${timeRemaining !== null && timeRemaining < 60 ? "text-red-600" : "text-amber-500"}`}
            >
              {timeRemaining !== null
                ? formatTimeRemainig(timeRemaining)
                : "--:--"}
            </span>
          </div>
        </div>

        <button
          className="text-sm bg-zinc-800 hover:bg-red-600 px-3 py-1.5 rounded text-zinc-400 hover:text-white transition-all font-bold group flex items-center gap-2 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed "
        >
          <span className="group-hover:animate-pulse">💣</span>
          DESTROY NOW
        </button>
      </header>
      <div className="flex-1 overflow-y-auto space-y-4 p-4 scrollbar-thin"></div>

      <div className="p-4 border-t border-bs-zinc-800 bg-zinc-900/30">
        <div className="flex gap-4">
          <div className="flex-1 relative group">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-green-500 animate-pulse">
              {">"}
            </span>
            <input
              value={input}
              onChange={(e) => {
                setInput(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && input.trim()) {
                  // TODO:SEND MESSAGE
                  inputRef.current?.focus();
                }
              }}
              placeholder="Type message..."
              autoFocus
              type="text"
              className="w-full bg-black border border-zinc-800 focus:border-zinc-700 focus:outline-none transition-colors text-zinc-100 placeholder:text-zinc-700 text-sm py-3 pl-8 pr-4 "
            />
          </div>
          <button
            className="bg-zinc-800 text-zinc-400 px-6 text-sm font-bold hover:text-zinc-200 transition-all disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
          >
            SEND
          </button>
        </div>
      </div>
    </main>
  );
}
