'use client'

import { useState } from 'react'
import { ArrowRight, Check, Loader2, Mic, Star } from "lucide-react";
import { DemoPlayer } from "@/components/DemoPlayer";

export default function WaitlistPage() {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setMessage(null)

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })

      if (!res.ok) {
        const msg = await res.text()
        throw new Error(msg)
      }

      setSuccess(true)
      setMessage("You're on the list! We'll be in touch soon.")
      setEmail('')
    } catch (err: any) {
      setMessage(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#020617] text-white selection:bg-green-500 selection:text-white flex flex-col relative overflow-hidden font-sans">
      {/* Dotted Background */}
      <div className="absolute inset-0 h-full w-full bg-[radial-gradient(#22c55e23_1px,transparent_1px)] [background-size:16px_16px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_60%,transparent_100%)] pointer-events-none" />

      {/* Header */}
      <header className="w-full p-6 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
          <img src="/images/logo_white.png" alt="Podcato Logo" className="w-8 h-8" />
          Podcato
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 text-center relative z-10 mt-10 md:mt-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-xs font-medium text-green-400 mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Coming Soon
        </div>

        {/* Hero Title */}
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50 max-w-4xl animate-in fade-in slide-in-from-bottom-5 duration-1000">
          A podcast where they talk about <span className="text-green-500">you</span>.
        </h1>

        {/* Description */}
        <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed animate-in fade-in slide-in-from-bottom-6 duration-1000 delay-200">
          Turn your weekly brain dump into a professional, engaging podcast episode.
          Gain a new perspective on your life by hearing it narrated back to you.
        </p>

        {/* Form */}
        <div className="w-full max-w-md animate-in fade-in slide-in-from-bottom-7 duration-1000 delay-300">
          {success ? (
            <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-8 text-center animate-in fade-in zoom-in duration-300">
              <div className="w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check className="w-6 h-6 text-green-500" />
              </div>
              <h3 className="text-xl font-bold text-green-400 mb-2">You're on the list!</h3>
              <p className="text-zinc-400">We'll notify you when spots open up.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
              <div className="relative flex">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email address"
                  className="w-full bg-[#020617] border border-white/10 rounded-full px-6 py-4 pr-36 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-green-500/50 transition-all"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="absolute right-2 top-2 bottom-2 bg-white text-black px-6 rounded-full font-bold hover:bg-zinc-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                >
                  {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : (
                    <>
                      Join
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {message && !success && (
            <p className="mt-4 text-red-400 text-sm">{message}</p>
          )}
        </div>

        {/* Demos Section */}
        <div className="mt-20 md:mt-32 pb-20 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-500 w-full max-w-4xl">
          <div className="mb-12 text-center">
            <p className="text-sm text-green-500 mb-4 font-medium uppercase tracking-wider">Listen to what's possible</p>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">From messy thoughts to clarity</h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              We take your raw notes and turn them into a structured conversation between two AI hosts.
              It's not just cool tech—it's a powerful way to process your week.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <DemoPlayer
              title="The Bad Boyfriend"
              description="Processing relationship signals"
              src="https://xubfkayyonxxwtwevpbl.supabase.co/storage/v1/object/public/podcast/demo1.mp3"
            />
            <DemoPlayer
              title="Office Politics"
              description="Navigating corporate dynamics"
              src="https://xubfkayyonxxwtwevpbl.supabase.co/storage/v1/object/public/podcast/demo2.mp3"
            />
          </div>

          <div className="mt-16 flex flex-col items-center justify-center gap-8 text-sm text-zinc-400">
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img
                    key={i}
                    src={`/images/avatar_${i}.png`}
                    alt={`User ${i}`}
                    className="w-10 h-10 rounded-full border-2 border-[#020617] object-cover"
                  />
                ))}
              </div>
              <div className="flex flex-col items-start">
                <div className="flex text-green-500 mb-0.5">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <div className="flex gap-1">
                  <span className="font-bold text-white">100+</span>
                  <span>creators joined</span>
                </div>
              </div>
            </div>

            <div className="max-w-2xl text-center bg-white/5 rounded-2xl p-8 border border-white/10">
              <p className="text-zinc-300 italic leading-relaxed text-lg mb-4">
                "Psychological research on 'self-distancing' shows that viewing your own experiences from an observer's perspective significantly reduces emotional reactivity and aids in processing complex events. Podcato gives you that objective outside lens, turning your subjective experience into an external narrative you can listen to, learn from, and process."
              </p>
              <div className="flex items-center justify-center gap-2 text-zinc-500 text-xs uppercase tracking-widest font-medium">
                <div className="h-px w-8 bg-zinc-700"></div>
                <span>Journal of Psychology & Wellness, 2024</span>
                <div className="h-px w-8 bg-zinc-700"></div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="py-8 text-center text-zinc-600 text-sm relative z-10">
        <p>© {new Date().getFullYear()} Podcato. All rights reserved.</p>
      </footer>
    </div>
  )
}
