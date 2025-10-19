"use client"

import { useEffect, useState } from "react"

export default function MatrixGrid({ onComplete }: { onComplete: () => void }) {
  const [displayText, setDisplayText] = useState("")
  const fullText = "Happy Birthday Mitali"

  useEffect(() => {
    let index = 0
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index))
        index++
      } else {
        clearInterval(interval)
        setTimeout(onComplete, 1500)
      }
    }, 80)

    return () => clearInterval(interval)
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-black z-40 flex items-center justify-center overflow-hidden">
      {/* Matrix grid background */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-pink-300 to-transparent"
            style={{
              top: `${(i / 20) * 100}%`,
              animation: `slideDown ${3 + i * 0.1}s linear infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center">
        <h1 className="text-6xl md:text-7xl font-bold text-pink-300 text-balance">
          <span className="animate-pulse">|</span>
        </h1>
      </div>

      <style>{`
        @keyframes slideDown {
          from {
            transform: translateY(-100%);
          }
          to {
            transform: translateY(100vh);
          }
        }
      `}</style>
    </div>
  )
}
