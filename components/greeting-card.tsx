"use client"

import { useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

const pages = [
  {
    title: "A Letter From My Heart",
    content:
      "Dear Mitali,\n\nI wanted to write you something special on your birthday. Something that comes straight from my heart...",
  },
  {
    title: "Our Story",
    content:
      "It was really good meeting you in my life. Your touch, your smell, your presence is always elegant which used to trap me all the time.\n\nYour smile with those braces HAHAHA!",
  },
  {
    title: "What Your Eyes Told Me",
    content:
      "Yet you never looked at me, but your eyes still told me things you yourself didn't know.\n\nThey spoke volumes in silence.",
  },
  {
    title: "My Confession",
    content: "I LOVE YOU.\n\nIf God wishes, may we meet again in this lifetime or the next.",
  },
  {
    title: "A Special Timing",
    content:
      "And last thing you must be thinking... am I late to wish you? Or did I forget?\n\nWell, it's 6:30 PM right now. Just the exact time you were born.\n\nSo in fact, I am the 1st one to wish you! 🎂",
  },
  {
    title: "Forever Yours",
    content: "THANK YOU\n\nYOURS,\nVIRAJ",
  },
]

export default function GreetingCard() {
  const [currentPage, setCurrentPage] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [isFlipping, setIsFlipping] = useState(false)

  const handleNextPage = () => {
    if (currentPage < pages.length - 1 && !isFlipping) {
      setIsFlipping(true)
      setTimeout(() => {
        setCurrentPage(currentPage + 1)
        setIsFlipping(false)
      }, 600)
    }
  }

  const handlePrevPage = () => {
    if (currentPage > 0 && !isFlipping) {
      setIsFlipping(true)
      setTimeout(() => {
        setCurrentPage(currentPage - 1)
        setIsFlipping(false)
      }, 600)
    }
  }

  if (!isOpen) {
    return (
      <div className="flex flex-col items-center justify-center py-12">
        <div className="text-center mb-6">
          <p className="text-gray-600 text-lg mb-4">There's something special waiting for you...</p>
        </div>
        <button onClick={() => setIsOpen(true)} className="relative group">
          <div className="absolute inset-0 bg-gradient-to-r from-pink-400 to-purple-400 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
          <div className="relative px-8 py-6 bg-white rounded-lg shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-105">
            <div className="text-4xl mb-2">📖</div>
            <p className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500">
              Open the Greeting Card
            </p>
            <p className="text-sm text-gray-500 mt-2">Click to read the message</p>
          </div>
        </button>
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-4xl">
        {/* Book Container */}
        <div className="bg-gradient-to-b from-amber-50 to-amber-100 rounded-2xl shadow-2xl p-8 md:p-12">
          {/* Book Pages */}
          <div className="flex gap-4 md:gap-8 min-h-96">
            {/* Left Page */}
            <div className="flex-1 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg p-6 md:p-8 shadow-inner border-2 border-amber-200 relative overflow-hidden">
              <div
                className={`transition-all duration-600 ${isFlipping ? "opacity-0 scale-95" : "opacity-100 scale-100"}`}
              >
                <h2
                  className="text-2xl md:text-3xl font-bold text-amber-900 mb-6"
                  style={{ fontFamily: "var(--font-caveat)" }}
                >
                  {pages[currentPage].title}
                </h2>
                <p
                  className="text-base md:text-lg text-gray-800 leading-relaxed whitespace-pre-wrap"
                  style={{ fontFamily: "var(--font-caveat)" }}
                >
                  {pages[currentPage].content}
                </p>
              </div>
              {/* Page number */}
              <div className="absolute bottom-4 right-6 text-sm text-amber-700 font-semibold">
                Page {currentPage + 1} of {pages.length}
              </div>
            </div>

            {/* Right Page (Preview of next) */}
            <div className="hidden md:flex flex-1 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg p-8 shadow-inner border-2 border-amber-200 relative overflow-hidden opacity-60">
              <div className="text-center flex items-center justify-center h-full w-full">
                <p className="text-amber-400 text-lg font-semibold" style={{ fontFamily: "var(--font-caveat)" }}>
                  {currentPage < pages.length - 1 ? "Turn the page →" : "The End"}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 gap-4">
            <button
              onClick={handlePrevPage}
              disabled={currentPage === 0 || isFlipping}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
            >
              <ChevronLeft size={20} />
              <span className="hidden sm:inline">Previous</span>
            </button>

            {/* Progress Indicator */}
            <div className="flex gap-2">
              {pages.map((_, index) => (
                <div
                  key={index}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    index === currentPage ? "bg-gradient-to-r from-pink-500 to-purple-500 w-8" : "bg-gray-300 w-2"
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNextPage}
              disabled={currentPage === pages.length - 1 || isFlipping}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-400 to-purple-500 text-white rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105"
            >
              <span className="hidden sm:inline">Next</span>
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Instructions */}
          <div className="text-center mt-6 text-sm text-gray-600">
            <p>📖 Click the right arrow to turn pages and read the full message</p>
          </div>
        </div>
      </div>
    </div>
  )
}
