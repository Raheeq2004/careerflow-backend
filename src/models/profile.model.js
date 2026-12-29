import mongoose from "mongoose";
import { baseSchemaOptions } from "../utils/schemaOptions.js";

const WEB_URL_REGEX = /^https?:\/\/\S+$/i;

const optionalText = (max = 80) => ({
  type: String,
  trim: true,
  maxlength: max,
  default: "",
});

const optionalWebUrl = () => ({
  type: String,
  trim: true,
  maxlength: 300,
  default: "",
  match: [WEB_URL_REGEX, "Must be a valid http or https link"],
});

const profileSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    fullName: optionalText(),
    currentRole: optionalText(),
    targetRole: optionalText(),
    preferredLocation: optionalText(),
    linkedinUrl: optionalWebUrl(),
    portfolioUrl: optionalWebUrl(),
    githubUrl: optionalWebUrl(),
  },
  baseSchemaOptions,
);

export default mongoose.model("Profile", profileSchema);
