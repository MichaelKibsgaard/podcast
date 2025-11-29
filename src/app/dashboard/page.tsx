import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Mic, Image as ImageIcon, Play, Calendar } from "lucide-react";
import { format, startOfWeek, endOfWeek } from "date-fns";

export default async function DashboardPage() {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Fetch profile
    const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user?.id)
        .single();

    const today = new Date();
    const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday
    const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
    const dateRange = `${format(weekStart, "MMM d")} - ${format(weekEnd, "MMM d")}`;

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-white/60">
                        Welcome back, {profile?.full_name?.split(" ")[0] || "Friend"}
                    </h1>
                    <p className="text-white/60 mt-1">
                        Ready to capture some memories?
                    </p>
                </div>
                <div className="flex items-center gap-2 text-sm text-white/40 bg-white/5 px-3 py-1.5 rounded-full border border-white/10">
                    <Calendar className="w-4 h-4" />
                    <span>{dateRange}</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* This Week / Add Moment Card */}
                <Card className="md:col-span-2 border-brand/20 bg-brand/5 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-br from-brand/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                    <CardHeader>
                        <CardTitle>This Week</CardTitle>
                        <CardDescription>You've captured 0 moments so far.</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="flex flex-wrap gap-3">
                            <Button className="flex-1 h-16 text-lg bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-sm">
                                <Plus className="mr-2 w-5 h-5" />
                                Add Note
                            </Button>
                            <Button variant="outline" className="h-16 w-16 bg-white/5 border-white/10 hover:bg-white/10">
                                <Mic className="w-5 h-5" />
                            </Button>
                            <Button variant="outline" className="h-16 w-16 bg-white/5 border-white/10 hover:bg-white/10">
                                <ImageIcon className="w-5 h-5" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Latest Episode Card */}
                <Card className="border-white/10 bg-white/5">
                    <CardHeader>
                        <CardTitle>Latest Episode</CardTitle>
                        <CardDescription>Last week's recap is ready.</CardDescription>
                    </CardHeader>
                    <CardContent className="flex flex-col items-center justify-center py-6 space-y-4">
                        <div className="w-16 h-16 rounded-full bg-brand flex items-center justify-center shadow-[0_0_30px_-5px_rgba(116,74,255,0.5)] cursor-pointer hover:scale-105 transition-transform">
                            <Play className="w-8 h-8 text-white ml-1" />
                        </div>
                        <div className="text-center">
                            <p className="font-medium text-white">Nov 18 - Nov 24</p>
                            <p className="text-xs text-white/40">5:23 • Chill Vibes</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Past Episodes */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold text-white/80">Past Episodes</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    {[1, 2, 3].map((i) => (
                        <Card key={i} className="hover:bg-white/10 transition-colors cursor-pointer border-white/5 bg-white/5">
                            <CardContent className="p-4 flex items-center gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                    <Play className="w-4 h-4 text-white/60" />
                                </div>
                                <div>
                                    <p className="font-medium text-sm text-white">Nov {10 - i} - Nov {16 - i}</p>
                                    <p className="text-xs text-white/40">4:30 • Generated</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}
