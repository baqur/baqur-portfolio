"use client";

import { useRef, useEffect, useState } from "react";
import { useTransform, MotionValue, useMotionValueEvent } from "framer-motion";

interface ScrollyCanvasProps {
    numFrames?: number;
    scrollYProgress: MotionValue<number>;
}

export default function ScrollyCanvas({ numFrames = 90, scrollYProgress }: ScrollyCanvasProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [loadedCount, setLoadedCount] = useState(0);
    const imagesRef = useRef<HTMLImageElement[]>([]);

    const currentIndex = useTransform(scrollYProgress, [0, 1], [0, numFrames - 1]);

    useEffect(() => {
        const loadImages = async () => {
            const promises = [];
            for (let i = 0; i < numFrames; i++) {
                const promise = new Promise<void>((resolve) => {
                    const img = new Image();
                    const frameIndex = i.toString().padStart(3, "0");
                    img.src = `/sequence/${frameIndex}.webp`;
                    img.onload = () => {
                        setLoadedCount((prev) => prev + 1);
                        resolve();
                    };
                    imagesRef.current[i] = img;
                });
                promises.push(promise);
            }
            await Promise.all(promises);
        };

        loadImages();
    }, [numFrames]);

    const render = (index: number) => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        const img = imagesRef.current[Math.round(index)];

        if (canvas && ctx && img) {
            const dpr = window.devicePixelRatio || 1;
            const rect = canvas.getBoundingClientRect();
            const width = rect.width * dpr;
            const height = rect.height * dpr;

            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
                ctx.scale(dpr, dpr);
            }

            const canvasRatio = rect.width / rect.height;
            const imgRatio = img.width / img.height;

            let drawWidth, drawHeight, offsetX, offsetY;

            if (canvasRatio > imgRatio) {
                drawWidth = rect.width;
                drawHeight = rect.width / imgRatio;
                offsetX = 0;
                offsetY = (rect.height - drawHeight) / 2;
            } else {
                drawWidth = rect.height * imgRatio;
                drawHeight = rect.height;
                offsetX = (rect.width - drawWidth) / 2;
                offsetY = 0;
            }

            ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
        }
    };

    useMotionValueEvent(currentIndex, "change", (latest) => {
        if (imagesRef.current.length > 0) {
            render(latest);
        }
    });

    useEffect(() => {
        const handleResize = () => render(currentIndex.get());
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [loadedCount, currentIndex]);


    const progress = (loadedCount / numFrames) * 100;

    return (
        <>
            <canvas
                ref={canvasRef}
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Loading Indicator */}
            {loadedCount < numFrames && (
                <div className="absolute top-0 left-0 h-1 bg-foreground z-50 transition-all duration-300" style={{ width: `${progress}%` }} />
            )}
        </>
    );
}
