import Summary from "../models/Summary.js";
import { summarizeText } from "../services/grokService.js";

// Allowed summary types
const VALID_TYPES = ["short", "detailed", "bullets"];

// @desc    Summarize text
// @route   POST /api/summarize
// @access  Private
export const generateSummary = async (req, res, next) => {
  try {
    const { text, type = "short" } = req.body;

    // ✅ Strong validation
    if (!text || typeof text !== "string" || text.trim().length < 20) {
      return res.status(400).json({
        message: "Text must be at least 20 characters long",
      });
    }

    if (text.length > 50000) {
      return res.status(400).json({
        message: "Text exceeds maximum length of 50,000 characters",
      });
    }

    if (!VALID_TYPES.includes(type)) {
      return res.status(400).json({
        message: `Invalid type. Allowed: ${VALID_TYPES.join(", ")}`,
      });
    }

    // ⏱ Optional: timeout wrapper (prevents hanging)
    const summaryPromise = summarizeText(text, type);

    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error("AI request timeout")), 15000),
    );

    const generatedSummary = await Promise.race([
      summaryPromise,
      timeoutPromise,
    ]);

    // 💾 Save to DB
    const summaryRecord = await Summary.create({
      user: req.user.id || req.user._id,
      originalText: text,
      summary: generatedSummary,
      type,
    });

    // ✅ Clean response
    res.status(201).json({
      id: summaryRecord._id,
      summary: summaryRecord.summary,
      type: summaryRecord.type,
      createdAt: summaryRecord.createdAt,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get user summary history
// @route   GET /api/summarize/history
// @access  Private
export const getHistory = async (req, res, next) => {
  try {
    // ✅ Pagination
    const page = parseInt(req.query.page) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const userId = req.user.id || req.user._id;

    // FIX: added originalText to select — History page renders item.originalText
    const history = await Summary.find({ user: userId })
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit)
      .select("originalText summary type createdAt");

    const total = await Summary.countDocuments({ user: userId });

    res.json({
      page,
      totalPages: Math.ceil(total / limit),
      total,
      data: history,
    });
  } catch (error) {
    next(error);
  }
};
