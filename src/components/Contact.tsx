"use client";

import { motion } from "framer-motion";

export default function Contact() {
    const triggerHaptic = () => {
        if (typeof navigator !== "undefined" && navigator.vibrate) {
            navigator.vibrate(20); // Light tick
        }
    };

    return (
        <footer className="h-[80vh] flex items-center justify-center bg-background relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-t from-white/5 to-transparent pointer-events-none" />

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onTapStart={triggerHaptic}
                className="relative group z-10"
            >
                <span className="text-6xl md:text-9xl font-bold tracking-tighter text-foreground group-hover:text-white transition-colors duration-300">
                    Initiate <br /> Collaboration
                </span>
                <div className="absolute -bottom-4 left-0 w-full h-[2px] bg-foreground scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
            </motion.button>

            <div className="absolute bottom-8 w-full text-center text-xs font-mono text-foreground/30">
                © 2026 Mohammed Baqur. Engineered in the Void.
            </div>
        </footer>
    );
}
