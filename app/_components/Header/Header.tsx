'use client'
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const Header = () => {
    const { scrollYProgress } = useScroll();

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 400,
        damping: 40,
        restDelta: 0.001
    });

    const opacity = useTransform(smoothProgress, [0, 0.3], [1, 0]);

    return (
        <div className="fixed h-12 md:h-16 top-0 left-0 right-0 z-50 bg-transparent pointer-events-none">
            <motion.header
                style={{ opacity }}
                className="absolute inset-0 z-40 flex w-full px-4 md:px-12 text-[14px] leading-none tracking-[0.02em] font-variant-caps pointer-events-auto"
            >
                <div className="hidden md:flex flex-1 gap-10 items-center lg:gap-12">
                    <a className="atlas-web-mono text-meadow-900 flex items-center gap-1 cursor-pointer">
                        PRODUCTS
                        <div className="-mr-2">
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down"><path d="m6 9 6 6 6-6"></path></svg>
                        </div>
                    </a>
                    <a className="cursor-pointer">PRICING</a>
                    <a className="cursor-pointer">BLOG</a>
                </div>

                <div className="flex justify-center items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 84 15" className="text-meadow-900 h-5 md:h-6">
                        <path d="M9.15.003.451 12.124v1.733h1.74l8.698-6.928V.003zM10.89 11.777H8.801v2.078h2.087zM39.034.67v5.113h-.036C38.52 5.034 37.472 4.5 36.301 4.5c-2.413 0-4.099 1.906-4.099 4.81 0 2.601 1.562 4.775 4.135 4.775 1.029 0 2.218-.517 2.697-1.425h.035l.089 1.193h1.349V.67zM36.46 12.73c-1.739 0-2.715-1.497-2.715-3.439 0-1.977.976-3.474 2.715-3.474 1.757 0 2.59 1.515 2.59 3.474 0 1.925-.887 3.439-2.59 3.439m13.396-.196V7.742c0-.516-.088-1.015-.283-1.443-.409-.98-1.491-1.8-3.248-1.8-1.916 0-3.584 1.052-3.655 2.887h1.473c.089-1.122 1.1-1.639 2.182-1.639 1.225 0 2.023.606 2.023 1.853v.66l-2.821.195c-2.395.16-3.265 1.568-3.265 2.94 0 1.265.976 2.69 3.159 2.69 1.348 0 2.43-.588 2.98-1.497h.036l.16 1.265h2.218v-1.318zm-1.508-2.53c0 1.586-1.082 2.762-2.697 2.762-1.295 0-1.828-.73-1.828-1.515 0-1.122.994-1.568 1.988-1.639l2.537-.178zM70.263 4.5c-1.1 0-2.414.57-2.857 1.621h-.036l-.106-1.39h-1.33v9.122h1.525v-4.24c0-.766.035-1.657.337-2.334.408-.82 1.189-1.39 2.094-1.39C71.31 5.89 72 6.78 72 8.189v5.665h1.509V7.974c0-2.174-1.225-3.474-3.248-3.474m13.236 5.22c0-.018.036-.25.036-.57 0-2.459-1.384-4.65-4.117-4.65-2.715 0-4.258 2.298-4.258 4.828 0 2.298 1.366 4.757 4.223 4.757 2.058 0 3.637-1.23 3.921-2.975h-1.526c-.302 1.104-1.136 1.621-2.342 1.621-1.721 0-2.715-1.514-2.715-2.922V9.72zM79.4 5.8c1.668 0 2.467 1.283 2.502 2.637h-5.128C76.81 7.101 77.857 5.8 79.4 5.8m-23.74 6.735V.669h-3.301v1.265h1.74v10.601h-1.882v1.318h5.359v-1.318zm6.813 0V4.732h-3.282V6.05h1.72v6.485H58.96v1.318h5.483v-1.318zM64.407.669h-1.934v1.907h1.934zM26.134 8.847l.107-.16h2.714V3.128L21.361 13.89h-1.916v-.036L28.885.67h1.738v13.22h-1.668V9.987h-2.82z"></path>
                    </svg>
                </div>

                <div className="flex flex-1 items-center justify-end gap-2 md:gap-8">
                    <div className="flex items-center gap-2">
                        <div className="bg-pebble-50 text-meadow-50 hidden sm:inline-flex items-center justify-center gap-3 h-8 md:h-10 pl-5 pr-3.5 md:pr-6 rounded-[20px] cursor-pointer border border-pebble-200 whitespace-nowrap">
                            <p className="hidden md:block">WATCH DEMO</p>
                            <p className=" md:hidden">DEMO</p>
                            <div className="-mr-2.5 md:-mr-3.5 ml-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pebble-200">
                                <svg className="w-4 h-4" xmlns="http://www.w3.org/2000/svg" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M7 7.396c0-1.432 0-2.148.3-2.548a1.5 1.5 0 0 1 1.093-.597c.498-.035 1.1.352 2.305 1.126l7.162 4.604c1.045.672 1.567 1.008 1.748 1.435a1.5 1.5 0 0 1 0 1.168c-.18.427-.703.763-1.748 1.435l-7.162 4.604c-1.205.774-1.807 1.161-2.305 1.126A1.5 1.5 0 0 1 7.3 19.15C7 18.751 7 18.036 7 16.604z"></path>
                                </svg>
                            </div>
                        </div>
                        <div className="bg-meadow-50 text-white px-3.5 md:px-6 rounded-[20px] h-8 md:h-10 inline-flex items-center justify-center cursor-pointer whitespace-nowrap">
                            START FOR FREE
                        </div>
                    </div>
                    <button className="flex md:hidden -mr-3 size-12 cursor-pointer items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu"><line x1="4" x2="20" y1="12" y2="12"></line><line x1="4" x2="20" y1="6" y2="6"></line><line x1="4" x2="20" y1="18" y2="18"></line></svg>
                    </button>
                </div>
            </motion.header>
        </div>
    )
}

export default Header;