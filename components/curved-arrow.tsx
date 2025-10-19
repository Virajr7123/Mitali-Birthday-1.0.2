"use client"

import { motion } from "framer-motion"

export default function CurvedArrow() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex flex-col items-center justify-center"
    >
      {/* "Click me" text */}
      <motion.div
        className="text-center mb-3"
        animate={{
          y: [0, -6, 0],
        }}
        transition={{
          duration: 2,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        <p className="text-base md:text-lg font-caveat font-bold bg-gradient-to-r from-pink-500 via-rose-500 to-pink-600 bg-clip-text text-transparent drop-shadow-lg">
          Click me
        </p>
      </motion.div>

      {/* Curved arrow SVG - BOLDER */}
      <motion.svg
        width="70"
        height="90"
        viewBox="0 0 80 100"
        className="mx-auto"
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      >
        {/* Curved arrow path */}
        <defs>
          <linearGradient id="arrowGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ec4899" />
            <stop offset="50%" stopColor="#f43f5e" />
            <stop offset="100%" stopColor="#db2777" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Curved line */}
        <path
          d="M 40 10 Q 60 30 60 60"
          stroke="url(#arrowGradient)"
          strokeWidth="6"
          fill="none"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* Arrow head - right side */}
        <path d="M 60 60 L 48 48 L 52 68" fill="url(#arrowGradient)" filter="url(#glow)" strokeWidth="1" />

        {/* Decorative dots along the curve */}
        <circle cx="40" cy="15" r="3.5" fill="url(#arrowGradient)" opacity="0.6" />
        <circle cx="48" cy="25" r="3.5" fill="url(#arrowGradient)" opacity="0.7" />
        <circle cx="55" cy="40" r="3.5" fill="url(#arrowGradient)" opacity="0.8" />
      </motion.svg>

      {/* Pulsing glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(236, 72, 153, 0.4) 0%, transparent 70%)",
          width: "100px",
          height: "100px",
          left: "-15px",
          top: "-5px",
        }}
        animate={{
          scale: [1, 1.4, 1],
          opacity: [0.6, 0.2, 0.6],
        }}
        transition={{
          duration: 2.5,
          repeat: Number.POSITIVE_INFINITY,
          ease: "easeInOut",
        }}
      />
    </motion.div>
  )
}
