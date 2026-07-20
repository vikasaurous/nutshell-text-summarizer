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
    if (text.length > 50000) {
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
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",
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
    // Preserve Groq API status codes (401, 403, 429, 500, etc.)
    // so errorMiddleware returns the correct HTTP status to the client
    const status = error?.status || error?.statusCode || 500;
    const message =
      status === 401 ? "Invalid Groq API key" :
      status === 403 ? "Groq API access forbidden" :
      status === 429 ? "Groq API rate limit exceeded — please try again later" :
      status === 503 ? "Groq model temporarily unavailable — please try again" :
      "Failed to generate summary";
    console.error("Groq API Error:", { status, message: error.message });
    const err = new Error(message);
    err.statusCode = status;
    throw err;
  }
};
