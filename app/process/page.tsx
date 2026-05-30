"use client"

import Header from "../components/Header"
import { useState, useCallback, useEffect } from "react"
import { motion } from "framer-motion"
import { Upload, FileText, ArrowRight, X } from "lucide-react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { useDropzone } from "react-dropzone"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

interface ExtractedData {
  name: string
  email: string
  phone: string
  skills: string[]
  experience: string
}

export default function ProcessPage() {
  const [existingFiles, setExistingFiles] = useState<Array<{ name: string, path: string, size: number }>>([])
  const [files, setFiles] = useState<File[]>([])
  const [uploading, setUploading] = useState(false)
  const [inputText, setInputText] = useState("")
  const [extractedData, setExtractedData] = useState<ExtractedData | null>(null)
  const [isExtracting, setIsExtracting] = useState(false)
  const { data: session } = useSession()
  const router = useRouter()

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles])
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
      "application/msword": [".doc"],
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"],
    },
  })

  const fetchExistingFiles = async () => {
    try {
      const response = await fetch("/api/files")
      if (response.ok) {
        const files = await response.json()
        setExistingFiles(files)
      }
    } catch (error) {
      console.error("Error fetching files:", error)
    }
  }
  
  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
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

  const handleExtract = async ( fileName?: string) => {
    if (!session) {
      router.push("/login")
      return
    }

    setIsExtracting(true)
    try {
      // Extract from input text
      if (inputText) {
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
        }
      }
      
      // Extract from selected file
      if (fileName) {
        const response = await fetch("/api/extract", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ fileName }),
        })

        if (response.ok) {
          const data = await response.json()
          setExtractedData(data)
        }
      }
    } catch (error) {
      console.error("Extraction error:", error)
      alert("Failed to extract resume data. Please try again.")
    } finally {
      setIsExtracting(false)
    }
  }

  useEffect(() => {
    const fetchExistingFiles = async () => {
      try {
        const response = await fetch("/api/files")
        if (response.ok) {
          const files = await response.json()
          setExistingFiles(files)
        }
      } catch (error) {
        console.error("Error fetching files:", error)
      }
    }

    if (session) {
      fetchExistingFiles()
    }
  }, [session])

  return (
    <>
      <Header />
      <div className="min-h-screen animated-gradient py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Column - Upload Section */}
            <Card className="bg-gray-800 bg-opacity-50 backdrop-blur-md border-0">
              <CardContent className="p-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <div
                    {...getRootProps()}
                    className={`border-2 border-dashed rounded-lg p-8 mb-6 transition-colors cursor-pointer
                      ${
                        isDragActive
                          ? "border-purple-500 bg-purple-500 bg-opacity-10"
                          : "border-gray-600 hover:border-purple-500 hover:bg-purple-500 hover:bg-opacity-5"
                      }`}
                  >
                    <input {...getInputProps()} />
                    <div className="flex flex-col items-center text-center">
                      <Upload className="w-12 h-12 mb-4 text-gray-400" />
                      <p className="text-lg mb-2 text-gray-300">
                        {isDragActive ? "Drop the files here..." : "Drag & drop resume files here"}
                      </p>
                      <p className="text-sm text-gray-400">or click to select files</p>
                    </div>
                  </div>

                  <Button
                    onClick={handleUpload}
                    disabled={files.length === 0 || uploading}
                    className="w-full gradient-button gradient-purple mb-6"
                  >
                    {uploading ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Uploading...
                      </>
                    ) : (
                      "Upload Files"
                    )}
                  </Button>

                  {files.length > 0 && (
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold mb-3 gradient-text gradient-blue">Uploaded Files</h3>
                      <motion.div layout className="space-y-2">
                        {files.map((file, index) => (
                          <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="flex items-center justify-between bg-gray-700 bg-opacity-50 p-3 rounded-lg"
                          >
                            <div className="flex items-center">
                              <FileText className="w-5 h-5 mr-2 text-purple-400" />
                              <span className="text-gray-300 text-sm truncate">{file.name}</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => removeFile(index)}
                              className="text-gray-400 hover:text-red-400"
                            >
                              <X className="w-4 h-4" />
                            </Button>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  )}

                  {existingFiles.length > 0 && (
                    <div className="mt-6">
                      <h3 className="text-lg font-semibold mb-3 gradient-text gradient-blue">
                        Existing Files
                      </h3>
                      <Button
                        onClick={() => existingFiles.forEach(file => handleExtract(file.name))}
                        className="mb-6 gradient-button gradient-purple"
                      >
                        Extract All Data
                      </Button>
                      <motion.div layout className="space-y-2">
                        {existingFiles.map((file) => (
                          <motion.div
                            key={file.path}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="flex items-center justify-between bg-gray-700 bg-opacity-50 p-3 rounded-lg"
                          >
                            <div className="flex items-center">
                              <FileText className="w-5 h-5 mr-2 text-purple-400" />
                              <div>
                                <span className="text-gray-300 text-sm truncate block">
                                  {file.name}
                                </span>
                                <span className="text-gray-400 text-xs">
                                  {(file.size / 1024).toFixed(2)} KB
                                </span>
                              </div>
                            </div>
                            <div className="flex space-x-2">
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => window.open(`${window.location.origin}${file.path}`, '_blank')}
                                className="text-gray-400 hover:text-purple-400"
                              >
                                <ArrowRight className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleExtract(file.name)}
                                className="text-gray-400 hover:text-purple-400"
                              >
                                <FileText className="w-4 h-4" />
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </motion.div>
                    </div>
                  )}
                </motion.div>
              </CardContent>
            </Card>

            {/* Right Column - Extract Section */}
            <Card className="bg-gray-800 bg-opacity-50 backdrop-blur-md border-0">
              <CardContent className="p-6">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste resume text here..."
                    className="w-full h-48 p-4 mb-6 bg-gray-700 text-white rounded-lg resize-none focus:ring-2 focus:ring-purple-500 focus:outline-none"
                  />

                  <Button
                    onClick={() => handleExtract()}
                    disabled={!inputText || isExtracting}
                    className="w-full gradient-button gradient-purple mb-6"
                  >
                    {isExtracting ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-3"></div>
                        Extracting...
                      </>
                    ) : (
                      <>
                        Extract Data
                        <ArrowRight className="ml-2 w-5 h-5" />
                      </>
                    )}
                  </Button>

                  {extractedData && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gray-700 bg-opacity-50 rounded-lg p-6"
                    >
                      <h3 className="text-lg font-semibold mb-4 gradient-text gradient-blue">Extracted Information</h3>
                      <div className="space-y-3">
                        <div>
                          <span className="text-gray-400">Name:</span>
                          <p className="text-white">{extractedData.name || 'N/A'}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Email:</span>
                          <p className="text-white">{extractedData.email || 'N/A'}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Phone:</span>
                          <p className="text-white">{extractedData.phone || 'N/A'}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Experience:</span>
                          <p className="text-white">{extractedData.experience || 'N/A'}</p>
                        </div>
                        <div>
                          <span className="text-gray-400">Skills:</span>
                          <p className="text-white">
                            {Array.isArray(extractedData.skills) ? extractedData.skills.join(", ") : 'N/A'}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </>
  )
}

