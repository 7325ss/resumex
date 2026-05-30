"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Upload, FileText, Check } from "lucide-react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

//The React variable is undeclared.  This was already declared in the import statement.  No changes needed.

const UploadPage = () => {
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const { data: session } = useSession()
  const router = useRouter()

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFiles(Array.from(e.target.files))
    }
  }

  const handleUpload = async () => {
    if (!session) {
      router.push("/login")
      return
    }

    setUploading(true)
    const formData = new FormData()
    files.forEach((file) => {
      formData.append("files", file)
    })

    try {
      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (response.ok) {
        // Handle successful upload
        setFiles([])
        alert("Resumes uploaded successfully!")
      } else {
        throw new Error("Upload failed")
      }
    } catch (error) {
      console.error("Upload error:", error)
      alert("Failed to upload resumes. Please try again.")
    } finally {
      setUploading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-black to-indigo-900 text-white py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl font-bold mb-8 text-center gradient-text gradient-purple">Upload Resumes</h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-gray-800 bg-opacity-50 p-8 rounded-lg shadow-lg backdrop-blur-md"
        >
          <div className="mb-6">
            <label
              htmlFor="file-upload"
              className="flex flex-col items-center justify-center w-full h-64 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-700 hover:bg-gray-600 transition-colors"
            >
              <div className="flex flex-col items-center justify-center pt-5 pb-6">
                <Upload className="w-10 h-10 mb-3 text-gray-400" />
                <p className="mb-2 text-sm text-gray-400">
                  <span className="font-semibold">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-gray-400">PDF, DOC, DOCX (MAX. 10MB)</p>
              </div>
              <input id="file-upload" type="file" className="hidden" multiple onChange={handleFileChange} />
            </label>
          </div>
          {files.length > 0 && (
            <div className="mb-6">
              <h3 className="text-lg font-semibold mb-2 gradient-text gradient-blue">Selected Files:</h3>
              <ul className="space-y-2">
                {files.map((file, index) => (
                  <li key={index} className="flex items-center">
                    <FileText className="mr-2 text-purple-400" size={20} />
                    <span>{file.name}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleUpload}
            disabled={files.length === 0 || uploading}
            className="w-full gradient-button gradient-purple text-white px-6 py-3 rounded-full transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                Uploading...
              </>
            ) : (
              <>
                <Check className="mr-2" size={20} />
                Upload Resumes
              </>
            )}
          </motion.button>
        </motion.div>
      </div>
    </div>
  )
}

export default UploadPage

