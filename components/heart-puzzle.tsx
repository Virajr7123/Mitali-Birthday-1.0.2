"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"

export default function HeartPuzzle({ onComplete }: { onComplete: () => void }) {
  const [countdown, setCountdown] = useState(3)
  const [gameStarted, setGameStarted] = useState(false)
  const [won, setWon] = useState(false)
  const [centerClicked, setCenterClicked] = useState(false)

  // Countdown effect
  useEffect(() => {
    if (!gameStarted && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    }
    if (countdown === 0 && !gameStarted) {
      setGameStarted(true)
    }
  }, [countdown, gameStarted])

  // Transition to main content after victory
  useEffect(() => {
    if (won) {
      const timer = setTimeout(() => {
        onComplete()
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [won, onComplete])

  const handleCenterClick = () => {
    if (!centerClicked && gameStarted) {
      setCenterClicked(true)
      setTimeout(() => setWon(true), 600)
    }
  }

  // Grid positions: 0-8 (3x3)
  // Pre-filled: 0 (heart), 2 (x), 4 (x), 6 (x), 8 (heart)
  // Empty: 1, 3, 5, 7
  // Center: 4 (to be filled)
  const gridState = [
    { id: 0, type: "heart", filled: true },
    { id: 1, type: "x", filled: true },
    { id: 2, type: "x", filled: true },
    { id: 3, type: "x", filled: true },
    { id: 4, type: "empty", filled: false }, // Center - clickable
    { id: 5, type: "x", filled: true },
    { id: 6, type: "x", filled: true },
    { id: 7, type: "x", filled: true },
    { id: 8, type: "heart", filled: true },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-rose-50 to-pink-100 flex items-center justify-center p-4">
      <AnimatePresence mode="wait">
        {!gameStarted && countdown > 0 && (
          <motion.div
            key="countdown"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5 }}
            className="fixed inset-0 flex items-center justify-center z-50"
          >
            <motion.div
              key={countdown}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-9xl font-bold text-rose-500"
            >
              {countdown}
            </motion.div>
          </motion.div>
        )}

        {gameStarted && !won && (
          <motion.div
            key="game"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md"
          >
            <div className="text-center mb-8">
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl font-bold text-rose-600 mb-2"
              >
                Fill the heart to continue
              </motion.h1>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="text-rose-400"
              >
                Click the middle square
              </motion.p>
            </div>

            {/* Grid */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              className="grid grid-cols-3 gap-4 bg-white rounded-3xl p-6 shadow-2xl"
            >
              {gridState.map((cell) => (
                <motion.button
                  key={cell.id}
                  onClick={() => cell.id === 4 && handleCenterClick()}
                  disabled={cell.id !== 4 || centerClicked}
                  className={`aspect-square rounded-2xl border-2 flex items-center justify-center text-4xl transition-all ${
                    cell.id === 4
                      ? "border-rose-400 bg-gradient-to-br from-pink-50 to-rose-50 cursor-pointer hover:shadow-lg hover:scale-105"
                      : "border-rose-300 bg-white cursor-default"
                  } ${centerClicked && cell.id === 4 ? "bg-gradient-to-br from-rose-200 to-pink-200" : ""}`}
                  whileHover={cell.id === 4 && !centerClicked ? { scale: 1.05 } : {}}
                  whileTap={cell.id === 4 && !centerClicked ? { scale: 0.95 } : {}}
                >
                  {cell.type === "heart" && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      ❤️
                    </motion.div>
                  )}
                  {cell.type === "x" && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                      className="text-rose-400"
                    >
                      ✕
                    </motion.div>
                  )}
                  {cell.id === 4 && centerClicked && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: "spring", stiffness: 200 }}
                    >
                      ❤️
                    </motion.div>
                  )}
                </motion.button>
              ))}
            </motion.div>
          </motion.div>
        )}

        {won && (
          <motion.div
            key="victory"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none"
          >
            {/* Confetti-like hearts */}
            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                initial={{
                  opacity: 1,
                  x: 0,
                  y: 0,
                  scale: 1,
                }}
                animate={{
                  opacity: 0,
                  x: (Math.random() - 0.5) * 400,
                  y: (Math.random() - 0.5) * 400,
                  scale: 0,
                }}
                transition={{
                  duration: 2,
                  delay: Math.random() * 0.3,
                  ease: "easeOut",
                }}
                className="absolute text-4xl"
                style={{
                  left: "50%",
                  top: "50%",
                  marginLeft: "-1rem",
                  marginTop: "-1rem",
                }}
              >
                ❤️
              </motion.div>
            ))}

            {/* Victory message */}
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                delay: 0.2,
              }}
              className="text-center z-10"
            >
              <motion.div
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
                className="text-6xl font-bold text-rose-600 mb-4 drop-shadow-lg"
              >
                YOU WON ME FOREVER
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-2xl text-rose-400 font-semibold"
              >
                💕 Forever Yours 💕
              </motion.div>
            </motion.div>

            {/* Animated background glow */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.3, 0.6, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Number.POSITIVE_INFINITY,
              }}
              className="absolute inset-0 bg-gradient-to-r from-pink-300 via-rose-300 to-pink-300 rounded-full blur-3xl"
              style={{
                width: "400px",
                height: "400px",
                left: "50%",
                top: "50%",
                marginLeft: "-200px",
                marginTop: "-200px",
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
