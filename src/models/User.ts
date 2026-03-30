import mongoose, { Schema, Document, Model } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password?: string;
  contactNumber?: string;
  age?: number;
  gender?: "Male" | "Female" | "Other";
  profileImage?: string;
  isVerified: boolean;
  verificationCode?: string;
  address?: string;
  religion?: string;
  education?: string;
  occupation?: string;
  bio?: string;
  maritalStatus?: "Never Married" | "Divorced" | "Widowed" | "Awaiting Divorce" | "Annulled";
  lookingFor?: "Male" | "Female" | "Other" | "Any";
  searchRadius?: number;
  createdAt: Date;
}

const UserSchema: Schema = new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String },
  contactNumber: { type: String },
  age: { type: Number },
  gender: { type: String, enum: ["Male", "Female", "Other"] },
  profileImage: { type: String },
  isVerified: { type: Boolean, default: false },
  verificationCode: { type: String },
  address: { type: String },
  religion: { type: String },
  education: { type: String },
  occupation: { type: String },
  bio: { type: String },
  maritalStatus: { type: String, enum: ["Never Married", "Divorced", "Widowed", "Awaiting Divorce", "Annulled"] },
  lookingFor: { type: String, enum: ["Male", "Female", "Other", "Any"] },
  searchRadius: { type: Number, default: 50 },
  createdAt: { type: Date, default: Date.now },
});

const User: Model<IUser> = mongoose.models.User || mongoose.model<IUser>("User", UserSchema);

export default User;
