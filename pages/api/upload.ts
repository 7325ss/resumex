import type { NextApiRequest, NextApiResponse } from "next"
import { getSession } from "next-auth/react"
import { PrismaClient } from "@prisma/client"
import formidable from "formidable"
import fs from "fs"
import path from "path"

const prisma = new PrismaClient()

export const config = {
  api: {
    bodyParser: false,
  },
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  const session = await getSession({ req })
  if (!session) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  // const form = new formidable.IncomingForm()
  // uploadDir: path.join(process.cwd(), "uploads")
  // keepExtensions: true
  const uploadDir = path.join(process.cwd(), "uploads")
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true })
}

const form = formidable({
  uploadDir,
  keepExtensions: true,
})
  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error("Upload error:", err)
      return res.status(500).json({ message: "Error uploading files" })
    }

    try {
      const uploadedFiles = Array.isArray(files.files) ? files.files : [files.files]
      for (const file of uploadedFiles) {
        if (!file) {
          return res.status(400).json({ message: "No files uploaded" })
        }
        const fileName = file.originalFilename
        const filePath = file.filepath

        await prisma.resume.create({
          data: {
            fileName,
            filePath,
            userId: session.user.id,
          },
        })
      }

      res.status(200).json({ message: "Files uploaded successfully" })
    } catch (error) {
      console.error("Database error:", error)
      res.status(500).json({ message: "Error saving file information" })
    } finally {
      await prisma.$disconnect()
    }
  })
}

