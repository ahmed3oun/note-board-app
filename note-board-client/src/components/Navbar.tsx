'use client'
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { LogOutIcon, Menu } from 'lucide-react';
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Skeleton } from "./ui/skeleton";
import { useState } from "react";
import { SheetTrigger, Sheet, SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";

export default function NavBar() {
    const { user, loading } = useAuth();

    return (
        <>
            <div className="border-b border-gray-100">
                {
                    loading ? (
                        <div className="container mx-auto flex max-w-xl items-center justify-end p-4 md:justify-between md:px-6">
                            <nav className="hidden items-center space-x-4 text-sm md:flex">
                                <Skeleton className="h-7 w-12" />
                            </nav>
                            <div className="hidden items-center space-x-4 md:flex">
                                <div className="flex gap-2 items-center">
                                    <Skeleton className="h-8 w-8 rounded-full" />
                                    <Skeleton className="h-8 w-12" />
                                </div>
                                <Skeleton className="h-8 w-9" />
                            </div>
                        </div>
                    ) : (
                        user ? (
                            <AuthenticatedNavBar />
                        ) : (
                            <NotAuthenticatedNavBar />
                        )
                    )
                }
            </div>
        </>
    );
}

const NotAuthenticatedNavBar = () => {
    const [open, setOpen] = useState(false);
    return (
        <>
            {/* Mobile Navbar */}
            <div className="max-md:hidden container mx-auto flex max-w-xl items-center justify-end p-4 md:justify-between md:px-6">
                <nav className="hidden items-center space-x-4 text-sm md:flex">

                </nav>
                <div className="hidden items-center space-x-4 md:flex">
                    <Link
                        className="cursor-pointer rounded-md border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                        href="/signin">
                        Login
                    </Link>
                    <Link
                        className="cursor-pointer rounded-md border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                        href="/signup">
                        Sign Up
                    </Link>
                </div>
            </div>
            {/* Mobile */}
            <div className="md:hidden">
                <Sheet open={open} onOpenChange={setOpen} >
                    <SheetTrigger>
                        <Menu className="cursor-pointer mx-3 my-4 m-2 h-5 w-5 md:hidden" />
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetHeader>
                            <SheetTitle>Menu</SheetTitle>
                        </SheetHeader>
                        <div className="mt-6 flex flex-col space-y-6">
                            <Link
                                className="cursor-pointer rounded-md border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                                href="/signup">
                                Sign Up
                            </Link>
                            <Link
                                className="cursor-pointer rounded-md border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                                href="/signin">
                                Login
                            </Link>
                            {/* <div className="border-t pt-4">
                                <div className="flex items-center gap-2 px-4 py-2">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage
                                            src="https://github.com/shadcn.png"
                                            alt={user?.fullname}
                                        />
                                    </Avatar>
                                    <Label className="text-sm font-medium">{user?.fullname}</Label>
                                </div>
                                <Button
                                    variant="ghost"
                                    className="mt-2 w-full justify-start px-4 text-red-600 hover:bg-red-50 hover:text-red-700"
                                    onClick={() => {
                                        terminateSession();
                                        setOpen(false);
                                    }}
                                >
                                    <LogOutIcon className="mr-2 h-4 w-4" />
                                    Log Out
                                </Button>
                            </div> */}
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
}

const AuthenticatedNavBar = () => {
    const { logout, user } = useAuth()
    const [open, setOpen] = useState(false);
    const router = useRouter()
    const terminateSession = async () => {
        logout()
        toast.success('Logged Out successfully!', { position: "bottom-center" })
        window.localStorage.clear()
        router.replace('/signin');
        setTimeout(() => {
            window.location.reload()
        }, 300);
    }
    return (
        <>
            {/* Web Nav bar */}
            <div className="container max-md:hidden mx-auto flex max-w-xl items-center justify-end p-4 md:justify-between md:px-6">
                <nav className="hidden items-center space-x-4 text-sm md:flex">
                    <Link
                        className="text-gray-900 hover:text-gray-500"
                        href='/'
                    >
                        Home
                    </Link>
                </nav>
                <div className="hidden items-center space-x-4 md:flex">
                    <div className="flex gap-2">
                        <Avatar>
                            <AvatarImage
                                src="https://github.com/shadcn.png"
                                alt="@shadcn"
                                className="grayscale"
                            />
                            {/* <AvatarFallback>CN</AvatarFallback> */}
                        </Avatar>

                        <Label htmlFor="terms">{user?.fullname}</Label>
                    </div>
                    <Button
                        className="cursor-pointer rounded-md border px-4 py-1.5 text-sm font-medium transition-colors hover:bg-black hover:text-white"
                        onClick={terminateSession}
                    >
                        Log Out
                        <LogOutIcon className="ms-0.5" />
                    </Button>
                </div>
            </div>
            {/* Mobile */}
            <div className="md:hidden">
                <Sheet open={open} onOpenChange={setOpen} >
                    <SheetTrigger>
                        {/* <Button variant="ghost" size="icon" className="md:hidden"> */}
                        <Menu className="cursor-pointer mx-3 my-4 m-2 h-5 w-5 md:hidden" />
                        {/* </Button> */}
                    </SheetTrigger>
                    <SheetContent side="left">
                        <SheetHeader>
                            <SheetTitle>Menu</SheetTitle>
                        </SheetHeader>
                        <div className="mt-6 flex flex-col space-y-6">
                            <Link
                                href="/"
                                onClick={() => setOpen(false)}
                                className="rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-100"
                            >
                                Home
                            </Link>
                            <div className="border-t pt-4">
                                <div className="flex items-center gap-2 px-4 py-2">
                                    <Avatar className="h-8 w-8">
                                        <AvatarImage
                                            src="https://github.com/shadcn.png"
                                            alt={user?.fullname}
                                        />
                                    </Avatar>
                                    <Label className="text-sm font-medium">{user?.fullname}</Label>
                                </div>
                                <Button
                                    variant="ghost"
                                    className="mt-2 w-full justify-start px-4 text-red-600 hover:bg-red-50 hover:text-red-700"
                                    onClick={() => {
                                        terminateSession();
                                        setOpen(false);
                                    }}
                                >
                                    <LogOutIcon className="mr-2 h-4 w-4" />
                                    Log Out
                                </Button>
                            </div>
                        </div>
                    </SheetContent>
                </Sheet>
            </div>
        </>
    );
}
