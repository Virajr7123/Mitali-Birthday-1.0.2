"use client"

import { motion } from "framer-motion"
import { Mail } from "lucide-react"
import CurvedArrow from "./curved-arrow"

export default function GmailContact() {
  const handleGmailClick = () => {
    const email = "sawantviraj976@gmail.com"
    const subject = "Your Birthday Website - Feedback"
    const body = "Hi! I just experienced your beautiful birthday website and I loved it!"

    // Detect if on mobile
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

    if (isMobile) {
      // On mobile, use mailto: to open the default email app (Gmail app if installed)
      const mailtoUrl = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.location.href = mailtoUrl
    } else {
      // On desktop, open Gmail web
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.open(gmailUrl, "_blank")
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="w-full max-w-4xl mx-auto mt-16 mb-8 px-4"
    >
      <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16">
        {/* Curved Arrow - positioned beside button */}
        <div className="relative w-20 h-24 md:order-1">
          <CurvedArrow />
        </div>

        {/* Glowing Gmail Button */}
        <motion.button
          onClick={handleGmailClick}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="relative group md:order-2"
        >
          {/* Outer glow */}
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(236, 72, 153, 0.5)",
                "0 0 40px rgba(236, 72, 153, 0.8)",
                "0 0 20px rgba(236, 72, 153, 0.5)",
              ],
            }}
            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
            className="absolute inset-0 rounded-full blur-lg"
          />

          {/* Button */}
          <div className="relative bg-gradient-to-br from-pink-500 to-rose-500 hover:from-pink-600 hover:to-rose-600 text-white rounded-full p-6 shadow-lg transition-all duration-300">
            <Mail size={32} className="drop-shadow-lg" />
          </div>
        </motion.button>

        {/* Handwritten Text */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          viewport={{ once: true }}
          className="flex flex-col gap-2 md:order-3"
        >
          <p className="text-2xl md:text-3xl text-pink-600 font-bold" style={{ fontFamily: "var(--font-caveat)" }}>
            Text me now 💌
          </p>
          <p className="text-lg md:text-xl text-purple-600 max-w-xs" style={{ fontFamily: "var(--font-caveat)" }}>
            I'm waiting for your reply...
          </p>
          <p className="text-base md:text-lg text-rose-500 max-w-xs" style={{ fontFamily: "var(--font-caveat)" }}>
            How much did you like this website? 💕
          </p>
        </motion.div>
      </div>
    </motion.div>
  )
}
