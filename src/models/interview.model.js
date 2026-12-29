import mongoose from "mongoose";
import { baseSchemaOptions } from "../utils/schemaOptions.js";

export const INTERVIEW_TYPES = [
  "HR",
  "Technical",
  "Take-home Task",
  "Manager",
  "Final",
  "Other",
];
export const INTERVIEW_STATUSES = ["Scheduled", "Completed", "Cancelled"];

const interviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    application: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Application",
      required: true,
    },
    type: {
      type: String,
      enum: { values: INTERVIEW_TYPES, message: "Invalid interview type" },
      default: "HR",
    },
    scheduledAt: {
      type: Date,
      required: [true, "Interview date is required"],
    },
    status: {
      type: String,
      enum: { values: INTERVIEW_STATUSES, message: "Invalid interview status" },
      default: "Scheduled",
    },
    interviewer: { type: String, trim: true, maxlength: 120, default: "" },
    notes: { type: String, trim: true, maxlength: 2000, default: "" },
  },
  baseSchemaOptions,
);

interviewSchema.index({ user: 1, application: 1, scheduledAt: 1 });
interviewSchema.index({ user: 1, scheduledAt: 1 });

export default mongoose.model("Interview", interviewSchema);
