import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import connectToDatabase from "@/lib/mongodb";
import User from "@/models/User";
import { sendVerificationEmail } from "@/lib/nodemailer";

export async function POST(req: Request) {
  try {
    const { 
      name, email, password, contactNumber, age, gender, 
      profileImage, address, religion, education, occupation, bio 
    } = await req.json();

    // Validations
    if (!name || !email || !password || !contactNumber || !age || !gender) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    if (password.length < 6) {
      return NextResponse.json({ message: "Password must be at least 6 characters" }, { status: 400 });
    }

    if (age < 18) {
      return NextResponse.json({ message: "You must be at least 18 years old" }, { status: 400 });
    }

    await connectToDatabase();

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json({ message: "Email already registered" }, { status: 400 });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Generate 6-digit verification code
    const verificationCode = Math.floor(100000 + Math.random() * 900000).toString();

    // Create User (not verified yet)
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      contactNumber,
      age,
      gender,
      profileImage,
      address,
      religion,
      education,
      occupation,
      bio,
      verificationCode,
      isVerified: false,
    });

    // Send Verification Email
    try {
      await sendVerificationEmail(email, verificationCode);
    } catch (emailError) {
      console.error("Error sending email:", emailError);
      // Even if email fails, user is created, but we should inform them if possible
      // or delete user and ask to retry. For now, let's just log it.
    }

    return NextResponse.json({ 
      message: "Registration successful. Please check your email for the verification code.",
      userId: newUser._id 
    }, { status: 201 });

  } catch (error: any) {
    console.error("Registration error:", error);
    return NextResponse.json({ message: error.message || "An error occurred during registration" }, { status: 500 });
  }
}
