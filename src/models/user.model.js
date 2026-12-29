import mongoose from "mongoose";
import { baseSchemaOptions } from "../utils/schemaOptions.js";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true,
      minlength: 2,
      maxlength: 80,
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: [true, "Password is required"],
      select: false,
    },
    targetRole: {
      type: String,
      trim: true,
      maxlength: 80,
      default: "",
    },
  },
  baseSchemaOptions,
);

export default mongoose.model("User", userSchema);
