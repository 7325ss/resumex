"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Upload } from "lucide-react"

const UploadSection = () => {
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
            Upload Your Resumes
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl mb-8 max-w-2xl mx-auto"
          >
            Easily upload and process multiple resumes at once. Our AI-powered system will extract key information in
            seconds.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              href="/upload"
              className="gradient-button gradient-purple text-white px-8 py-4 rounded-full text-lg font-semibold transition-all inline-flex items-center"
            >
              <Upload className="mr-2" size={24} />
              Upload Resumes
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default UploadSection

