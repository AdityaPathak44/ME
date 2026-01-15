"use client";

import React, { useState } from "react";
import {
    motion,
    AnimatePresence,
    useScroll,
    useMotionValueEvent,
} from "framer-motion";
import { cn } from "@/lib/utils";
import { House, User, Folder, Phone } from "lucide-react";

export const FloatingNav = ({
    className,
}: {
    className?: string;
}) => {
    const { scrollY } = useScroll();
    const [visible, setVisible] = useState(true);

    // Scroll aware logic
    useMotionValueEvent(scrollY, "change", (current) => {
        if (typeof current === "number") {
            let direction = current - scrollY.getPrevious()!;

            // Always visible at the very top (e.g. hero section)
            if (scrollY.get() < 50) {
                setVisible(true);
            } else {
                if (direction < 0) {
                    // Scrolling Up -> Show
                    setVisible(true);
                } else {
                    // Scrolling Down -> Hide
                    setVisible(false);
                }
            }
        }
    });

    const navItems = [
        {
            name: "Home",
            link: "#home",
            icon: <House className="h-5 w-5" />,
        },
        {
            name: "About Me",
            link: "#about",
            icon: <User className="h-5 w-5" />,
        },
        {
            name: "Projects",
            link: "#projects",
            icon: <Folder className="h-5 w-5" />,
        },
        {
            name: "Contact Me",
            link: "#contact",
            icon: <Phone className="h-5 w-5" />,
        },
    ];

    const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
        e.preventDefault();
        const targetId = href.replace("#", "");
        const elem = document.getElementById(targetId);
        if (elem) {
            elem.scrollIntoView({ behavior: "smooth" });
        }
    };

    return (
        <AnimatePresence mode="wait">
            <motion.div
                initial={{
                    opacity: 0,
                    y: -100, // Start hidden above
                }}
                animate={{
                    y: visible ? 0 : -100,
                    opacity: visible ? 1 : 0,
                }}
                transition={{
                    duration: 0.3,
                    ease: "easeInOut",
                }}
                className={cn(
                    "flex fixed top-6 inset-x-0 mx-auto z-[5000] max-w-fit items-center justify-center space-x-1",
                    "rounded-full border border-white/10 px-2 py-2",
                    "bg-black/30 backdrop-blur-md", // Glassmorphism
                    "shadow-[0px_2px_3px_-1px_rgba(0,0,0,0.1),0px_1px_0px_0px_rgba(25,28,33,0.02),0px_0px_0px_1px_rgba(25,28,33,0.08)]",
                    "transition-all duration-500 hover:border-[#6CE946]/50 hover:shadow-[0_0_20px_rgba(108,233,70,0.3)]", // Neon Glow on Container Hover
                    className
                )}
            >
                {navItems.map((navItem, idx) => (
                    <a
                        key={`link=${idx}`}
                        href={navItem.link}
                        onClick={(e) => handleScroll(e, navItem.link)}
                        className={cn(
                            "group relative flex items-center justify-center rounded-full px-4 py-2 transition-all duration-300",
                            "text-neutral-300 hover:text-[#6CE946] hover:bg-white/5"
                        )}
                    >
                        {/* Icon */}
                        <span className="relative z-10">{navItem.icon}</span>

                        {/* Expands on Hover (Desktop Only) */}
                        <span className="hidden max-w-0 overflow-hidden pl-0 text-sm font-medium transition-all duration-300 group-hover:max-w-[100px] group-hover:pl-2 sm:block whitespace-nowrap">
                            {navItem.name}
                        </span>
                    </a>
                ))}
            </motion.div>
        </AnimatePresence>
    );
};
