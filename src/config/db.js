import mongoose from "mongoose";

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  //function other files can import. async because connecting takes time and returns a promise
  if (!uri) {
    throw new Error("MONGODB_URI is not defined in the environment");
  }

  await mongoose.connect(uri);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);
}
