import mongoose, { Schema, Document, Model } from "mongoose";

export interface IConnection extends Document {
  senderId: mongoose.Types.ObjectId;
  receiverId: mongoose.Types.ObjectId;
  status: "pending" | "accepted" | "rejected";
  createdAt: Date;
  updatedAt: Date;
}

const ConnectionSchema: Schema = new Schema({
  senderId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  receiverId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["pending", "accepted", "rejected"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

// Unique index to prevent duplicate connection requests
ConnectionSchema.index({ senderId: 1, receiverId: 1 }, { unique: true });

const Connection: Model<IConnection> = mongoose.models.Connection || mongoose.model<IConnection>("Connection", ConnectionSchema);

export default Connection;
