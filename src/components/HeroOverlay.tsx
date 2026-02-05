"use client";

import { motion, useTransform, MotionValue } from 'framer-motion';

export default function HeroOverlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {
    // Fade out faster (by 8%) to avoid clash with next text
    const opacityScale = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
    const yOffset = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    return (
        <motion.div
            className="fixed top-0 left-0 w-full h-[100dvh] flex flex-col justify-between p-6 z-50 pointer-events-none"
            style={{ opacity: opacityScale, y: yOffset }}
        >
            {/* --- TOP BAR --- */}
            <div className="flex justify-between items-center pt-2 pointer-events-auto">
                <h1 className="text-lg font-bold tracking-tighter text-white font-mono">
                    BAQUR.IN
                </h1>

                {/* RESTORED HIRE ME BUTTON */}
                <button className="bg-white text-black px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:scale-105 transition-transform">
                    Hire Me
                </button>
            </div>

            {/* --- MAIN HEADLINE (Restored) --- */}
            <div className="mb-20">
                {/* Adjusted size to fit the longer sentence elegantly */}
                <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-[1.1]">
                    Full-Stack Engineer <br />
                    <span className="text-gray-400">meets</span> <br />
                    Generative Intelligence.
                </h2>

                <div className="mt-6 border-l-2 border-white/20 pl-4">
                    <p className="text-gray-300 text-sm font-light max-w-[280px] leading-relaxed">
                        Building the impossible on Mobile & Web.
                    </p>
                </div>
            </div>

            {/* --- SCROLL HINT --- */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
                <span className="text-[9px] uppercase tracking-[0.3em] text-gray-500 animate-pulse">
                    Initialize
                </span>
                <motion.div
                    className="w-[1px] bg-gradient-to-b from-white to-transparent"
                    animate={{ height: [0, 40, 0], opacity: [0, 1, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                />
            </div>
        </motion.div>
    );
}
