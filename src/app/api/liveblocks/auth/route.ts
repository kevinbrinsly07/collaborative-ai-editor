import { NextRequest } from "next/server";

// Mock Liveblocks auth for demo purposes
export async function POST(request: NextRequest) {
  await request.json();

  // For demo purposes, return a mock auth response
  // In production, you'd use the real Liveblocks auth
  return new Response(JSON.stringify({
    token: "mock-jwt-token",
    user: {
      id: "user-" + Math.random().toString(36).substring(7),
      info: {
        name: "Anonymous User",
        avatar: "https://liveblocks.io/avatars/avatar-1.png",
      },
    },
  }), {
    status: 200,
    headers: {
      "Content-Type": "application/json",
    },
  });
}