// import type { NextApiRequest, NextApiResponse } from "next"
// import { getSession } from "next-auth/react"
// import OpenAI from "openai"
// import NextAuth from "next-auth"

// const configuration = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// })

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   if (req.method !== "POST") {
//     return res.status(405).json({ message: "Method not allowed" })
//   }

//   const session = await getSession({ req })
//   if (!session) {
//     return res.status(401).json({ message: "Unauthorized" })
//   }

//   const { text } = req.body

//   try {
//     const completion = await configuration.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [{
//         role: "user",
//         content: `Extract the following information from the resume text:
//           1. Name
//           2. Email
//           3. Phone
//           4. Experience (in years)
//           5. Skills (as a comma-separated list)

//           Resume text:
//           ${text}

//           Provide the extracted information in JSON format.`
//       }],
//     })

//     const content = completion.choices[0].message.content
//     if (!content) {
//       throw new Error("No content found")
//     }
//     const extractedData = JSON.parse(content.trim())
//     res.status(200).json(extractedData)
//   } catch (error) {
//     console.error("Extraction error:", error)
//     res.status(500).json({ message: "Error extracting resume data" })
//   }
// }


// import type { NextApiRequest, NextApiResponse } from "next"
// import { getServerSession } from "next-auth"
// import NextAuth from "./auth/[...nextauth]"
// import OpenAI from "openai"

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// })

// export default async function handler(req: NextApiRequest, res: NextApiResponse) {
//   if (req.method !== "POST") {
//     return res.status(405).json({ message: "Method not allowed" })
//   }

//   const session = await getServerSession(req, res, NextAuth)
//   if (!session) {
//     return res.status(401).json({ message: "Unauthorized" })
//   }

//   const { text } = req.body

//   try {
//     const completion = await openai.chat.completions.create({
//       model: "gpt-3.5-turbo",
//       messages: [{
//         role: "user",
//         content: `Extract and return ONLY a JSON object with these fields from the resume:
//           {
//             "name": "",
//             "email": "",
//             "phone": "",
//             "experience": "",
//             "skills": []
//           }

//           Resume text:
//           ${text}`
//       }],
//       response_format: { type: "json_object" }
//     })

//     const content = completion.choices[0].message.content
//     if (!content) {
//       throw new Error("No content found")
//     }
//     const extractedData = JSON.parse(content)
//     res.status(200).json(extractedData)
//   } catch (error) {
//     console.error("Extraction error:", error)
//     res.status(500).json({ message: "Error extracting resume data" })
//   }
// }


import type { NextApiRequest, NextApiResponse } from "next"
import { getServerSession } from "next-auth"
import { authOptions } from "../../app/api/auth/[...nextauth]/route"
import { GoogleGenerativeAI } from "@google/generative-ai"
import fs from 'fs'
import path from 'path'
import pdf from 'pdf-parse'
import mammoth from 'mammoth'

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_API_KEY || "");
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" })
  }

  const session = await getServerSession(req, res, authOptions)
  if (!session) {
    return res.status(401).json({ message: "Unauthorized" })
  }

  try {
    const { fileName, text } = req.body
    let content = text
    

    // Log the incoming request
    console.log("Request body:", { fileName, text })

    // If fileName is provided, extract text from file
    if (fileName) {
      const filePath = path.join(process.cwd(), 'uploads', fileName)
      console.log("Reading file from:", filePath)

      try {
        if (fileName.endsWith('.pdf')) {
          const dataBuffer = fs.readFileSync(filePath)
          const pdfData = await pdf(dataBuffer)
          content = pdfData.text
        } else if (fileName.endsWith('.docx')) {
          const result = await mammoth.extractRawText({ path: filePath })
          content = result.value
        } else if (fileName.endsWith('.txt')) {
          content = fs.readFileSync(filePath, 'utf8')
        }
        console.log("Extracted content:", content)
      } catch (fileError) {
        console.error("File reading error:", fileError)
        throw new Error(`Failed to read file: ${(fileError as Error).message}`)
      }
    }

    if (!content || content.trim() === '') {
      throw new Error("No content to process")
    }

    const prompt = `Extract information from this resume and return it EXACTLY in this JSON format:
      {
        "name": "extracted name",
        "email": "extracted email",
        "phone": "extracted phone",
        "experience": "years of experience",
        "skills": ["skill1", "skill2", "skill3"]
      }
      
      Only return the JSON object, no other text.
      
      Resume text:
      ${content}`;

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.1,
        topK: 1,
        topP: 1,
      },
    });

    const response = await result.response;
    const responseText = response.text().trim();
    
    // Log the response for debugging
    console.log("Raw response:", responseText);

    try {
      // First attempt: direct JSON parse
      const extractedData = JSON.parse(responseText);
      res.status(200).json(extractedData);
    } catch (parseError) {
      console.log("Direct parse failed, trying to extract JSON");
      // Second attempt: find JSON in text
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        console.log("No JSON pattern found in:", responseText);
        throw new Error("Could not extract valid JSON from response");
      }
      // Third attempt: parse extracted JSON
      try {
        const extractedData = JSON.parse(jsonMatch[0]);
        res.status(200).json(extractedData);
      } catch (error) {
        console.log("Found pattern but failed to parse:", jsonMatch[0]);
        throw new Error("Invalid JSON structure in response");
      }
    }
  } catch (error) {
    console.error("Extraction error:", error)
    res.status(500).json({ 
      message: "Error extracting resume data",
      details: (error as Error).message,
      path: req.body.fileName ? path.join(process.cwd(), 'uploads', req.body.fileName) : 'No file'
    })
  }
}