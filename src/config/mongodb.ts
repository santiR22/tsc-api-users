import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const mongodbURL = process.env.MONGODB_URI || "";

export default (async () => {
  try {
    await mongoose.connect(mongodbURL);
    console.log("MongoDB connected");
  } catch (error) {
    console.log("error :>> ", error);
    process.exit(1);
  }
})();
