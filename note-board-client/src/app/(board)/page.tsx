"use client";
import NoteListBoard from "@/components/NoteListBoard";
// import NoteSkeleton from "@/components/NoteSkeleton";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/useAuth";

export default function Home() {
  const { loading } = useAuth();

  return (
    <>
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        {loading ? (
          <Skeleton className="aspect-video w-full mx-4" />
        ) : (
          <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
            <NoteListBoard />
          </main>
        )}
      </div>
    </>
  );
}
