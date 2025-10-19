"use client"

import { useEffect, useState } from "react"

export default function BirthdayCard() {
  const [animate, setAnimate] = useState(false)

  useEffect(() => {
    setAnimate(true)
  }, [])

  return (
    <div className="text-center mb-8 animate-bounce">
      <h1 className="text-6xl md:text-7xl font-bold mb-4 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
        Happy Birthday
      </h1>
      <h2 className="text-5xl md:text-6xl font-bold text-pink-600 mb-6 drop-shadow-lg">Mitali! 🎉</h2>
      <p className="text-xl md:text-2xl text-purple-700 font-semibold mb-4">
        Wishing you a day filled with joy, laughter, and wonderful moments!
      </p>
      <div className="flex justify-center gap-4 text-4xl">
        <span className="animate-bounce" style={{ animationDelay: "0s" }}>
          🎂
        </span>
        <span className="animate-bounce" style={{ animationDelay: "0.2s" }}>
          🎈
        </span>
        <span className="animate-bounce" style={{ animationDelay: "0.4s" }}>
          🎁
        </span>
        <span className="animate-bounce" style={{ animationDelay: "0.6s" }}>
          ⭐
        </span>
        <span className="animate-bounce" style={{ animationDelay: "0.8s" }}>
          🎊
        </span>
      </div>
    </div>
  )
}
