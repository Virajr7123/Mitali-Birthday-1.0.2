"use client"

import type React from "react"

import { useEffect, useState } from "react"

export default function OrientationGuard({ children }: { children: React.ReactNode }) {
  const [isPortrait, setIsPortrait] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    // Check if device is mobile
    const checkMobile = () => {
      const isMobileDevice =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
        window.innerWidth < 768

      setIsMobile(isMobileDevice)
    }

    // Check orientation
    const checkOrientation = () => {
      const isPortraitMode = window.innerHeight > window.innerWidth
      setIsPortrait(isPortraitMode)
    }

    checkMobile()
    checkOrientation()

    // Listen for orientation changes
    window.addEventListener("orientationchange", checkOrientation)
    window.addEventListener("resize", checkOrientation)

    return () => {
      window.removeEventListener("orientationchange", checkOrientation)
      window.removeEventListener("resize", checkOrientation)
    }
  }, [])

  if (!mounted) return <>{children}</>

  // Show warning only if mobile AND in portrait mode
  if (isMobile && isPortrait) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 flex items-center justify-center z-50 overflow-hidden">
        <div className="flex flex-col items-center justify-center gap-8 px-6">
          {/* Rotating Phone Icon */}
          <div className="relative w-32 h-40 animate-bounce">
            <svg
              className="w-full h-full animate-spin"
              style={{ animationDuration: "3s" }}
              viewBox="0 0 100 160"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Phone body */}
              <rect x="15" y="10" width="70" height="140" rx="8" stroke="url(#gradient)" strokeWidth="3" />
              {/* Phone screen */}
              <rect x="22" y="20" width="56" height="110" rx="4" fill="url(#screenGradient)" opacity="0.3" />
              {/* Phone notch */}
              <rect x="35" y="20" width="30" height="8" rx="2" fill="url(#gradient)" />

              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="50%" stopColor="#a855f7" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
                <linearGradient id="screenGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#3b82f6" />
                </linearGradient>
              </defs>
            </svg>

            {/* Rotation arrows */}
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                className="w-20 h-20 animate-spin"
                style={{ animationDuration: "2s", animationDirection: "reverse" }}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M50 20 L60 35 L50 30 M50 80 L40 65 L50 70"
                  stroke="#a855f7"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M20 50 L35 40 L30 50 M80 50 L65 60 L70 50"
                  stroke="#ec4899"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Text */}
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 bg-clip-text text-transparent">
              Rotate Your Screen
            </h1>
            <p className="text-lg md:text-xl text-gray-700 font-medium max-w-xs">
              Please rotate your device to landscape mode to experience this magical birthday celebration! 🎉
            </p>
          </div>

          {/* Decorative elements */}
          <div className="flex gap-4 mt-4">
            <div className="w-3 h-3 rounded-full bg-pink-500 animate-pulse" />
            <div className="w-3 h-3 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: "0.2s" }} />
            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse" style={{ animationDelay: "0.4s" }} />
          </div>
        </div>
      </div>
    )
  }

  return <>{children}</>
}
