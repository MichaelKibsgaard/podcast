"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Home, Settings, LogOut, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function Nav() {
    const pathname = usePathname();
    const router = useRouter();
    const supabase = createClient();

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push("/login");
    };

    return (
        <nav className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-2xl px-4">
            <div className="glass rounded-full px-6 py-3 flex items-center justify-between shadow-lg">
                <Link href="/dashboard" className="flex items-center gap-2 group">
                    <div className="w-8 h-8 rounded-full bg-brand/20 flex items-center justify-center border border-brand/30 group-hover:bg-brand/30 transition-colors">
                        <Sparkles className="w-4 h-4 text-brand-400" />
                    </div>
                    <span className="font-bold text-white tracking-tight hidden sm:block">Memora</span>
                </Link>

                <div className="flex items-center gap-1 sm:gap-2">
                    <Link href="/dashboard">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(
                                "rounded-full text-white/70 hover:text-white hover:bg-white/10",
                                pathname === "/dashboard" && "bg-white/10 text-white"
                            )}
                        >
                            <Home className="w-4 h-4 sm:mr-2" />
                            <span className="hidden sm:inline">Home</span>
                        </Button>
                    </Link>
                    <Link href="/settings">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={cn(
                                "rounded-full text-white/70 hover:text-white hover:bg-white/10",
                                pathname === "/settings" && "bg-white/10 text-white"
                            )}
                        >
                            <Settings className="w-4 h-4 sm:mr-2" />
                            <span className="hidden sm:inline">Settings</span>
                        </Button>
                    </Link>
                    <div className="w-px h-4 bg-white/20 mx-1 sm:mx-2" />
                    <Button
                        variant="ghost"
                        size="icon"
                        className="rounded-full text-white/70 hover:text-red-400 hover:bg-red-500/10 w-8 h-8"
                        onClick={handleLogout}
                    >
                        <LogOut className="w-4 h-4" />
                    </Button>
                </div>
            </div>
        </nav>
    );
}
