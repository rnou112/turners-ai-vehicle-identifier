import dotenv from 'dotenv';
dotenv.config({ path: './backend/.env' });

import fs from "fs";
//import { promises as fsp } from 'fs';
import path from "path";
import express from 'express';
import multer from 'multer';
import cors from 'cors';
import { GoogleGenerativeAI } from "@google/generative-ai";

const PORT=parseInt(process.env.API_PORT);
const app = express();

app.use(cors());
app.use(express.json()); 
const upload = multer({ dest: 'uploads/' });

app.post('/vehicle',upload.single('image'),  async (req, res) => {
    try {
      const data = await identifyVehicle(req.file.path);
      res.json(JSON.parse(data)); 
    }
     catch (err) {
      res.status(500).json(`❌ Vehicle identification API failed: ${err.message}`);
     }
});


app.listen(PORT, () => {
  console.log('Server is running on port '+ PORT);
});


async function identifyVehicle(imageFilePath) {
  const imageFile = path.resolve(imageFilePath)
  const imageBase64 = fileToBase64(imageFile);

  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const schema = {
      type: "object",
      properties: {
        type:{ type: "string" },
        make: { type: "string" },
        model: { type: "string" },
        year: { type: "string" }
      },
      required: ["type", "make", "model","year"]
    };

  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash",generationConfig: {
        responseMimeType: "application/json",
        responseSchema: schema
      }
  });


  try {
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64,
        },
      },
      { text: "Identify the vehicle's type, make, model, and year if possible. Just mention the year if you know, don't add more exlanation." },
    ]);

    console.log("✅ Vehicle Identification Result:");
    console.log(result.response.text());

    await fs.promises.unlink(imageFilePath);
    return result.response.text();
  } catch (err) {
      console.error(`❌ Google API Error: ${err.message}`);
  }
}

function fileToBase64(filePath) {
  try {
    const fileData = fs.readFileSync(filePath);
    return fileData.toString("base64");
  } catch (err) {
    console.error(`❌ Error reading file: ${err.message}`);
    process.exit(1);
  }
}