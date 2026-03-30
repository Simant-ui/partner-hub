import { NextResponse } from "next/server";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";

export async function POST(req: Request) {
  try {
    const { email, code } = await req.json();

    if (!email || !code) {
      return NextResponse.json({ message: "Email and code are required" }, { status: 400 });
    }

    await connectToDatabase();

    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    if (user.isVerified) {
      return NextResponse.json({ message: "Email is already verified" }, { status: 200 });
    }

    if (user.verificationCode !== code) {
      return NextResponse.json({ message: "Invalid verification code" }, { status: 400 });
    }

    // Mark as verified and clear code
    user.isVerified = true;
    user.verificationCode = undefined;
    await user.save();

    return NextResponse.json({ message: "Email verified successfully" }, { status: 200 });

  } catch (error: any) {
    console.error("Verification error:", error);
    return NextResponse.json({ message: error.message || "An error occurred during verification" }, { status: 500 });
  }
}
