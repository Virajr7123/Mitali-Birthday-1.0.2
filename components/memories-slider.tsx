"use client"

import { useEffect, useRef, useState } from "react"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface Memory {
  id: number
  title: string
  description: string
  tenorId?: string
  isSpecial?: boolean
}

const memories: Memory[] = [
  {
    id: 1,
    title: "Waiting for you at Station",
    description: "Those moments waiting for you felt like forever, but worth every second.",
    tenorId: "2952581646349887004",
  },
  {
    id: 2,
    title: "Time spent on stairs",
    description: "Our conversations on those stairs, just you and me.",
    tenorId: "2592649324383853718",
  },
  {
    id: 3,
    title: "Holding your hand for the first time",
    description: "In the lift with your permission, we both were so happy that day.",
    tenorId: "6564077739834168838",
  },
  {
    id: 4,
    title: "You making me Cards",
    description: "Every card you made was a piece of your heart.",
    tenorId: "13670895883684846060",
  },
  {
    id: 5,
    title: "Talking to you all day long",
    description: "Hours of conversations that made my days complete.",
    tenorId: "18400699296695569750",
  },
  {
    id: 6,
    title: "Your Forever",
    description: "Everything feels like a dream from which I don't want to wake up ever ❤️",
    isSpecial: true,
  },
]

export default function MemoriesSlider() {
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [canScrollLeft, setCanScrollLeft] = useState(false)
  const [canScrollRight, setCanScrollRight] = useState(true)

  useEffect(() => {
    const script = document.createElement("script")
    script.src = "https://tenor.com/embed.js"
    script.async = true
    document.body.appendChild(script)

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script)
      }
    }
  }, [])

  const checkScroll = () => {
    if (scrollContainerRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollContainerRef.current
      setCanScrollLeft(scrollLeft > 0)
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10)
    }
  }

  useEffect(() => {
    checkScroll()
    window.addEventListener("resize", checkScroll)
    return () => window.removeEventListener("resize", checkScroll)
  }, [])

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const scrollAmount = 400
      scrollContainerRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      })
      setTimeout(checkScroll, 300)
    }
  }

  return (
    <div className="mt-16 w-full max-w-6xl mx-auto px-4">
      <h3 className="text-3xl md:text-4xl font-bold text-center text-purple-700 mb-2">Our Memories Together 💕</h3>
      <p className="text-center text-gray-600 mb-8">Swipe to relive our beautiful moments</p>

      <div className="relative group">
        {/* Left Arrow */}
        {canScrollLeft && (
          <button
            onClick={() => scroll("left")}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-gradient-to-r from-pink-500 to-purple-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 md:opacity-0 group-hover:opacity-100"
            aria-label="Scroll left"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        {/* Scrollable Container */}
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto scroll-smooth pb-4 px-2"
          style={{
            scrollBehavior: "smooth",
            scrollbarWidth: "thin",
            scrollbarColor: "rgba(236, 72, 153, 0.5) transparent",
          }}
        >
          {memories.map((memory, index) => (
            <div
              key={memory.id}
              className="flex-shrink-0 w-80 md:w-96"
              style={{
                animation: `slideInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden border-2 border-pink-200 h-full flex flex-col hover:scale-105 transform">
                {/* GIF Container */}
                <div className="w-full h-64 bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center overflow-hidden relative">
                  {memory.tenorId ? (
                    <iframe
                      src={`https://tenor.com/embed/${memory.tenorId}`}
                      width="100%"
                      height="100%"
                      frameBorder="0"
                      className="w-full h-full"
                      allowFullScreen
                      title={memory.title}
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center h-full w-full p-6 text-center">
                      <div className="text-6xl mb-4">💕</div>
                      <p className="text-2xl font-bold text-purple-600">Forever</p>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="text-xl font-bold text-purple-700 mb-3">{memory.title}</h4>
                    <p className="text-gray-700 leading-relaxed text-sm md:text-base">{memory.description}</p>
                  </div>

                  {/* Special Message Styling */}
                  {memory.isSpecial && (
                    <div className="mt-4 pt-4 border-t-2 border-pink-200">
                      <p className="text-center text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-500 italic">
                        ✨ Our Forever ✨
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Right Arrow */}
        {canScrollRight && (
          <button
            onClick={() => scroll("right")}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-gradient-to-r from-purple-500 to-pink-500 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 md:opacity-0 group-hover:opacity-100"
            aria-label="Scroll right"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>

      {/* Scroll Indicator */}
      <div className="text-center mt-6 text-sm text-gray-600">
        <p>👉 Scroll horizontally to see all memories</p>
      </div>

      <style jsx>{`
        @keyframes slideInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        div::-webkit-scrollbar {
          height: 6px;
        }

        div::-webkit-scrollbar-track {
          background: transparent;
        }

        div::-webkit-scrollbar-thumb {
          background: rgba(236, 72, 153, 0.5);
          border-radius: 3px;
        }

        div::-webkit-scrollbar-thumb:hover {
          background: rgba(236, 72, 153, 0.8);
        }
      `}</style>
    </div>
  )
}
