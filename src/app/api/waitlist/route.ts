import { createClient } from '@/utils/supabase/server'
import { NextResponse } from 'next/server'

export const dynamic = 'force-dynamic'

export async function POST(request: Request) {
    try {
        const { email } = await request.json()

        if (!email) {
            return new NextResponse('Email is required', { status: 400 })
        }

        const supabase = await createClient()

        const { error } = await supabase
            .from('waitlist')
            .insert({ email })

        if (error) {
            if (error.code === '23505') { // Unique violation
                return new NextResponse('You are already on the waitlist!', { status: 400 })
            }
            console.error(error)
            return new NextResponse('Error joining waitlist', { status: 500 })
        }

        return new NextResponse('Joined waitlist successfully', { status: 200 })
    } catch (err: any) {
        console.error(err)
        return new NextResponse('Internal Error', { status: 500 })
    }
}
