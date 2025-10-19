"use client"

import { useEffect, useState } from "react"

export default function LoadingScreen({ onComplete }: { onComplete: () => void }) {
  const [dots, setDots] = useState("")

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length < 3 ? prev + "." : ""))
    }, 500)

    const timer = setTimeout(() => {
      clearInterval(interval)
      onComplete()
    }, 7000)

    return () => {
      clearInterval(interval)
      clearTimeout(timer)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 bg-gray-900 flex flex-col items-center justify-center z-50">
      {/* Animated quote */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-light text-white mb-4 animate-pulse">Waiting is Love</h1>
        <p className="text-lg text-gray-400">Loading your special moment{dots}</p>
      </div>

      {/* Loading animation */}
      <div className="flex gap-3 mb-8">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-3 h-3 bg-pink-400 rounded-full animate-bounce"
            style={{
              animationDelay: `${i * 0.2}s`,
            }}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="w-48 h-1 bg-gray-700 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-pink-400 to-purple-400 rounded-full"
          style={{
            animation: "progress 7s ease-in-out forwards",
          }}
        />
      </div>

      <style>{`
        @keyframes progress {
          from {
            width: 0%;
          }
          to {
            width: 100%;
          }
        }
      `}</style>
    </div>
  )
}
