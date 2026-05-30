"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { FileText, ArrowRight } from "lucide-react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

const ExtractionTool = () => {
  const [inputText, setInputText] = useState("")
  const [extractedData, setExtractedData] = useState(null)
  const [isExtracting, setIsExtracting] = useState(false)
  const { data: session, status } = useSession()
  const router = useRouter()

  const handleExtract = async () => {
    if (!session) {
      router.push("/login")
      return
    }

    setIsExtracting(true)
    try {
      const response = await fetch("/api/extract", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text: inputText }),
      })

      if (response.ok) {
        const data = await response.json()
        setExtractedData(data)
      } else {
        throw new Error("Extraction failed")
      }
    } catch (error) {
      console.error("Extraction error:", error)
      alert("Failed to extract resume data. Please try again.")
    } finally {
      setIsExtracting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-indigo-900 text-white py-20">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-4xl font-bold mb-8 text-center gradient-text gradient-purple"
        >
          Resume Extraction Tool
        </motion.h1>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-gray-800 bg-opacity-50 p-6 rounded-lg backdrop-blur-md"
          >
            <h2 className="text-2xl font-semibold mb-4 gradient-text gradient-blue">Input Text</h2>
            <textarea
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="w-full h-64 p-4 bg-gray-700 text-white rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:outline-none"
              placeholder="Paste your resume text here..."
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleExtract}
              disabled={isExtracting}
              className="mt-4 gradient-button gradient-purple text-white px-6 py-3 rounded-full transition-all flex items-center disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isExtracting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                  Extracting...
                </>
              ) : (
                <>
                  Extract Resume <ArrowRight className="ml-2" />
                </>
              )}
            </motion.button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-gray-800 bg-opacity-50 p-6 rounded-lg backdrop-blur-md"
          >
            <h2 className="text-2xl font-semibold mb-4 gradient-text gradient-blue">Extracted Data</h2>
            {extractedData ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                <p>
                  <strong className="gradient-text gradient-purple">Name:</strong> {extractedData.name}
                </p>
                <p>
                  <strong className="gradient-text gradient-purple">Email:</strong> {extractedData.email}
                </p>
                <p>
                  <strong className="gradient-text gradient-purple">Phone:</strong> {extractedData.phone}
                </p>
                <p>
                  <strong className="gradient-text gradient-purple">Experience:</strong> {extractedData.experience}
                </p>
                <p>
                  <strong className="gradient-text gradient-purple">Skills:</strong> {extractedData.skills.join(", ")}
                </p>
              </motion.div>
            ) : (
              <div className="flex items-center justify-center h-64 text-gray-400">
                <FileText size={48} />
                <p className="ml-4">Extracted data will appear here</p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default ExtractionTool

