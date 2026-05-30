import type { NextApiRequest, NextApiResponse } from "next"
import fs from "fs"
import path from "path"
import { getServerSession } from "next-auth"
import { authOptions } from "../../app/api/auth/[...nextauth]/route"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)
  if (!session) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  try {
    const uploadsDir = path.join(process.cwd(), "uploads")
    if (!fs.existsSync(uploadsDir)) {
      fs.mkdirSync(uploadsDir, { recursive: true })
    }

    const files = fs.readdirSync(uploadsDir)
    const fileDetails = files.map(file => ({
      name: file,
      path: `/uploads/${file}`,
      size: fs.statSync(path.join(uploadsDir, file)).size
    }))

    res.status(200).json(fileDetails)
  } catch (error) {
    console.error("Error reading files:", error)
    res.status(500).json({ message: "Error reading files" })
  }
}