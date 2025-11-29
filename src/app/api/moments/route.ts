import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { startOfWeek } from "date-fns";

export async function POST(request: Request) {
    const supabase = createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const json = await request.json();
        const { content, type = "text" } = json;

        if (!content) {
            return new NextResponse("Content is required", { status: 400 });
        }

        const today = new Date();
        const weekStart = startOfWeek(today, { weekStartsOn: 1 }); // Monday

        const { data, error } = await supabase
            .from("moments")
            .insert({
                user_id: user.id,
                content,
                type,
                week_start: weekStart.toISOString(),
                metadata: {},
            })
            .select()
            .single();

        if (error) {
            console.error("Error inserting moment:", error);
            return new NextResponse("Database Error", { status: 500 });
        }

        return NextResponse.json(data);
    } catch (error) {
        console.error("Internal Error:", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
