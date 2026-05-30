"use client"

import { motion } from "framer-motion"
import { FileText, Zap, Layout, CheckCircle } from "lucide-react"

const features = [
  {
    icon: FileText,
    title: "Extracts Data Accurately",
    description: "Our AI ensures precise extraction of key information from resumes.",
  },
  { icon: Zap, title: "Instant Results", description: "Get extracted data in seconds, saving you valuable time." },
  {
    icon: Layout,
    title: "User-Friendly Interface",
    description: "Intuitive design makes resume extraction a breeze for everyone.",
  },
  {
    icon: CheckCircle,
    title: "Supports Multiple Formats",
    description: "Extract from various file types, including PDFs, DOCs, and plain text.",
  },
]

const FeaturesSection = () => {
  return (
    <section className="py-20 text-white">
      <div className="container mx-auto px-4 max-w-6xl">
        <h2 className="text-4xl font-bold text-center mb-12 gradient-text gradient-blue">Key Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-gradient-to-br from-purple-900 to-indigo-900 p-6 rounded-lg shadow-lg"
            >
              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="text-purple-400 mb-4">
                <feature.icon size={40} />
              </motion.div>
              <h3 className="text-xl font-semibold mb-2 gradient-text gradient-purple">{feature.title}</h3>
              <p className="text-gray-300">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturesSection

