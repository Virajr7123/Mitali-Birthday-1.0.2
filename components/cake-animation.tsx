"use client"

export default function CakeAnimation() {
  return (
    <div className="my-12 flex justify-center items-center min-h-96">
      <div className="relative w-80 h-96">
        {/* Cake container */}
        <svg
          viewBox="0 0 300 400"
          className="w-full h-full"
          style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.15))" }}
        >
          {/* Bottom cake layer */}
          <defs>
            <linearGradient id="cakeGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#FCD34D", stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: "#F59E0B", stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="frostingGradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" style={{ stopColor: "#EC4899", stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: "#DB2777", stopOpacity: 1 }} />
            </linearGradient>
            <linearGradient id="flameGradient" x1="0%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" style={{ stopColor: "#FCD34D", stopOpacity: 1 }} />
              <stop offset="50%" style={{ stopColor: "#F97316", stopOpacity: 1 }} />
              <stop offset="100%" style={{ stopColor: "#DC2626", stopOpacity: 0.8 }} />
            </linearGradient>
          </defs>

          {/* Main cake body - rounded rectangle */}
          <rect
            x="50"
            y="180"
            width="200"
            height="140"
            rx="20"
            ry="20"
            fill="url(#cakeGradient)"
            stroke="#D97706"
            strokeWidth="2"
          />

          {/* Frosting top layer */}
          <ellipse cx="150" cy="180" rx="105" ry="35" fill="url(#frostingGradient)" />
          <rect x="50" y="180" width="200" height="50" fill="url(#frostingGradient)" />

          {/* Frosting shine/highlight */}
          <ellipse cx="150" cy="190" rx="90" ry="20" fill="#F472B6" opacity="0.6" />

          {/* Decorative sprinkles on frosting */}
          <circle cx="80" cy="200" r="4" fill="#EF4444" />
          <circle cx="220" cy="205" r="4" fill="#EF4444" />
          <circle cx="100" cy="210" r="3" fill="#FBBF24" />
          <circle cx="200" cy="215" r="3" fill="#FBBF24" />
          <circle cx="150" cy="205" r="3.5" fill="#EF4444" />

          {/* Cake layers detail */}
          <line x1="50" y1="230" x2="250" y2="230" stroke="#D97706" strokeWidth="1" opacity="0.5" />
          <line x1="50" y1="260" x2="250" y2="260" stroke="#D97706" strokeWidth="1" opacity="0.5" />

          {/* Candle 1 - Left */}
          <g>
            {/* Candle stick */}
            <rect x="105" y="120" width="6" height="70" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
            {/* Candle wick */}
            <line x1="108" y1="115" x2="108" y2="125" stroke="#333" strokeWidth="1" />
            {/* Flame */}
            <g>
              <path d="M 108 115 Q 105 100 108 85 Q 110 95 112 85 Q 115 100 108 115" fill="url(#flameGradient)" />
              <ellipse cx="108" cy="100" rx="3" ry="5" fill="#FCD34D" opacity="0.8" />
            </g>
          </g>

          {/* Candle 2 - Center */}
          <g>
            {/* Candle stick */}
            <rect x="147" y="110" width="6" height="80" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
            {/* Candle wick */}
            <line x1="150" y1="105" x2="150" y2="115" stroke="#333" strokeWidth="1" />
            {/* Flame */}
            <g>
              <path d="M 150 105 Q 147 85 150 65 Q 152 85 155 65 Q 158 85 150 105" fill="url(#flameGradient)" />
              <ellipse cx="150" cy="80" rx="3.5" ry="6" fill="#FCD34D" opacity="0.8" />
            </g>
          </g>

          {/* Candle 3 - Right */}
          <g>
            {/* Candle stick */}
            <rect x="189" y="120" width="6" height="70" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
            {/* Candle wick */}
            <line x1="192" y1="115" x2="192" y2="125" stroke="#333" strokeWidth="1" />
            {/* Flame */}
            <g>
              <path d="M 192 115 Q 189 100 192 85 Q 194 95 196 85 Q 199 100 192 115" fill="url(#flameGradient)" />
              <ellipse cx="192" cy="100" rx="3" ry="5" fill="#FCD34D" opacity="0.8" />
            </g>
          </g>
        </svg>

        {/* Animated flame flicker effect */}
        <style>{`
          @keyframes flicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.8; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-8px); }
          }
          .flame-1 { animation: flicker 2s ease-in-out infinite; }
          .flame-2 { animation: flicker 2.5s ease-in-out infinite 0.3s; }
          .flame-3 { animation: flicker 2.2s ease-in-out infinite 0.6s; }
          .cake-float { animation: float 3s ease-in-out infinite; }
        `}</style>

        {/* Apply animations */}
        <div className="absolute inset-0 cake-float">
          <svg
            viewBox="0 0 300 400"
            className="w-full h-full"
            style={{ filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.15))" }}
          >
            <defs>
              <linearGradient id="cakeGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#FCD34D", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#F59E0B", stopOpacity: 1 }} />
              </linearGradient>
              <linearGradient id="frostingGradient2" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" style={{ stopColor: "#EC4899", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#DB2777", stopOpacity: 1 }} />
              </linearGradient>
              <linearGradient id="flameGradient2" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" style={{ stopColor: "#FCD34D", stopOpacity: 1 }} />
                <stop offset="50%" style={{ stopColor: "#F97316", stopOpacity: 1 }} />
                <stop offset="100%" style={{ stopColor: "#DC2626", stopOpacity: 0.8 }} />
              </linearGradient>
            </defs>

            {/* Main cake body */}
            <rect
              x="50"
              y="180"
              width="200"
              height="140"
              rx="20"
              ry="20"
              fill="url(#cakeGradient2)"
              stroke="#D97706"
              strokeWidth="2"
            />
            <ellipse cx="150" cy="180" rx="105" ry="35" fill="url(#frostingGradient2)" />
            <rect x="50" y="180" width="200" height="50" fill="url(#frostingGradient2)" />
            <ellipse cx="150" cy="190" rx="90" ry="20" fill="#F472B6" opacity="0.6" />

            {/* Decorative sprinkles */}
            <circle cx="80" cy="200" r="4" fill="#EF4444" />
            <circle cx="220" cy="205" r="4" fill="#EF4444" />
            <circle cx="100" cy="210" r="3" fill="#FBBF24" />
            <circle cx="200" cy="215" r="3" fill="#FBBF24" />
            <circle cx="150" cy="205" r="3.5" fill="#EF4444" />

            {/* Cake layers detail */}
            <line x1="50" y1="230" x2="250" y2="230" stroke="#D97706" strokeWidth="1" opacity="0.5" />
            <line x1="50" y1="260" x2="250" y2="260" stroke="#D97706" strokeWidth="1" opacity="0.5" />

            {/* Candles with flicker animation */}
            <g className="flame-1">
              <rect x="105" y="120" width="6" height="70" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
              <line x1="108" y1="115" x2="108" y2="125" stroke="#333" strokeWidth="1" />
              <path d="M 108 115 Q 105 100 108 85 Q 110 95 112 85 Q 115 100 108 115" fill="url(#flameGradient2)" />
              <ellipse cx="108" cy="100" rx="3" ry="5" fill="#FCD34D" opacity="0.8" />
            </g>

            <g className="flame-2">
              <rect x="147" y="110" width="6" height="80" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
              <line x1="150" y1="105" x2="150" y2="115" stroke="#333" strokeWidth="1" />
              <path d="M 150 105 Q 147 85 150 65 Q 152 85 155 65 Q 158 85 150 105" fill="url(#flameGradient2)" />
              <ellipse cx="150" cy="80" rx="3.5" ry="6" fill="#FCD34D" opacity="0.8" />
            </g>

            <g className="flame-3">
              <rect x="189" y="120" width="6" height="70" rx="3" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1" />
              <line x1="192" y1="115" x2="192" y2="125" stroke="#333" strokeWidth="1" />
              <path d="M 192 115 Q 189 100 192 85 Q 194 95 196 85 Q 199 100 192 115" fill="url(#flameGradient2)" />
              <ellipse cx="192" cy="100" rx="3" ry="5" fill="#FCD34D" opacity="0.8" />
            </g>
          </svg>
        </div>
      </div>
    </div>
  )
}
