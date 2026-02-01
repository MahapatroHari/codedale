'use client'
import { useRef, useState, useEffect } from "react";
import { useScroll, useTransform, useSpring, motion, useMotionTemplate } from "framer-motion";

import InfiniteCarousel from "./_components/InfiniteCarousel/InfiniteCarousel";
import HeroVideo from "./_components/HeroVideo/HeroVideo";

const Page = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 40,
    restDelta: 0.001
  });

  const frameIndex = useTransform(smoothProgress, [0, 0.92], [1, 281]);

  // --- CANVAS ANIMATIONS ---
  const canvasBorderRadius = useTransform(smoothProgress, [0.9, 1], [0, 32]);
  const canvasScale = useTransform(smoothProgress, [0.9, 0.92], [1, 0.97]);
  const canvasTranslateY = useTransform(smoothProgress, [0.9, 1], ["0%", "-50%"]);


  // --- HEADING BLOCK DEPARTURE ANIMATIONS ---
  const contentOpacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);
  const contentScale = useTransform(smoothProgress, [0, 0.3], [1, 0.8]);

  const renderFrame = (index: number, imgsArray: HTMLImageElement[]) => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (imgsArray[index] && context && canvas) {
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(imgsArray[index], 0, 0, canvas.width, canvas.height);
    }
  };

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= 281; i++) {
      const img = new Image();
      const frameId = i.toString().padStart(3, '0');
      img.src = `https://www.adaline.ai/sequence/16x9_281/standard/graded_4K_100_gm_50_1080_3-${frameId}.jpg`;

      img.onload = () => {
        loadedCount++;
        if (loadedCount === 281) {
          setImages(loadedImages);
          setIsLoading(false);
          renderFrame(0, loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  useEffect(() => {
    if (images.length < 281) return;

    const unsubscribe = frameIndex.on("change", (latest) => {
      renderFrame(Math.floor(latest) - 1, images);
    });

    return () => unsubscribe();
  }, [frameIndex, images]);

  return (
    <div className="bg-pebble-50">
      {isLoading && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black">
          <div className="text-white font-mono text-xl animate-pulse">
            LOADING...
          </div>
        </div>
      )}

      <div className="relative z-20 h-1500 origin-bottom md:-mb-[50vh]">

        {/* Heading Block  */}
        <div className="absolute top-0 bottom-0 w-full">
          <motion.div
            className="sticky top-[25vh] z-20 flex w-full -translate-y-1/4 flex-col items-center gap-6 text-center text-balance md:top-[22vh] md:gap-10"
            style={{
              opacity: contentOpacity,
              scale: contentScale,
            }}
          >
            <h1
              className="font-akkurat text-black text-[34px] leading-9.5 tracking-tighter text-center mx-4 -z-30 max-w-[32ch] md:text-[min(53px,min(calc(2.5vh+25px),calc(1.5vw+25px)))] md:leading-[calc(52/53)] md:tracking-[-0.04em]">
              <span>
                The single platform to iterate, evaluate, deploy, and monitor AI agents
              </span>
            </h1>


            <div className="max-w-full md:w-full">
              <div className="flex flex-col items-center overflow-clip">
                <p className="text-meadow mb-2 text-[14px] leading-none font-variant-caps">
                  TRUSTED BY
                </p>
                <InfiniteCarousel />
              </div>
            </div>




          </motion.div>
        </div>

        {/* Video Component  */}
        <div className="absolute top-0 bottom-0 w-full hidden md:block max-w-[100vw]">
          <HeroVideo containerRef={containerRef} />
        </div>

        {/* Background  */}
        <div className="pointer-events-none">
          <div ref={containerRef} className="h-1500 relative ">
            <motion.div
              style={{
                borderBottomLeftRadius: canvasBorderRadius,
                borderBottomRightRadius: canvasBorderRadius,
                scale: canvasScale,
                y: canvasTranslateY,
              }}
              className="sticky top-0 h-screen origin-bottom overflow-clip">
              <canvas
                ref={canvasRef}
                className="sticky w-full h-full object-cover"
                width={1920}
                height={1080}
                style={{ borderRadius: "inherit" }}
              />
            </motion.div>
          </div>
        </div>
      </div>



      <div className="h-screen bg-white flex items-center justify-center text-black md:text-3xl lg:text-5xl font-bold">
        End of Assignment
      </div>
    </div>
  )
}

export default Page;