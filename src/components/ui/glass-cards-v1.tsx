"use client"

import React, { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";
import { Github, ExternalLink, Linkedin, Mail, Phone } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

// --- Animation Wrapper ---
interface ScrollFloatElementProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

export const ScrollFloatElement: React.FC<ScrollFloatElementProps> = ({ children, className, delay = 0 }) => {
    const elRef = useRef<HTMLDivElement>(null);
    const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? React.useLayoutEffect : React.useEffect;

    useIsomorphicLayoutEffect(() => {
        const el = elRef.current;
        if (!el) return;

        gsap.fromTo(
            el,
            {
                opacity: 0,
                scale: 2.0, // Start large (1.8-2.2 requested)
                willChange: 'opacity, transform'
            },
            {
                ease: 'power3.out',
                opacity: 1,
                scale: 1,
                scrollTrigger: {
                    trigger: el,
                    start: 'top bottom-=10%', // Trigger earlier than text to let it drift in
                    end: 'top center',
                    scrub: 1, // Fluid smoothing
                }
            }
        );

        return () => {
            // Cleanup if needed (ScrollTrigger automatically kills usually, but good practice)
        };
    }, []);

    return (
        <div ref={elRef} className={cn("", className)}>
            {children}
        </div>
    );
};

// --- Glass Card Component ---
interface GlassCardProps {
    title: string;
    description?: string;
    tech?: string[]; // Array of tech names
    githubLink?: string;
    demoLink?: string;
    icon?: React.ReactNode; // For contact cards
    onClick?: () => void;
    className?: string;
    type?: 'project' | 'contact';
}

export const GlassCard: React.FC<GlassCardProps> = ({
    title,
    description,
    tech,
    githubLink,
    demoLink,
    icon,
    onClick,
    className,
    type = 'project'
}) => {
    return (
        <div
            onClick={onClick}
            className={cn(
                "group relative overflow-hidden rounded-[2rem] transition-all duration-500",
                "border-[1.5px] border-[#6CE946]/45",
                "shadow-[0_0_25px_rgba(108,233,70,0.25)]",
                "hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(108,233,70,0.4)]",
                onClick ? "cursor-pointer" : "",
                className
            )}
        >
            {/* Liquid Glass Background Layer */}
            {/* This layer applies the blur to the background, and then distorts that blurred result */}
            <div
                className="absolute inset-0 z-0 bg-white/[0.12] backdrop-blur-[30px]"
                style={{
                    filter: "url(#liquid-glass-filter)",
                    // Ensure the layer extends slightly beyond to handle edge distortion artifacting
                    transform: "scale(1.1)",
                }}
            />
            {/* Inner Glow / Neon Border Effect Handled by Container */}

            {/* Icon for Contact Cards */}
            {icon && (
                <div className="relative z-10 mb-4 text-[#6CE946] transition-transform duration-300 group-hover:scale-110">
                    {icon}
                </div>
            )}

            {/* Content */}
            <div className="relative z-10 p-8">
                <h3 className="mb-2 text-2xl font-bold text-white group-hover:text-[#6CE946] transition-colors shadow-black drop-shadow-md">
                    {title}
                </h3>

                {description && (
                    <p className="mb-4 text-sm leading-relaxed text-zinc-100 font-medium drop-shadow-sm">
                        {description}
                    </p>
                )}

                {/* Tech Stack Pills */}
                {tech && tech.length > 0 && (
                    <div className="mb-6 flex flex-wrap gap-2">
                        {tech.map((t, i) => (
                            <span key={i} className="rounded-full bg-black/40 px-3 py-1 text-xs font-medium text-[#6CE946] border border-[#6CE946]/20 backdrop-blur-md">
                                {t}
                            </span>
                        ))}
                    </div>
                )}

                {/* Buttons (Project Only) */}
                {type === 'project' && (
                    <div className="flex gap-3 mt-auto">
                        {githubLink && (
                            <a
                                href={githubLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-lg bg-black/50 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#6CE946] hover:text-black border border-white/10 hover:border-[#6CE946]"
                            >
                                <Github size={16} /> Code
                            </a>
                        )}
                        {demoLink ? (
                            <a
                                href={demoLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-2 rounded-lg bg-[#6CE946]/10 px-4 py-2 text-sm font-semibold text-[#6CE946] transition-colors hover:bg-[#6CE946] hover:text-black border border-[#6CE946]/30"
                            >
                                <ExternalLink size={16} /> Demo
                            </a>
                        ) : (
                            <button disabled className="flex items-center gap-2 rounded-lg bg-white/5 px-4 py-2 text-sm font-semibold text-zinc-400 cursor-not-allowed border border-white/5">
                                <ExternalLink size={16} /> Demo
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Liquid Refraction Filter */}
            <svg style={{ position: 'absolute', width: 0, height: 0 }}>
                <defs>
                    <filter id="liquid-glass-filter">
                        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" result="noise" />
                        <feDisplacementMap in="SourceGraphic" in2="noise" scale="20" xChannelSelector="R" yChannelSelector="G" />
                    </filter>
                </defs>
            </svg>
        </div>
    );
};
