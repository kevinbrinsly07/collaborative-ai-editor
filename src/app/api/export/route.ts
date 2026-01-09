import { NextRequest, NextResponse } from "next/server";

interface SlateNode {
  type: string;
  children: Array<{
    text: string;
    bold?: boolean;
    italic?: boolean;
    underline?: boolean;
  }>;
}

export async function POST(request: NextRequest) {
  try {
    const { content, format } = await request.json();

    // Convert Slate.js content to plain text
    const plainText = (content as SlateNode[])
      .map((node) => {
        if (node.type === "paragraph") {
          return node.children.map((child) => child.text).join("");
        }
        return "";
      })
      .join("\n");

    if (format === "txt") {
      return new Response(plainText, {
        headers: {
          "Content-Type": "text/plain",
          "Content-Disposition": "attachment; filename=document.txt",
        },
      });
    }

    if (format === "html") {
      const html = (content as SlateNode[])
        .map((node) => {
          if (node.type === "paragraph") {
            const text = node.children
              .map((child) => {
                let text = child.text;
                if (child.bold) text = `<strong>${text}</strong>`;
                if (child.italic) text = `<em>${text}</em>`;
                if (child.underline) text = `<u>${text}</u>`;
                return text;
              })
              .join("");
            return `<p>${text}</p>`;
          }
          return "";
        })
        .join("");

      return new Response(`<!DOCTYPE html><html><body>${html}</body></html>`, {
        headers: {
          "Content-Type": "text/html",
          "Content-Disposition": "attachment; filename=document.html",
        },
      });
    }

    return NextResponse.json({ error: "Unsupported format" }, { status: 400 });
  } catch (error) {
    console.error("Export error:", error);
    return NextResponse.json(
      { error: "Failed to export document" },
      { status: 500 }
    );
  }
}