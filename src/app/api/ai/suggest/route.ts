import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function POST(request: NextRequest) {
  try {
    const { prompt, context } = await request.json();

    // Check if we have a valid OpenAI API key
    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === 'demo_key_for_development') {
      // Return a mock response for development/demo purposes
      const mockSuggestions = [
        "Here's a helpful suggestion: Consider adding more specific details to make your writing more engaging.",
        "Try restructuring this paragraph to improve flow and readability.",
        "This could benefit from adding examples or evidence to support your points.",
        "Consider using more active voice to make your writing more dynamic.",
        "You might want to break this into shorter sentences for better clarity."
      ];

      const suggestion = mockSuggestions[Math.floor(Math.random() * mockSuggestions.length)];
      return NextResponse.json({ suggestion });
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        {
          role: "system",
          content: "You are an AI writing assistant. Help improve the user's writing with suggestions, rewrites, and code generation. Be helpful and concise.",
        },
        {
          role: "user",
          content: `Context: ${context}\n\nRequest: ${prompt}`,
        },
      ],
      max_tokens: 1000,
    });

    const suggestion = completion.choices[0]?.message?.content || "No suggestion available";

    return NextResponse.json({ suggestion });
  } catch (error) {
    console.error("AI API error:", error);
    // Fallback to mock suggestion if API fails
    const mockSuggestions = [
      "Here's a helpful suggestion: Consider adding more specific details to make your writing more engaging.",
      "Try restructuring this paragraph to improve flow and readability.",
      "This could benefit from adding examples or evidence to support your points.",
      "Consider using more active voice to make your writing more dynamic.",
      "You might want to break this into shorter sentences for better clarity."
    ];

    const suggestion = mockSuggestions[Math.floor(Math.random() * mockSuggestions.length)];
    return NextResponse.json({ suggestion });
  }
}