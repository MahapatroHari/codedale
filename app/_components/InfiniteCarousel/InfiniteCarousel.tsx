"use client";

import { motion, useAnimationFrame, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useRef } from "react";

const CarouselItem = ({ src, index }: { src: string; index: number }) => {
    const ref = useRef<HTMLDivElement>(null);
    const distanceFromCenter = useMotionValue(100);

    const scale = useTransform(
        distanceFromCenter,
        [-430, -425, -420, 0, 420, 425, 430],
        [0.7, 0.5, 1, 1, 1, 0.5, 0.7]
    );

    const opacity = useTransform(
        distanceFromCenter,
        [-430, -425, -420, 0, 420, 425, 430],
        [0, 1, 1, 1, 1, 1, 0]
    );

    const smoothScale = useSpring(scale, { damping: 40, stiffness: 100 });
    const smoothOpacity = useSpring(opacity, { damping: 40, stiffness: 100 });

    useAnimationFrame(() => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerPoint = rect.left + rect.width / 2;
        const windowCenter = window.innerWidth / 2;
        distanceFromCenter.set(centerPoint - windowCenter);
    });

    return (
        <motion.div
            ref={ref}
            style={{ scale: smoothScale, opacity: smoothOpacity }}
            className="shrink-0 pr-16 flex items-center justify-center"
        >
            <img src={src} alt={`carousel-item-${index}`} />
        </motion.div>
    );
};

const InfiniteCarousel = () => {
    const carousel = [
        "/carousel-icons/one.svg",
        "/carousel-icons/two.svg",
        "/carousel-icons/three.svg",
        "/carousel-icons/four.svg",
        "/carousel-icons/five.svg",
        "/carousel-icons/six.svg",
        "/carousel-icons/seven.svg",
        "/carousel-icons/eight.svg",
        "/carousel-icons/nine.svg",
        "/carousel-icons/ten.svg",
        "/carousel-icons/eleven.svg",
        "/carousel-icons/twelve.svg",
        "/carousel-icons/thirteen.svg",
        "/carousel-icons/fourteen.svg",
        "/carousel-icons/fifteen.svg",
        "/carousel-icons/sixteen.svg",
        "/carousel-icons/seventeen.svg",
        "/carousel-icons/eighteen.svg",
        "/carousel-icons/nineteen.svg",
        "/carousel-icons/twenty.svg",
        "/carousel-icons/twentyone.svg",
        "/carousel-icons/twentytwo.svg",
        "/carousel-icons/twentythree.svg",
        "/carousel-icons/twentyfour.svg",
        "/carousel-icons/twentyfive.svg",
    ];

    return (
        <div className="flex w-full overflow-hidden justify-center">
            <div
                className=" w-max  col-span-12 flex h-16 items-center lg:col-span-10 lg:col-start-2 xl:col-span-8 xl:col-start-3">
                <motion.div
                    className="flex shrink-0 h-10.5"
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                >
                    {carousel.map((item, index) => (
                        <CarouselItem key={`a-${index}`} src={item} index={index} />
                    ))}
                </motion.div>

                <motion.div
                    className="flex shrink-0 h-10.5"
                    initial={{ x: 0 }}
                    animate={{ x: "-100%" }}
                    transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
                >
                    {carousel.map((item, index) => (
                        <CarouselItem key={`b-${index}`} src={item} index={index} />
                    ))}
                </motion.div>
            </div>700
        </div>
    );
};

export default InfiniteCarousel;