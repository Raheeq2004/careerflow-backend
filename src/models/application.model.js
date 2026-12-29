import mongoose from "mongoose";
import { baseSchemaOptions } from "../utils/schemaOptions.js";

export const WORK_MODES = ["on-site", "hybrid", "remote"];
export const APPLICATION_STATUSES = [
  "applied",
  "screening",
  "interview",
  "offer",
  "rejected",
  "withdrawn",
];

const WEB_URL_REGEX = /^https?:\/\/\S+$/i;

const applicationSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    company: {
      type: String,
      required: [true, "Company is required"],
      trim: true,
      maxlength: 120,
    },
    position: {
      type: String,
      required: [true, "Position is required"],
      trim: true,
      maxlength: 120,
    },
    location: { type: String, trim: true, maxlength: 120, default: "" },
    workMode: {
      type: String,
      enum: { values: WORK_MODES, message: "Invalid work mode" },
      required: [true, "Work mode is required"],
    },
    jobUrl: {
      type: String,
      trim: true,
      maxlength: 300,
      default: "",
      match: [WEB_URL_REGEX, "Must be a valid http or https link"],
    },
    source: { type: String, trim: true, maxlength: 80, default: "" },
    status: {
      type: String,
      enum: { values: APPLICATION_STATUSES, message: "Invalid status" },
      default: "applied",
    },
    appliedAt: {
      type: Date,
      required: [true, "Applied date is required"],
    },
    nextActionAt: { type: Date, default: null },
    nextActionDescription: {
      type: String,
      trim: true,
      maxlength: 200,
      default: "",
    },
    notes: { type: String, trim: true, maxlength: 2000, default: "" },
  },
  baseSchemaOptions,
);

applicationSchema.index({ user: 1, appliedAt: -1 });
applicationSchema.index({ user: 1, status: 1 });
applicationSchema.index({ user: 1, nextActionAt: 1 });

export default mongoose.model("Application", applicationSchema);
