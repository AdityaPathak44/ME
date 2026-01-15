"use client"

import MatrixRain from "@/components/ui/matrix-rain";
import HeroText from "@/components/ui/hero-text";
import ScrollReveal from "@/components/ui/scroll-reveal";
import { GlassCard, ScrollFloatElement } from "@/components/ui/glass-cards";
import AboutMe from "@/components/ui/about-me";
import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { InteractiveHoverButton } from "@/components/ui/interactive-hover-button";
import { FloatingNav } from "@/components/ui/floating-navbar";

const Main = () => {
  const handleResumeClick = () => {
    const link = document.createElement("a");
    link.href = "/MY_RESUME__.pdf";
    link.download = "Aditya_Pathak_Resume.pdf";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <main className="relative min-h-[200vh] bg-black">
      {/* Fixed Background - Raining Effect */}
      <div className="fixed inset-0 z-0">
        <MatrixRain />
      </div>

      {/* Global SVG Filter for Fluid Glass Refraction */}
      <svg style={{ position: 'absolute', width: 0, height: 0, pointerEvents: 'none' }}>
        <defs>
          <filter id="liquid-glass-mobile-v2">
            <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" result="noise" />
            <feDisplacementMap in="blur" in2="noise" scale="15" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <filter id="liquid-glass-v2">
            <feGaussianBlur in="SourceGraphic" stdDeviation="30" result="blur" />
            <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise" />
            <feDisplacementMap in="blur" in2="noise" scale="35" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      {/* Scrollable Content */}
      <div className="relative z-10">
        <FloatingNav />

        {/* Hero Section */}
        <section id="home">
          <HeroText />
        </section>

        {/* Main Content Sections */}
        <div className="flex flex-col items-center justify-center min-h-screen py-20 px-4 space-y-32">

          <section id="about" className="w-full flex justify-center">
            <AboutMe />
          </section>

          <section id="projects" className="w-full flex flex-col items-center">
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

            {/* Projects Grid */}
            <div className="mt-16 grid w-full max-w-7xl grid-cols-1 gap-8 px-4 md:grid-cols-2 lg:grid-cols-3">
              {/* RCV */}
              <ScrollFloatElement>
                <GlassCard
                  title="Ranked Choice Voting System (RCV)"
                  description="Automates instant-runoff elections using ranked ballots, eliminating weakest candidates and redistributing votes until a final winner emerges."
                  tech={["Python", "File I/O", "Algorithm Design"]}
                  githubLink="#"
                  type="project"
                />
              </ScrollFloatElement>

              {/* Stock Market */}
              <ScrollFloatElement>
                <GlassCard
                  title="Stock Market Prediction System"
                  description="Fetches historical data and predicts short-term up/down direction using pattern heuristics and moving averages."
                  tech={["Python", "Pandas", "yFinance", "ML Basics"]}
                  githubLink="#"
                  type="project"
                />
              </ScrollFloatElement>

              {/* Password Vault */}
              <ScrollFloatElement>
                <GlassCard
                  title="Password Login Vault"
                  description="Secure credential vault using SQLite that auto-opens and logs into apps with stored details, plus time-based greeting."
                  tech={["Python", "SQLite3", "Selenium"]}
                  githubLink="#"
                  type="project"
                />
              </ScrollFloatElement>
            </div>
          </section>

          <section id="contact" className="w-full flex flex-col items-center">
            {/* Contact Section */}
            <ScrollReveal
              baseOpacity={0}
              enableBlur={true}
              baseRotation={5}
              blurStrength={10}
              textClassName="text-white text-5xl md:text-7xl font-bold tracking-tighter mb-12"
              rotationEnd="bottom center"
              wordAnimationEnd="bottom center"
            >
              CONTACT ME
            </ScrollReveal>

            {/* Contact Cards Grid */}
            <div className="grid w-full max-w-7xl grid-cols-1 gap-6 px-4 md:grid-cols-2 lg:grid-cols-4">
              {/* LinkedIn */}
              <ScrollFloatElement>
                <GlassCard
                  title="LinkedIn"
                  description="Connect with me professionally."
                  type="contact"
                  icon={<Linkedin size={40} />}
                  onClick={() => window.open("https://www.linkedin.com/in/aditya-pathak-7b5788396/", "_blank")}
                />
              </ScrollFloatElement>

              {/* GitHub */}
              <ScrollFloatElement>
                <GlassCard
                  title="GitHub"
                  description="Explore my repositories."
                  type="contact"
                  icon={<Github size={40} />}
                  onClick={() => window.open("https://github.com/AdityaPathak44", "_blank")}
                />
              </ScrollFloatElement>

              {/* Email */}
              <ScrollFloatElement>
                <GlassCard
                  title="Email"
                  description="adityapathak4848@gmail.com"
                  type="contact"
                  icon={<Mail size={40} />}
                  onClick={() => window.location.href = "mailto:adityapathak4848@gmail.com"}
                />
              </ScrollFloatElement>

              {/* Phone */}
              <ScrollFloatElement>
                <GlassCard
                  title="Phone"
                  description="+91 8828686071"
                  type="contact"
                  icon={<Phone size={40} />}
                  onClick={() => window.location.href = "tel:+918828686071"}
                />
              </ScrollFloatElement>
            </div>

            {/* Resume Button */}
            <div className="mt-12">
              <InteractiveHoverButton
                text="RESUME"
                onClick={handleResumeClick}
                className="w-48 bg-white dark:bg-black text-black dark:text-white border dark:border-white/[0.2]"
              />
            </div>
          </section>

          <div className="h-[20vh]" /> {/* Spacer for Scroll Completion */}
        </div>
      </div>
    </main>
  );
};

export default Main;
