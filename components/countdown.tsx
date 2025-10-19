"use client"

import { useEffect, useState } from "react"
import HeartParticles from "./heart-particles"

export default function Countdown({ onComplete }: { onComplete: () => void }) {
  const [count, setCount] = useState(3)
  const [showMessage, setShowMessage] = useState(false)

  useEffect(() => {
    if (count > 0) {
      const timer = setTimeout(() => {
        setCount(count - 1)
      }, 1000)
      return () => clearTimeout(timer)
    } else {
      setShowMessage(true)
      setTimeout(onComplete, 2000)
    }
  }, [count, onComplete])

  return (
    <div className="fixed inset-0 bg-black z-40 flex items-center justify-center overflow-hidden">
      {/* Countdown number */}
      {count > 0 && (
        <div
          className="text-9xl md:text-[200px] font-bold text-pink-600 animate-pulse"
          style={{
            animation: `zoomInOut 1s ease-in-out`,
          }}
        >
          {count}
        </div>
      )}

      {showMessage && (
        <>
          <HeartParticles />
          <div className="absolute inset-0 flex items-center justify-center">
            <h1 className="text-5xl md:text-6xl font-bold text-pink-400">Happy Birthday Mitali</h1>
          </div>
        </>
      )}

      <style>{`
        @keyframes zoomInOut {
          0% {
            transform: scale(0.5);
            opacity: 0;
          }
          50% {
            transform: scale(1.2);
            opacity: 1;
          }
          100% {
            transform: scale(1);
            opacity: 1;
          }
        }
      `}</style>
    </div>
  )
}
