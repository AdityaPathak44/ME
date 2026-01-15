"use client";

import React from "react";
import { ScrollFloatElement } from "./glass-cards";
import ScrollReveal from "./scroll-reveal";
import { cn } from "@/lib/utils";

const AboutMe = () => {
    return (
        <div className="flex flex-col items-center justify-center py-20 px-4 w-full">
            {/* Section Title */}
            <ScrollReveal
                baseOpacity={0}
                enableBlur={true}
                baseRotation={5}
                blurStrength={10}
                textClassName="text-white text-5xl md:text-7xl font-bold tracking-tighter mb-12"
                rotationEnd="bottom center"
                wordAnimationEnd="bottom center"
            >
                ABOUT ME
            </ScrollReveal>

            {/* Glass Card Content */}
            <ScrollFloatElement className="w-full max-w-4xl">
                <div
                    className={cn(
                        "group relative overflow-hidden rounded-[2rem] transition-all duration-500",
                        "border-[1.5px] border-[#6CE946]/45",
                        "shadow-[0_0_25px_rgba(108,233,70,0.25)]",
                        "hover:shadow-[0_0_40px_rgba(108,233,70,0.4)]",
                        "p-8 md:p-12"
                    )}
                >
                    {/* Liquid Glass Background Layer - Reused from GlassCard */}
                    <div
                        className="absolute inset-0 z-0 bg-white/[0.08]"
                        style={{
                            backdropFilter: "blur(30px)",
                            filter: "url(#liquid-glass-v2)",
                            transform: "scale(1.2)",
                        }}
                    />

                    {/* Content Container */}
                    <div className="relative z-10 flex flex-col gap-8">
                        {/* Intro Paragraph */}
                        <div className="text-lg md:text-xl text-zinc-100 font-light leading-relaxed drop-shadow-sm">
                            <p>
                                I am currently pursuing a <span className="text-[#6CE946] font-medium">Computer Engineering</span> degree from the University of Mumbai, acting on a deep passion for <span className="text-[#6CE946] font-medium">Artificial Intelligence</span> and <span className="text-[#6CE946] font-medium">Machine Learning</span>.
                                Beyond strong core concepts, I enjoy building real software projects that turn intelligent ideas into practical solutions.
                                My technical foundation is anchored in <span className="text-[#6CE946] font-medium">Python</span> and <span className="text-[#6CE946] font-medium">SQL</span>, driven by a self-motivated desire to innovate.
                            </p>
                        </div>

                        {/* Bullet Lists */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-white/10">

                            {/* Technical Skills */}
                            <div className="space-y-3">
                                <h4 className="text-[#6CE946] font-bold text-lg tracking-wide uppercase opacity-90">Technical Skills</h4>
                                <ul className="space-y-2 text-zinc-300 font-light text-base">
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Python & SQL
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Core ML Concepts
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> React & JS
                                    </li>
                                </ul>
                            </div>

                            {/* Interests */}
                            <div className="space-y-3">
                                <h4 className="text-[#6CE946] font-bold text-lg tracking-wide uppercase opacity-90">Interests</h4>
                                <ul className="space-y-2 text-zinc-300 font-light text-base">
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Artificial Intelligence
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Machine Learning
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Problem Solving
                                    </li>
                                </ul>
                            </div>

                            {/* Soft Skills */}
                            <div className="space-y-3">
                                <h4 className="text-[#6CE946] font-bold text-lg tracking-wide uppercase opacity-90">Soft Skills</h4>
                                <ul className="space-y-2 text-zinc-300 font-light text-base">
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Communication
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Leadership
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#6CE946] shadow-[0_0_8px_#6CE946]"></span> Teamwork & Drive
                                    </li>
                                </ul>
                            </div>

                        </div>
                    </div>
                </div>
            </ScrollFloatElement>
        </div>
    );
};

export default AboutMe;
