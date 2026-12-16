"use client";
import { useUsername } from "@/hooks/use-username";
import { client } from "@/lib/client";
import { useMutation } from "@tanstack/react-query";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";

export default function Home() {
  return (
    <Suspense>
      <Lobby />
    </Suspense>
  );
}

function Lobby() {
  const router = useRouter();
  const { username } = useUsername();
  const searchParams = useSearchParams();
  const wasDestroued = searchParams.get("destroyed") === "true";
  const error = searchParams.get("error");
  const { mutate: createRoom } = useMutation({
    mutationFn: async () => {
      const res = await client.room.create.post();
      if (res.status === 200) {
        router.push(`/room/${res.data?.roomId}`);
      }
    },
  });
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-2">
          <h1 className="text-2xl font-bold text-green-500">
            {">"}privite_chat
          </h1>
          <p className="text-zinc-500 text-sm">
            A privite ,self-detructing chat toom.
          </p>
        </div>
        <div className="border border-zinc-800 bg-zinc-900/50 p-6 backdrop-blur-md">
          <div className="space-y-5">
            <div className="space-y-2">
              {wasDestroued && (
                <div className="text-center bg-red-950/50 border border-red-900 p-4">
                  <p className="text-red-500 text-sm font-bold">
                    ROOM DESTROYED
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    All Messages were permanently deleted.
                  </p>
                </div>
              )}
              {error === "room-not-found" && (
                <div className="text-center bg-red-950/50 border border-red-900 p-4">
                  <p className="text-red-500 text-sm font-bold">
                    ROOM NOT FOUND
                  </p>
                  <p className="mt-1 text-xs text-zinc-500">
                    this room may have expired or never existed
                  </p>
                </div>
              )}
              {error === "room-full" && (
                <div className="text-center bg-red-950/50 border border-red-900 p-4">
                  <p className="text-red-500 text-sm font-bold">ROOM FULL</p>
                  <p className="mt-1 text-xs text-zinc-500">
                    this room is at maximum capacity
                  </p>
                </div>
              )}
              <label className="flex items-center text-zinc-500">
                Your Identity
              </label>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-zinc-950 border-zinc-800 p-3 text-sm text-zinc-400 font-mono">
                  {username}
                </div>
              </div>
            </div>
            <button
              onClick={() => createRoom()}
              className="w-full bg-zinc-100 p-3 text-sm font-bold hover:bg-zinc-50 text-black transition-colors mt-2 cursor-pointer disabled:opacity-50 "
            >
              CREATE SECURE ROOM
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
