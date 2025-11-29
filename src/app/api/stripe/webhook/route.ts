import { createClient } from '@supabase/supabase-js'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'
import Stripe from 'stripe'

export const dynamic = 'force-dynamic'



export async function POST(request: Request) {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
        apiVersion: '2025-11-17.clover',
    })

    const supabaseAdmin = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://example.com',
        process.env.SUPABASE_SERVICE_ROLE_KEY || 'mock-key'
    )

    const body = await request.text()
    const signature = (await headers()).get('Stripe-Signature') as string

    let event: Stripe.Event

    try {
        event = stripe.webhooks.constructEvent(
            body,
            signature,
            process.env.STRIPE_WEBHOOK_SECRET!
        )
    } catch (error: any) {
        return new NextResponse(`Webhook Error: ${error.message}`, { status: 400 })
    }

    const session = event.data.object as Stripe.Checkout.Session
    const subscription = event.data.object as Stripe.Subscription

    if (event.type === 'checkout.session.completed') {
        const userId = session.metadata?.userId
        const subscriptionId = session.subscription as string
        const customerId = session.customer as string

        if (userId) {
            await supabaseAdmin
                .from('profiles')
                .update({
                    stripe_customer_id: customerId,
                    stripe_subscription_status: 'active', // Assume active on creation
                })
                .eq('id', userId)
        }
    } else if (event.type === 'customer.subscription.updated') {
        const customerId = subscription.customer as string
        const status = subscription.status

        await supabaseAdmin
            .from('profiles')
            .update({
                stripe_subscription_status: status,
            })
            .eq('stripe_customer_id', customerId)
    } else if (event.type === 'customer.subscription.deleted') {
        const customerId = subscription.customer as string

        await supabaseAdmin
            .from('profiles')
            .update({
                stripe_subscription_status: 'canceled',
            })
            .eq('stripe_customer_id', customerId)
    }

    return new NextResponse(null, { status: 200 })
}
