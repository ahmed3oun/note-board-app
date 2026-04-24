// import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft, ShieldAlert } from "lucide-react";
import { Metadata } from "next";


export const metadata: Metadata = {
    title: "Not Found"
};

export default function NotFound() {
    // const router = useRouter();

    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-background via-background to-primary/5 px-4 py-12">

            <div className="absolute -left-32 -top-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-64 w-64 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/5 blur-2xl" />

            <div className="relative z-10 w-full max-w-lg text-center">

                <div className="relative mb-8">
                    <h1 className="text-[12rem] font-black leading-none tracking-tighter text-primary/10 md:text-[15rem]">
                        404
                    </h1>
                    <div className="absolute inset-0 flex items-center justify-center">
                        <span className="bg-gradient-to-r from-primary via-primary/80 to-primary/60 bg-clip-text text-[8rem] font-black text-transparent drop-shadow-2xl md:text-[10rem]">
                            404
                        </span>
                    </div>
                </div>

                <div className="mb-6 flex justify-center">
                    <div className="rounded-full bg-destructive/10 p-4">
                        <ShieldAlert className="h-12 w-12 text-destructive" />
                    </div>
                </div>

                <div className="space-y-3">
                    <h2 className="text-3xl font-semibold tracking-tight">
                        Page not found
                    </h2>
                    <p className="mx-auto max-w-md text-muted-foreground">
                        Oops! The page you're looking for doesn't exist, has been moved, or
                        is temporarily unavailable.
                    </p>
                </div>


                <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <Button size="lg" className="min-w-[160px]">
                        <Link href="/">
                            <Home className="mr-2 h-4 w-4" />
                            Go home
                        </Link>
                    </Button>
                </div>


                <p className="mt-8 text-sm text-muted-foreground">
                    If you believe this is an error, please{" "}
                    <Link
                        href="/contact"
                        className="font-medium text-primary underline-offset-4 hover:underline"
                    >
                        contact support
                    </Link>
                    .
                </p>
            </div>

            {/* Footer note */}
            <div className="absolute bottom-4 left-0 right-0 text-center text-xs text-muted-foreground">
                Error 404 • Page Not Found
            </div>
        </div>
    );
}