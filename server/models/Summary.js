import mongoose from 'mongoose';

const summarySchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
    originalText: {
      type: String,
      required: true,
    },
    summary: {
      type: String,
      required: true,
    },
    type: {
      type: String,
      enum: ['short', 'detailed', 'bullets'],
      default: 'short',
    },
  },
  {
    timestamps: true,
  }
);

summarySchema.index({ user: 1, createdAt: -1 });

const Summary = mongoose.model('Summary', summarySchema);

export default Summary;
