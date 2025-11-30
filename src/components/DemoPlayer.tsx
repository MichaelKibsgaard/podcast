"use client";

import { useState, useRef, useEffect } from "react";
import { Play, Pause } from "lucide-react";

interface DemoPlayerProps {
    src: string;
    title: string;
    description: string;
}

export function DemoPlayer({ src, title, description }: DemoPlayerProps) {
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);
    const audioRef = useRef<HTMLAudioElement>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                // Pause all other audios if needed, but for now just play this one
                document.querySelectorAll('audio').forEach(el => {
                    if (el !== audioRef.current) {
                        el.pause();
                        // We'd need a way to update their state, but simple is fine for now
                    }
                });
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;

        const updateProgress = () => {
            if (audio.duration) {
                setProgress((audio.currentTime / audio.duration) * 100);
            }
        };

        const handleEnded = () => {
            setIsPlaying(false);
            setProgress(0);
        };

        // Add event listeners
        audio.addEventListener("timeupdate", updateProgress);
        audio.addEventListener("ended", handleEnded);

        // Also listen for pause events (e.g. if paused by another player logic or system)
        audio.addEventListener("pause", () => setIsPlaying(false));
        audio.addEventListener("play", () => setIsPlaying(true));

        return () => {
            audio.removeEventListener("timeupdate", updateProgress);
            audio.removeEventListener("ended", handleEnded);
            audio.removeEventListener("pause", () => setIsPlaying(false));
            audio.removeEventListener("play", () => setIsPlaying(true));
        };
    }, []);

    return (
        <div className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 hover:bg-white/10 transition-colors group">
            <audio ref={audioRef} src={src} preload="metadata" />

            <button
                onClick={togglePlay}
                className="flex-shrink-0 w-12 h-12 rounded-full bg-green-500 flex items-center justify-center text-black hover:bg-green-400 transition-transform hover:scale-105 active:scale-95"
            >
                {isPlaying ? (
                    <Pause className="w-5 h-5 fill-current" />
                ) : (
                    <Play className="w-5 h-5 fill-current ml-1" />
                )}
            </button>

            <div className="flex-1 min-w-0 text-left">
                <div className="flex justify-between items-end mb-1">
                    <div>
                        <h4 className="font-bold text-white truncate">{title}</h4>
                        <p className="text-xs text-zinc-400 truncate">{description}</p>
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                    <div
                        className="h-full bg-green-500 rounded-full transition-all duration-100"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>
        </div>
    );
}
