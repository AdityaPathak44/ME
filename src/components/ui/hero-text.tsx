"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"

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

interface HeroTextProps {
    children?: React.ReactNode;
}

const HeroText: React.FC<HeroTextProps> = ({ children }) => {
    // --- Text Scramble State ---
    const elementRef = useRef<HTMLDivElement>(null)
    const scramblerRef = useRef<TextScramble | null>(null)
    const [textMounted, setTextMounted] = useState(false)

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

    return (
        <div className="flex flex-col items-center justify-center min-h-screen">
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
                <div className="mt-8">
                    {children}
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

export default HeroText
