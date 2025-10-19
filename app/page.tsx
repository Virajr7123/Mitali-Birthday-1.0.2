"use client"

import { useEffect, useState } from "react"
import Confetti from "@/components/confetti"
import BirthdayCard from "@/components/birthday-card"
import WishesSection from "@/components/wishes-section"
import CakeAnimation from "@/components/cake-animation"
import GreetingCard from "@/components/greeting-card"
import LoadingScreen from "@/components/loading-screen"
import MatrixGrid from "@/components/matrix-grid"
import Countdown from "@/components/countdown"
import HeartPuzzle from "@/components/heart-puzzle"
import MemoriesSlider from "@/components/memories-slider"
import GmailContact from "@/components/gmail-contact"
import CurvedArrow from "@/components/curved-arrow"
import OrientationGuard from "@/components/orientation-guard"

export default function Home() {
  const [showConfetti, setShowConfetti] = useState(false)
  const [stage, setStage] = useState<"loading" | "matrix" | "countdown" | "puzzle" | "content">("loading")

  useEffect(() => {
    setShowConfetti(true)
  }, [])

  return (
    <OrientationGuard>
      <main className="min-h-screen bg-gradient-to-br from-pink-100 via-purple-100 to-blue-100 overflow-hidden">
        {stage === "content" && <CurvedArrow />}

        {stage === "loading" && <LoadingScreen onComplete={() => setStage("matrix")} />}
        {stage === "matrix" && <MatrixGrid onComplete={() => setStage("countdown")} />}
        {stage === "countdown" && <Countdown onComplete={() => setStage("puzzle")} />}
        {stage === "puzzle" && <HeartPuzzle onComplete={() => setStage("content")} />}

        {/* Main content - shown after intro animations */}
        {stage === "content" && (
          <>
            {showConfetti && <Confetti />}

            <div className="flex flex-col items-center justify-center min-h-screen px-4 py-8">
              <BirthdayCard />
              <CakeAnimation />
              <WishesSection />
              <MemoriesSlider />
              <GreetingCard />
              <GmailContact />
            </div>
          </>
        )}
      </main>
    </OrientationGuard>
  )
}
