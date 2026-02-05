"use client";

import { motion } from "framer-motion";

const projects = [
    {
        id: "sentience",
        title: "Sentience UI",
        tag: "LLM Orchestration / Next.js",
        desc: "A generative interface that predicts user intent before they click. Reduced latency by 40% using edge caching.",
        visual: "bg-gradient-to-br from-black via-gray-900 to-[#1a1a1a] border border-white/10",
        visualContent: (
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden opacity-30">
                <div className="absolute w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent animate-spin-slow"></div>
                <div className="grid grid-cols-6 gap-2 rotate-12">
                    {[...Array(24)].map((_, i) => (
                        <div key={i} className="w-16 h-16 border border-white/20 rounded-lg"></div>
                    ))}
                </div>
            </div>
        )
    },
    {
        id: "velociraptor",
        title: "Velociraptor Financial",
        tag: "Kotlin / SwiftUI / FinTech",
        desc: "High-frequency trading platform for iOS & Android. 120fps chart rendering using Metal/Vulkan APIs.",
        visual: "bg-[#050505] border border-blue-500/20",
        visualContent: (
            <div className="absolute inset-0 p-8 flex flex-col gap-4 opacity-80">
                <div className="flex gap-2">
                    <div className="w-full h-32 bg-gradient-to-t from-blue-500/20 to-transparent rounded border border-blue-500/30"></div>
                    <div className="w-1/3 h-32 bg-white/5 rounded border border-white/10"></div>
                </div>
                <div className="w-full h-4 bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full w-2/3 bg-blue-500/50"></div>
                </div>
                <div className="grid grid-cols-3 gap-2 mt-4">
                    <div className="h-20 bg-white/5 rounded"></div>
                    <div className="h-20 bg-white/5 rounded"></div>
                    <div className="h-20 bg-white/5 rounded"></div>
                </div>
            </div>
        )
    },
    {
        id: "visionary",
        title: "Visionary Core",
        tag: "Computer Vision / Python",
        desc: "Real-time object detection system optimized for low-power mobile devices.",
        visual: "bg-[#0f0f0f] border border-red-500/20 overflow-hidden",
        visualContent: (
            <div className="absolute inset-0 mix-blend-screen">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-red-500/10 to-transparent animate-scan" style={{ animationDuration: '3s' }}></div>
                <div className="absolute top-[20%] left-[20%] w-[60%] h-[40%] border-2 border-red-500/50 flex flex-col justify-between p-2">
                    <span className="text-[10px] text-red-500 uppercase">Target_Acquired</span>
                    <span className="text-[10px] text-red-500 self-end">98.4%</span>
                </div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>
            </div>
        )
    }
];

export default function Projects() {
    return (
        <section className="bg-background text-foreground py-20 px-4 md:px-8">
            <h2 className="text-4xl font-bold mb-16 tracking-tight">Magnum Opus</h2>

            <div className="space-y-40">
                {projects.map((project) => (
                    <motion.div
                        key={project.id}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-20%" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="group relative h-[70vh] w-full flex flex-col md:flex-row gap-8"
                    >
                        {/* Visual Card */}
                        <div className={`relative flex-1 rounded-3xl overflow-hidden ${project.visual} transition-transform duration-500 group-hover:scale-[1.01]`}>
                            {project.visualContent}
                        </div>

                        {/* Info */}
                        <div className="flex-1 flex flex-col justify-end pb-8 md:pb-0">
                            <div className="space-y-4">
                                <p className="font-mono text-xs text-foreground/60 uppercase tracking-widest">{project.tag}</p>
                                <h3 className="text-5xl font-bold leading-none">{project.title}</h3>
                                <p className="text-lg text-foreground/80 max-w-md leading-relaxed">{project.desc}</p>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
