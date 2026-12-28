"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

const formatTime = (s: number) => `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, "0")}`;
const ghost = "text-white hover:bg-[#111111d1] hover:text-white";

export default function VideoPlayer({ src }: { src: string }) {
    const ref = useRef<HTMLVideoElement>(null);
    const [playing, setPlaying] = useState(false);
    const [hovering, setHovering] = useState(false);
    const [muted, setMuted] = useState(false);
    const [speed, setSpeed] = useState(1);
    const [time, setTime] = useState(0);
    const [duration, setDuration] = useState(0);

    const togglePlay = () => {
        const v = ref.current;
        if (!v) return;
        if (v.paused) v.play().catch(() => {});
        else v.pause();
    };

    return (
        <div
            className="relative mx-auto w-full max-w-4xl overflow-hidden rounded-xl bg-[#111] shadow-[0_0_20px_rgba(0,0,0,0.2)]"
            onMouseEnter={() => setHovering(true)}
            onMouseLeave={() => setHovering(false)}
            onFocus={() => setHovering(true)}
            onTouchStart={() => setHovering(true)}
        >
            <video
                ref={ref}
                src={src}
                playsInline
                preload="metadata"
                className="aspect-video w-full"
                onClick={togglePlay}
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
                onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            />
            <AnimatePresence>
                {(hovering || !playing) && (
                    <motion.div
                        className="absolute inset-x-0 bottom-0 mx-auto m-2 max-w-xl rounded-2xl bg-[#111111c0] p-3 backdrop-blur-md"
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: 20, opacity: 0 }}
                    >
                        <div className="flex items-center gap-2 text-sm text-white">
                            {formatTime(time)}
                            <input
                                type="range"
                                aria-label="Seek"
                                min={0}
                                max={duration || 0}
                                step={0.1}
                                value={time}
                                onChange={(e) => {
                                    if (ref.current) ref.current.currentTime = Number(e.target.value);
                                }}
                                className="h-1 flex-1 cursor-pointer accent-white"
                            />
                            {formatTime(duration)}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center justify-between">
                            <div className="flex">
                                <Button onClick={togglePlay} variant="ghost" size="icon" className={ghost} aria-label={playing ? "Pause" : "Play"}>
                                    {playing ? <Pause className="size-5" /> : <Play className="size-5" />}
                                </Button>
                                <Button
                                    onClick={() => {
                                        if (ref.current) ref.current.muted = !muted;
                                        setMuted(!muted);
                                    }}
                                    variant="ghost"
                                    size="icon"
                                    className={ghost}
                                    aria-label={muted ? "Unmute" : "Mute"}
                                >
                                    {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
                                </Button>
                            </div>
                            <div className="flex">
                                {[0.5, 1, 1.5, 2].map((s) => (
                                    <Button
                                        key={s}
                                        variant="ghost"
                                        size="icon"
                                        className={cn(ghost, speed === s && "bg-[#111111d1]")}
                                        onClick={() => {
                                            if (ref.current) ref.current.playbackRate = s;
                                            setSpeed(s);
                                        }}
                                    >
                                        {s}x
                                    </Button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
