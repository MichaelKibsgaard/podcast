'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Mic, Play, CreditCard, Loader2, Calendar, Check } from 'lucide-react'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function DashboardClient({ user, profile, episodes }: any) {
    const [text, setText] = useState('')
    const [loading, setLoading] = useState(false)
    const [message, setMessage] = useState<string | null>(null)
    const router = useRouter()

    const isSubscribed = profile?.stripe_subscription_status === 'active'

    // Check if episode generated for this week
    const now = new Date()
    const day = now.getDay()
    const diff = now.getDate() - day + (day === 0 ? -6 : 1)
    const weekStart = new Date(now.setDate(diff))
    weekStart.setHours(0, 0, 0, 0)
    const weekStartStr = weekStart.toISOString().split('T')[0]

    const currentWeekEpisode = episodes.find((ep: any) => ep.week_start === weekStartStr)

    const handleSubscribe = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/stripe/checkout', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    priceId: 'price_1Q...', // TODO: Replace with actual price ID or env var
                }),
            })
            const { sessionId } = await res.json()
            const stripe = await stripePromise
            await (stripe as any)?.redirectToCheckout({ sessionId })
        } catch (err) {
            console.error(err)
            setLoading(false)
        }
    }

    const handleManageBilling = async () => {
        setLoading(true)
        try {
            const res = await fetch('/api/stripe/portal', { method: 'POST' })
            const { url } = await res.json()
            window.location.href = url
        } catch (err) {
            console.error(err)
            setLoading(false)
        }
    }

    const handleGenerate = async () => {
        setLoading(true)
        setMessage(null)
        try {
            const res = await fetch('/api/podcast/generate', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text }),
            })

            if (!res.ok) {
                const msg = await res.text()
                throw new Error(msg)
            }

            const data = await res.json()
            setMessage('Podcast generated successfully!')
            setText('')
            router.refresh()
        } catch (err: any) {
            console.error(err)
            setMessage(`Error: ${err.message}`)
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen bg-black text-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                            <Mic className="w-6 h-6 text-white" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold">Dashboard</h1>
                            <p className="text-zinc-400 text-sm">Welcome back, {user.email}</p>
                        </div>
                    </div>

                    {isSubscribed && (
                        <button
                            onClick={handleManageBilling}
                            disabled={loading}
                            className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors text-sm font-medium"
                        >
                            <CreditCard className="w-4 h-4" />
                            Manage Billing
                        </button>
                    )}
                </div>

                {/* Subscription Status */}
                {!isSubscribed ? (
                    <div className="bg-gradient-to-br from-purple-900/20 to-pink-900/20 border border-purple-500/20 rounded-2xl p-8 text-center">
                        <h2 className="text-2xl font-bold mb-4">Unlock Weekly Podcasts</h2>
                        <p className="text-zinc-400 mb-8 max-w-lg mx-auto">
                            Subscribe to generate one AI-narrated podcast episode every week based on your personal recap.
                        </p>
                        <button
                            onClick={handleSubscribe}
                            disabled={loading}
                            className="bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-zinc-200 transition-colors flex items-center gap-2 mx-auto"
                        >
                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Subscribe for $9/mo'}
                        </button>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Generator */}
                        <div className="md:col-span-2 space-y-6">
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Mic className="w-5 h-5 text-purple-400" />
                                    This Week's Episode
                                </h2>

                                {currentWeekEpisode ? (
                                    <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-6 text-center">
                                        <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                                            <Check className="w-6 h-6 text-green-500" />
                                        </div>
                                        <h3 className="text-lg font-bold text-green-400 mb-2">Episode Generated!</h3>
                                        <p className="text-zinc-400 text-sm mb-4">
                                            Your podcast for the week of {currentWeekEpisode.week_start} is ready.
                                        </p>
                                        <div className="text-xs text-zinc-500 font-mono bg-black/50 p-2 rounded">
                                            Project ID: {currentWeekEpisode.project_id}
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        <p className="text-zinc-400 text-sm">
                                            Describe your week below. We'll turn it into a podcast episode.
                                        </p>
                                        <textarea
                                            value={text}
                                            onChange={(e) => setText(e.target.value)}
                                            placeholder="This week I worked on..."
                                            className="w-full h-40 bg-black/50 border border-white/10 rounded-xl p-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-purple-500/50 resize-none"
                                        />

                                        {message && (
                                            <div className={`p-3 rounded-lg text-sm ${message.startsWith('Error') ? 'bg-red-500/10 text-red-400' : 'bg-green-500/10 text-green-400'}`}>
                                                {message}
                                            </div>
                                        )}

                                        <button
                                            onClick={handleGenerate}
                                            disabled={loading || !text.trim()}
                                            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                                        >
                                            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Generate Podcast'}
                                        </button>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* History */}
                        <div className="space-y-6">
                            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 h-full">
                                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                                    <Calendar className="w-5 h-5 text-pink-400" />
                                    History
                                </h2>

                                <div className="space-y-4">
                                    {episodes.length === 0 ? (
                                        <p className="text-zinc-500 text-sm text-center py-8">No episodes yet.</p>
                                    ) : (
                                        episodes.map((ep: any) => (
                                            <div key={ep.id} className="p-4 rounded-xl bg-black/30 border border-white/5 hover:border-white/10 transition-colors">
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className="text-xs font-medium text-zinc-400">
                                                        Week of {ep.week_start}
                                                    </span>
                                                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20">
                                                        Ready
                                                    </span>
                                                </div>
                                                <h3 className="font-medium text-sm truncate mb-1">{ep.title || 'Untitled Episode'}</h3>
                                                <p className="text-xs text-zinc-500 truncate">{ep.project_id}</p>
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
