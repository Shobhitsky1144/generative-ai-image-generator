import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";
import fs from "fs";

dotenv.config();

const client = new GoogleGenAI({
  apiKey: process.env.GOOGLE_API_KEY,
});

async function main() {
  const response = await client.models.generateImages({
    model: "imagen-4.0-generate-001",
    prompt: "A realistic portrait of a smiling girl in a park",
  });

  const image = response.generatedImages[0];

  fs.writeFileSync(
    "girl.png",
    Buffer.from(image.image.imageBytes, "base64")
  );

  console.log("Image saved as girl.png");
}

main();