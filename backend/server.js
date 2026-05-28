import dotenv from 'dotenv';
dotenv.config({ path: './backend/.env' });

import fs from "fs";
import path from "path";
import express from 'express';
import { GoogleGenerativeAI } from "@google/generative-ai";


//async function identifyVehicle(imagePath) {
async function identifyVehicle() {
  const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });
  
  const imageFile = path.resolve("./src/assets/types/suv.png")
  const imageBase64 = fileToBase64(imageFile);

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          mimeType: "image/jpeg",
          data: imageBase64,
        },
      },
      { text: "Identify the vehicle's type, make, model, and year if possible. Just mention the year if you know, don't add more exlanation. Format the output in json." },
    ]);

    console.log("✅ Vehicle Identification Result:");
    console.log(result.response.text());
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

const app = express();
const PORT=parseInt(process.env.API_PORT);
app.use(express.json()); 

app.get('/vehicle', async (req, res) => {
    try {
      const { fpath } = req.query;
      console.log('nam : ' + fpath);
      const data = await identifyVehicle(fpath);
      res.json(data); 
    }
     catch (err) {
      res.status(500).json(`❌ Vehicle identification API failed: ${err.message}`);
     }
});


app.listen(PORT, () => {
  console.log('Server is running on port '+ PORT);
});
