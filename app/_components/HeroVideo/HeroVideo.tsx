'use client';
import { useState } from 'react';
import { useTransform, useSpring, useScroll, motion } from 'framer-motion';

const HeroVideo = ({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) => {
    const [isPlaying, setIsPlaying] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 400,
        damping: 40,
        restDelta: 0.001
    });

    const scale = useTransform(
        smoothProgress,
        [0.7, 0.75, 0.8, 0.9],
        [2, 1.25, 1, 1],
        { clamp: true }
    );

    const y = useTransform(
        smoothProgress,
        [0.9, 1],
        ["0%", "-70%"]
    );

    const opacity = useTransform(
        smoothProgress,
        [0.65, 0.75],
        [0, 1]
    );

    const display = useTransform(smoothProgress, (v) => v < 0.65 ? 'none' : 'flex');

    return (
        <motion.div
            className='sticky top-0 z-50 h-screen w-full items-center justify-center overflow-hidden'
            style={{
                display,
                transformOrigin: "center",
                scale,
                opacity,
                y,
                pointerEvents: useTransform(smoothProgress, (v) => v >= 0.8 ? 'auto' : 'none')
            }}
        >
            <div className='min-aspect-16-9:w-full flex aspect-video h-full items-center justify-center'>
                <div className='flex h-full w-full items-center justify-center'>
                    <div className="w-full max-w-275 aspect-video rounded-lg bg-white/10 backdrop-blur-lg border-t border-white/20 shadow-[0_20px_50px_rgba(0,0,0,0.15)] overflow-hidden">

                        {!isPlaying ? (
                            <div className="relative w-full h-full flex items-center justify-center group">
                                <img
                                    src="/hero-product-shot.webp"
                                    alt="Hero Product"
                                    className="w-full h-full object-cover opacity-90 contrast-125"
                                />

                                <button
                                    onClick={() => setIsPlaying(true)}
                                    className="absolute z-10 flex h-24 w-24 items-center justify-center rounded-full bg-[#f8f7f4] border-t border-white shadow-[0_5px_10px_rgba(0,0,0,0.1)] transition-transform duration-300 hover:scale-110 cursor-pointer"
                                >
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        viewBox="0 0 24 24"
                                        fill="currentColor"
                                        className="h-10 w-10 text-[#1a4a34]"
                                    >
                                        <path d="M7 7.396c0-1.432 0-2.148.3-2.548a1.5 1.5 0 0 1 1.093-.597c.498-.035 1.1.352 2.305 1.126l7.162 4.604c1.045.672 1.567 1.008 1.748 1.435a1.5 1.5 0 0 1 0 1.168c-.18.427-.703.763-1.748 1.435l-7.162 4.604c-1.205.774-1.807 1.161-2.305 1.126A1.5 1.5 0 0 1 7.3 19.15C7 18.751 7 18.036 7 16.604z"></path>
                                    </svg>
                                </button>
                            </div>
                        ) : (
                            <video
                                src="/product-demo.mp4"
                                className="w-full h-full object-cover"
                                controls
                                autoPlay
                            />
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default HeroVideo;