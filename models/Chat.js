import mongoose from "mongoose";

const chatSchema = new mongoose.Schema({
  threadId: String,
  role: String,
  content: String,
}, { timestamps: true });

export const Chat = mongoose.model("Chat", chatSchema);