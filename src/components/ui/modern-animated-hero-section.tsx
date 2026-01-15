"use client"

import type React from "react"
import { useState, useEffect, useCallback, useRef } from "react"

// --- Text Scramble Logic ---
class TextScramble {
    el: HTMLElement
    chars: string
    queue: Array<{
        from: string
        to: string
        start: number
        end: number
        char?: string
    }>
    frame: number
    frameRequest: number
    resolve: (value: void | PromiseLike<void>) => void

    constructor(el: HTMLElement) {
        this.el = el
        this.chars = '!<>-_\\/[]{}—=+*^?#@$%&'
        this.queue = []
        this.frame = 0
        this.frameRequest = 0
        this.resolve = () => { }
        this.update = this.update.bind(this)
    }

    setText(newText: string) {
        const oldText = this.el.innerText
        const length = Math.max(oldText.length, newText.length)
        const promise = new Promise<void>((resolve) => (this.resolve = resolve))
        this.queue = []

        for (let i = 0; i < length; i++) {
            const from = oldText[i] || ""
            const to = newText[i] || ""
            const start = Math.floor(Math.random() * 40)
            const end = start + Math.floor(Math.random() * 40)
            this.queue.push({ from, to, start, end })
        }

        cancelAnimationFrame(this.frameRequest)
        this.frame = 0
        this.update()
        return promise
    }

    update() {
        let output = ""
        let complete = 0

        for (let i = 0, n = this.queue.length; i < n; i++) {
            let { from, to, start, end, char } = this.queue[i]
            if (this.frame >= end) {
                complete++
                output += to
            } else if (this.frame >= start) {
                if (!char || Math.random() < 0.28) {
                    char = this.chars[Math.floor(Math.random() * this.chars.length)]
                    this.queue[i].char = char
                }
                output += `<span class="scramble-char">${char}</span>`
            } else {
                output += from
            }
        }

        this.el.innerHTML = output
        if (complete === this.queue.length) {
            this.resolve()
        } else {
            this.frameRequest = requestAnimationFrame(this.update)
            this.frame++
        }
    }
}

// --- Raining Letters Interfaces ---
interface Character {
    char: string
    x: number
    y: number
    speed: number
}

const ModernAnimatedHero: React.FC = () => {
    // --- Text Scramble State ---
    const elementRef = useRef<HTMLDivElement>(null)
    const scramblerRef = useRef<TextScramble | null>(null)
    const [textMounted, setTextMounted] = useState(false)

    // --- Raining Letters State ---
    const [characters, setCharacters] = useState<Character[]>([])
    const [activeIndices, setActiveIndices] = useState<Set<number>>(new Set())

    // 1. Initialize Text Scramble
    useEffect(() => {
        if (elementRef.current && !scramblerRef.current) {
            scramblerRef.current = new TextScramble(elementRef.current)
            setTextMounted(true)
        }
    }, [])

    // 2. Run Text Scramble Loop
    useEffect(() => {
        if (textMounted && scramblerRef.current) {
            const phrases = [
                { text: "ADITYA", duration: 2000 },
                { text: "Computer Engineer", duration: 400 },
                { text: "Turning Ideas Into Software", duration: 800 },
                { text: "Learning, Growing, Evolving", duration: 800 },
                { text: "ADITYA", duration: 2000 },
            ]

            let counter = 0
            const next = () => {
                if (scramblerRef.current) {
                    scramblerRef.current.setText(phrases[counter].text).then(() => {
                        setTimeout(next, phrases[counter].duration)
                    })
                    counter = (counter + 1) % phrases.length
                }
            }
            next()
        }
    }, [textMounted])

    // 3. Initialize Raining Characters
    const createCharacters = useCallback(() => {
        const allChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"
        const charCount = 300
        const newCharacters: Character[] = []

        for (let i = 0; i < charCount; i++) {
            newCharacters.push({
                char: allChars[Math.floor(Math.random() * allChars.length)],
                x: Math.random() * 100,
                y: Math.random() * 100,
                speed: 0.1 + Math.random() * 0.3,
            })
        }
        return newCharacters
    }, [])

    useEffect(() => {
        setCharacters(createCharacters())
    }, [createCharacters])

    // 4. Flicker Logic for Raining Letters
    useEffect(() => {
        const updateActiveIndices = () => {
            const newActiveIndices = new Set<number>()
            const numActive = Math.floor(Math.random() * 3) + 3
            for (let i = 0; i < numActive; i++) {
                newActiveIndices.add(Math.floor(Math.random() * characters.length))
            }
            setActiveIndices(newActiveIndices)
        }
        const flickerInterval = setInterval(updateActiveIndices, 50)
        return () => clearInterval(flickerInterval)
    }, [characters.length])

    // 5. Animation Loop for Raining Letters
    useEffect(() => {
        let animationFrameId: number
        const updatePositions = () => {
            setCharacters((prevChars) =>
                prevChars.map((char) => ({
                    ...char,
                    y: char.y + char.speed,
                    ...(char.y >= 100 && {
                        y: -5,
                        x: Math.random() * 100,
                        char: "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?"[
                            Math.floor(Math.random() * "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{}|;:,.<>?".length)
                        ],
                    }),
                }))
            )
            animationFrameId = requestAnimationFrame(updatePositions)
        }
        animationFrameId = requestAnimationFrame(updatePositions)
        return () => cancelAnimationFrame(animationFrameId)
    }, [])

    return (
        <div className="relative w-full h-screen bg-black overflow-hidden flex flex-col items-center justify-center">

            {/* Raining Characters Background */}
            <div className="absolute inset-0 z-0">
                {characters.map((char, index) => (
                    <span
                        key={index}
                        className={`absolute text-xs transition-colors duration-100 ${activeIndices.has(index)
                                ? "text-[#00ff00] text-base scale-125 z-10 font-bold animate-pulse"
                                : "text-slate-600 font-light"
                            }`}
                        style={{
                            left: `${char.x}%`,
                            top: `${char.y}%`,
                            transform: `translate(-50%, -50%) ${activeIndices.has(index) ? "scale(1.25)" : "scale(1)"}`,
                            textShadow: activeIndices.has(index)
                                ? "0 0 8px rgba(255,255,255,0.8), 0 0 12px rgba(255,255,255,0.4)"
                                : "none",
                            opacity: activeIndices.has(index) ? 1 : 0.4,
                            transition: "color 0.1s, transform 0.1s, text-shadow 0.1s",
                            willChange: "transform, top",
                            fontSize: "1.2rem", // Adjusted size for background
                        }}
                    >
                        {char.char}
                    </span>
                ))}
            </div>

            {/* Foreground Hero Text */}
            <div className="z-20 flex flex-col items-center">
                <h1 className="text-white font-light text-center sm:text-5xl md:text-6xl lg:text-7xl mb-4">
                    Hi, I'm
                </h1>
                <div
                    ref={elementRef}
                    className="text-[#6CE946] font-bold text-center sm:text-5xl md:text-6xl lg:text-7xl"
                    style={{
                        textShadow: "0 0 20px rgba(108, 233, 70, 0.5), 0 0 40px rgba(108, 233, 70, 0.3)",
                    }}
                >
                    ADITYA
                </div>
            </div>

            <style jsx global>{`
        .scramble-char {
          color: #6CE946;
          opacity: 0.7;
        }
      `}</style>
        </div>
    )
}

export default ModernAnimatedHero
