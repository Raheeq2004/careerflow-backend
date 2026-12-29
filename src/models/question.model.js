import mongoose from "mongoose";
import { baseSchemaOptions } from "../utils/schemaOptions.js";

const questionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    interview: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Interview",
      required: true,
    },
    question: {
      type: String,
      required: [true, "Question is required"],
      trim: true,
      maxlength: 500,
    },
    myAnswer: { type: String, trim: true, maxlength: 3000, default: "" },
    answeredWell: { type: Boolean, default: true },
    reviewNotes: { type: String, trim: true, maxlength: 1000, default: "" },
  },
  baseSchemaOptions,
);

questionSchema.index({ user: 1, interview: 1 });

export default mongoose.model("Question", questionSchema);
