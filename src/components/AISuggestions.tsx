"use client";

import { useState } from "react";
import { useSlate } from "slate-react";
import { Transforms } from "slate";

interface AISuggestionsProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AISuggestions({ isOpen, onClose }: AISuggestionsProps) {
  const [prompt, setPrompt] = useState("");
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);
  const editor = useSlate();

  const handleGenerate = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    try {
      // Get current editor content as context
      const content = JSON.stringify(editor.children);
      const context = content.slice(0, 500); // Limit context length

      const response = await fetch("/api/ai/suggest", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
          context: context.slice(0, 500), // Limit context length
        }),
      });

      const data = await response.json();
      setSuggestion(data.suggestion);
    } catch (error) {
      console.error("Failed to generate suggestion:", error);
      setSuggestion("Failed to generate suggestion. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleInsert = () => {
    if (!suggestion) return;

    // Insert the suggestion at cursor position
    Transforms.insertText(editor, suggestion);
    onClose();
    setPrompt("");
    setSuggestion("");
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black text-gray-700 bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">AI Writing Assistant</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              What would you like help with?
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., 'Rewrite this paragraph to be more concise' or 'Generate a code example for...'"
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={loading || !prompt.trim()}
            className="w-full bg-purple-500 text-white py-2 px-4 rounded-lg hover:bg-purple-600 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Generating..." : "Generate Suggestion"}
          </button>

          {suggestion && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                AI Suggestion:
              </label>
              <div className="p-3 bg-gray-50 rounded-lg border max-h-40 overflow-y-auto">
                <pre className="whitespace-pre-wrap text-sm">{suggestion}</pre>
              </div>
              <button
                onClick={handleInsert}
                className="mt-2 bg-green-500 text-white py-2 px-4 rounded hover:bg-green-600"
              >
                Insert into Document
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}