"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, RefreshCw, AlertCircle } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const router = useRouter();

  useEffect(() => {
    console.error("Application error:", error);
  }, [error]);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-destructive/5 px-4 py-12">

      <div className="absolute -left-32 -top-32 h-64 w-64 animate-pulse rounded-full bg-destructive/10 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 h-64 w-64 animate-pulse rounded-full bg-destructive/10 blur-3xl" style={{ animationDelay: "1s" }} />
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-destructive/5 blur-2xl" />

      <div className="relative z-10 mb-8 animate-float">
        <div className="relative">
          <div className="absolute inset-0 animate-ping rounded-full bg-destructive/30 blur-md" />
          <div className="relative rounded-full bg-destructive/20 p-6 backdrop-blur-sm">
            <AlertCircle className="h-16 w-16 animate-spin-slow text-destructive" />
          </div>
        </div>
      </div>

      <div className="relative z-10 text-center">
        <h1 className="bg-gradient-to-r from-destructive via-destructive/80 to-destructive/60 bg-clip-text text-7xl font-black text-transparent drop-shadow-2xl md:text-8xl">
          Oops!
        </h1>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight">
          Something went wrong
        </h2>
        <p className="mx-auto mt-2 max-w-md text-muted-foreground">
          {error.message || "An unexpected error has occurred. Please try again."}
        </p>
      </div>

      <div className="relative z-10 mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Button
          onClick={reset}
          size="lg"
          className="min-w-[160px]"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Try again
        </Button>
        <Button variant="outline" size="lg" className="min-w-[160px]">
          <Link href="/">
            <Home className="mr-2 h-4 w-4" />
            Go home
          </Link>
        </Button>
      </div>

      <p className="relative z-10 mt-8 text-sm text-muted-foreground">
        If the problem persists, please{" "}
        <Link
          href="/contact"
          className="font-medium text-primary underline-offset-4 hover:underline"
        >
          contact support
        </Link>
        .
      </p>
      <details className="relative z-10 mt-6 max-w-lg text-left text-xs text-muted-foreground">
        <summary className="cursor-pointer">Technical details</summary>
        <pre className="mt-2 overflow-auto rounded-md bg-muted p-2">
          {error.stack || error.message}
        </pre>
      </details>
    </div>
  );
}