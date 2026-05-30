"use client"

import { motion } from "framer-motion"
import Link from "next/link"

const CallToAction = () => {
  return (
    <section className="py-20 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-bold mb-6 gradient-text gradient-indigo"
          >
            Create Your Account and Start Extracting Today
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl mb-8"
          >
            Sign up now and get a 7-day free trial. No credit card required.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              href="/signup"
              className="gradient-button gradient-blue text-white px-8 py-4 rounded-full text-lg font-semibold transition-all inline-block"
            >
              Sign Up for Free
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CallToAction

