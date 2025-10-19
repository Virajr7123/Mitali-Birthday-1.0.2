"use client"

export default function WishesSection() {
  const wishes = [
    "May all your dreams come true! 💭",
    "Wishing you endless happiness and success! 🌟",
    "Another year older, another year wiser! 🎓",
    "Celebrate yourself today - you deserve it! 👑",
    "May this year bring you amazing adventures! 🚀",
    "Surrounded by love and laughter always! 💕",
  ]

  return (
    <div className="mt-16 w-full max-w-4xl">
      <h3 className="text-3xl font-bold text-center text-purple-700 mb-8">Special Wishes for You ✨</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-4">
        {wishes.map((wish, index) => (
          <div
            key={index}
            className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 border-2 border-pink-200"
            style={{
              animation: `slideIn 0.6s ease-out ${index * 0.1}s both`,
            }}
          >
            <p className="text-lg text-gray-700 font-semibold text-center">{wish}</p>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  )
}
