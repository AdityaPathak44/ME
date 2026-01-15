"use client"

import ModernAnimatedHero from "@/components/ui/modern-animated-hero-section";
import ScrollReveal from "@/components/ui/scroll-reveal";

const Main = () => {
    return (
        <main className="bg-black min-h-[200vh]">
            <ModernAnimatedHero />

            <div className="flex flex-col items-center justify-center min-h-screen py-20 px-4">
                <ScrollReveal
                    baseOpacity={0}
                    enableBlur={true}
                    baseRotation={5}
                    blurStrength={10}
                    textClassName="text-white text-6xl md:text-8xl font-bold tracking-tighter"
                    containerClassName="mb-10"
                    rotationEnd="bottom center"
                    wordAnimationEnd="bottom center"
                >
                    PROJECTS
                </ScrollReveal>

                <ScrollReveal
                    baseOpacity={0.2}
                    enableBlur={true}
                    baseRotation={2}
                    blurStrength={5}
                    textClassName="text-zinc-400 text-xl md:text-2xl max-w-2xl text-center font-light"
                >
                    A collection of innovative ideas turned into functional reality.
                </ScrollReveal>
            </div>
        </main >
    );
};

export default Main;
