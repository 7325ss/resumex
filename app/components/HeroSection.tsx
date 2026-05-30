"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center text-white">
      <div className="container mx-auto px-4 flex flex-col items-center text-center">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-6 gradient-text gradient-purple"
        >
          Effortlessly Extract Resumes from Any Text
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl md:text-2xl mb-8 max-w-2xl"
        >
          Our AI-powered tool quickly and accurately extracts resume data, saving you time and effort.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Link
            href="/extract"
            className="gradient-button gradient-blue text-white px-8 py-4 rounded-full text-lg font-semibold transition-all"
          >
            Try It Now
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection

