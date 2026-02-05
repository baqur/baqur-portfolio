"use client";

import { MotionValue, motion, useTransform } from "framer-motion";

export default function Overlay({ scrollYProgress }: { scrollYProgress: MotionValue<number> }) {

    // Scene 1: 15% - 45%
    // Scene 1: 15% - 45%
    // const y1 = useTransform(scrollYProgress, [0.15, 0.45], [50, -50]); // Removed vertical parallax
    const opacity1 = useTransform(scrollYProgress, [0.15, 0.25, 0.35, 0.45], [0, 1, 1, 0]);


    // Scene 2: 30% - 60%
    const opacity2 = useTransform(scrollYProgress, [0.30, 0.40, 0.50, 0.60], [0, 1, 1, 0]);
    // Removed scale transform as per new requirement for simple fade

    // Scene 3: 60% - 90%
    const opacity3 = useTransform(scrollYProgress, [0.6, 0.7, 0.85, 0.95], [0, 1, 1, 0]);
    const x3 = useTransform(scrollYProgress, [0.6, 0.95], ["20px", "0px"]);

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between p-6">

            {/* Scene 1: Intro */}
            <motion.div
                style={{ opacity: opacity1 }}
                className="fixed top-0 left-0 w-full h-screen flex items-end justify-center pointer-events-none p-6 pb-40"
            >
                <div className="max-w-md text-center bg-black/20 backdrop-blur-sm p-4 rounded-xl border border-white/5">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-tight">
                        Architecting Intelligence.
                    </h2>
                    <p className="text-xl text-gray-300 font-mono">
                        Mohammed Baqur
                    </p>
                </div>
            </motion.div>

            {/* Scene 2: The Bridge */}
            <motion.div
                style={{ opacity: opacity2 }}
                className="fixed top-0 left-0 w-full h-screen flex items-end justify-center pointer-events-none p-6 pb-32"
            >
                <div className="bg-black/40 backdrop-blur-md border border-white/10 p-6 rounded-2xl max-w-sm text-center">
                    <p className="text-sm text-gray-400 uppercase tracking-widest mb-2">
                        Architecture
                    </p>
                    <h2 className="text-2xl font-bold text-white leading-tight">
                        Bridging <span className="text-blue-400">Neural Networks</span> & Native Performance.
                    </h2>
                </div>
            </motion.div>

            {/* Scene 3: The Stack */}
            <motion.div
                style={{ opacity: opacity3, x: x3 }}
                className="absolute top-1/3 right-6 text-right space-y-4"
            >
                <div className="flex flex-col items-end gap-2 text-sm font-mono text-foreground/70">
                    <span className="bg-white/5 px-2 py-1 rounded">Web</span>
                    <span className="bg-white/5 px-2 py-1 rounded">iOS</span>
                    <span className="bg-white/5 px-2 py-1 rounded">Android</span>
                    <span className="bg-white/10 px-2 py-1 rounded text-foreground font-bold">Generative AI</span>
                </div>
            </motion.div>

        </div>
    );
}
