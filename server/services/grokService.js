import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

if (!process.env.GROQ_API_KEY) {
  throw new Error("Missing GROQ_API_KEY in environment variables");
}

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

export const summarizeText = async (text, type = "default") => {
  try {
    if (!text || text.trim().length < 20) {
      throw new Error("Text is too short to summarize");
    }
    if (text.length > 10000) {
      throw new Error("Text too long. Please limit input size.");
    }

    let prompt = "";

    switch (type) {
      case "short":
        prompt = `Summarize the following text in 1-2 clear, concise sentences. Focus only on the most important idea.\n\nText:\n${text}`;
        break;
      case "detailed":
        prompt = `Provide a detailed and well-structured paragraph summary of the following text. Ensure clarity and preserve key ideas.\n\nText:\n${text}`;
        break;
      case "bullets":
        prompt = `Summarize the following text into clean, structured bullet points. Each point should represent a key idea.\n\nText:\n${text}`;
        break;
      default:
        prompt = `Summarize the following text clearly and effectively:\n\nText:\n${text}`;
    }

    const response = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [{ role: "user", content: prompt }],
      max_tokens: 300,
      temperature: 0.5,
    });

    const summaryText = response.choices[0]?.message?.content;

    if (!summaryText) {
      throw new Error("Invalid response from Groq API");
    }

    return summaryText;
  } catch (error) {
    console.error("Groq API Error:", { message: error.message });
    throw new Error("Failed to generate summary");
  }
};
