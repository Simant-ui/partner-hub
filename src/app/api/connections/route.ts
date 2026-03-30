import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import connectDB from "@/lib/mongodb";
import Connection from "@/models/Connection";
import User from "@/models/User";

// POST: Send a connection request
export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { receiverId } = await req.json();
    if (!receiverId) {
      return NextResponse.json({ message: "Receiver ID is required" }, { status: 400 });
    }

    await connectDB();

    const sender = await User.findOne({ email: session.user.email });
    if (!sender) {
      return NextResponse.json({ message: "Sender not found" }, { status: 404 });
    }

    // Check if connection already exists
    const existingConnection = await Connection.findOne({
      senderId: sender._id,
      receiverId: receiverId
    });

    if (existingConnection) {
      return NextResponse.json({ message: "Connection request already sent" }, { status: 400 });
    }

    // Create a new connection request
    const newConnection = await Connection.create({
      senderId: sender._id,
      receiverId: receiverId,
      status: "pending"
    });

    return NextResponse.json({ message: "Connection request sent successfully", connection: newConnection }, { status: 201 });
  } catch (error: any) {
    console.error("Error creating connection:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

// GET: Get connections (can be filtered by status or list of connections for current user)
export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session || !session.user?.email) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const user = await User.findOne({ email: session.user.email });
    if (!user) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    // Get all connections where the user is either sender or receiver
    const connections = await Connection.find({
      $or: [{ senderId: user._id }, { receiverId: user._id }]
    })
    .populate("senderId", "name profileImage occupation")
    .populate("receiverId", "name profileImage occupation");

    return NextResponse.json({ connections }, { status: 200 });
  } catch (error: any) {
    console.error("Error fetching connections:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
