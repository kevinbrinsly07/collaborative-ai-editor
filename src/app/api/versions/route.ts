import { NextRequest, NextResponse } from "next/server";

interface Version {
  id: string;
  documentId: string;
  content: string;
  createdAt: string;
}

// Mock database for demo purposes
const mockVersions: Version[] = [];

export async function POST(request: NextRequest) {
  try {
    const { documentId, content } = await request.json();

    // Mock saving version
    const version: Version = {
      id: Math.random().toString(36).substring(7),
      documentId: documentId || "default-document",
      content: JSON.stringify(content),
      createdAt: new Date().toISOString(),
    };

    mockVersions.push(version);

    return NextResponse.json({ version });
  } catch (error) {
    console.error("Save version error:", error);
    return NextResponse.json(
      { error: "Failed to save version" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    return NextResponse.json({ versions: mockVersions });
  } catch (error) {
    console.error("Get versions error:", error);
    return NextResponse.json(
      { error: "Failed to get versions" },
      { status: 500 }
    );
  }
}