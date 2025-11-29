import Link from 'next/link'
import { ArrowRight, Mic, Play, Calendar } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-black text-white selection:bg-purple-500 selection:text-white">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 border-b border-white/10 bg-black/50 backdrop-blur-xl">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-xl tracking-tighter">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Mic className="w-5 h-5 text-white" />
            </div>
            Podcato
          </div>
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-zinc-400">
            <Link href="#features" className="hover:text-white transition-colors">Features</Link>
            <Link href="#pricing" className="hover:text-white transition-colors">Pricing</Link>
          </nav>
          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="text-sm font-medium text-zinc-400 hover:text-white transition-colors"
            >
              Login
            </Link>
            <Link
              href="/login"
              className="text-sm font-medium bg-white text-black px-4 py-2 rounded-full hover:bg-zinc-200 transition-colors"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 md:pt-48 md:pb-32 relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-purple-500/20 rounded-full blur-[120px] -z-10" />

          <div className="container mx-auto px-4 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs font-medium text-purple-400 mb-8">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-500"></span>
              </span>
              Now available in beta
            </div>

            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/50">
              Turn your week<br />into a podcast.
            </h1>

            <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto mb-12 leading-relaxed">
              Just type what happened this week. We'll generate a professional,
              engaging podcast episode narrated by AI. Your personal weekly recap, reimagined.
            </p>

            <div className="flex flex-col md:flex-row items-center justify-center gap-4">
              <Link
                href="/login"
                className="group flex items-center gap-2 bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-zinc-200 transition-all active:scale-95"
              >
                Start Creating
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#demo"
                className="flex items-center gap-2 px-8 py-4 rounded-full font-medium text-zinc-400 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/10"
              >
                <Play className="w-4 h-4" />
                Listen to Demo
              </Link>
            </div>
          </div>
        </section>

        {/* Features Grid */}
        <section id="features" className="py-24 border-t border-white/5 bg-white/[0.02]">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-8">
              {[
                {
                  icon: <Mic className="w-6 h-6 text-purple-400" />,
                  title: "AI Narrator",
                  description: "Professional voice synthesis that sounds indistinguishable from a real host."
                },
                {
                  icon: <Calendar className="w-6 h-6 text-pink-400" />,
                  title: "Weekly Rhythm",
                  description: "Build a habit of reflection. One episode every week to capture your journey."
                },
                {
                  icon: <Play className="w-6 h-6 text-blue-400" />,
                  title: "Instant Playback",
                  description: "Your episodes are ready in minutes. Listen anywhere, anytime."
                }
              ].map((feature, i) => (
                <div key={i} className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-white/20 transition-colors">
                  <div className="mb-4 p-3 bg-white/5 rounded-xl w-fit">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-zinc-400 leading-relaxed">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section id="pricing" className="py-24 border-t border-white/5">
          <div className="container mx-auto px-4">
            <div className="max-w-md mx-auto p-8 rounded-3xl bg-gradient-to-b from-white/10 to-white/5 border border-white/10 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 via-pink-500 to-blue-500" />

              <h2 className="text-2xl font-bold mb-2">Creator Plan</h2>
              <div className="text-4xl font-bold mb-6">
                $9<span className="text-lg text-zinc-500 font-normal">/month</span>
              </div>

              <ul className="space-y-4 mb-8 text-left">
                {[
                  "1 Podcast Episode per week",
                  "High-quality AI narration",
                  "Unlimited listening",
                  "Cancel anytime"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-zinc-300">
                    <div className="w-5 h-5 rounded-full bg-green-500/20 flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>

              <Link
                href="/login"
                className="block w-full py-4 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-colors"
              >
                Subscribe Now
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-8 border-t border-white/10 text-center text-zinc-500 text-sm">
        <p>© {new Date().getFullYear()} Podcato. All rights reserved.</p>
      </footer>
    </div>
  )
}
