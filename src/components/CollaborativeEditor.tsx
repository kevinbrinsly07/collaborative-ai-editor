"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import { createEditor, Descendant, Editor } from "slate";
import { Slate, Editable, withReact, useSlate, RenderElementProps, RenderLeafProps } from "slate-react";
import { withHistory } from "slate-history";
import AISuggestions from "./AISuggestions";

const initialValue: Descendant[] = [
  {
    type: "paragraph",
    children: [{ text: "Start writing your collaborative document..." }],
  },
];

function Toolbar() {
  const editor = useSlate();

  const isMarkActive = (format: string) => {
    const marks = Editor.marks(editor);
    return marks ? marks[format as keyof typeof marks] === true : false;
  };

  const toggleMark = (format: string) => {
    const isActive = isMarkActive(format);
    if (isActive) {
      Editor.removeMark(editor, format);
    } else {
      Editor.addMark(editor, format, true);
    }
  };

  return (
    <div className="flex gap-2 mb-4 p-2 border-b">
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          toggleMark("bold");
        }}
        className={`px-3 py-1 rounded ${isMarkActive("bold") ? "bg-blue-500 text-white" : "bg-gray-200"}`}
      >
        <strong>B</strong>
      </button>
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          toggleMark("italic");
        }}
        className={`px-3 py-1 rounded ${isMarkActive("italic") ? "bg-blue-500 text-white" : "bg-gray-200"}`}
      >
        <em>I</em>
      </button>
      <button
        onMouseDown={(e) => {
          e.preventDefault();
          toggleMark("underline");
        }}
        className={`px-3 py-1 rounded ${isMarkActive("underline") ? "bg-blue-500 text-white" : "bg-gray-200"}`}
      >
        <u>U</u>
      </button>
    </div>
  );
}

function CollaborativeEditor({ showAIModal, onCloseAIModal }: { showAIModal: boolean; onCloseAIModal: () => void }) {
  const [mounted, setMounted] = useState(false);

  const editor = useMemo(() => {
    return withHistory(withReact(createEditor()));
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const handleChange = useCallback(() => {
    // Handle typing indicators here in a real collaborative setup
  }, []);

  const renderElement = useCallback((props: RenderElementProps) => {
    switch (props.element.type) {
      case "heading":
        return <h1 {...props.attributes}>{props.children}</h1>;
      default:
        return <p {...props.attributes}>{props.children}</p>;
    }
  }, []);

  const renderLeaf = useCallback((props: RenderLeafProps) => {
    let { children } = props;
    if (props.leaf.bold) {
      children = <strong>{children}</strong>;
    }
    if (props.leaf.italic) {
      children = <em>{children}</em>;
    }
    if (props.leaf.underline) {
      children = <u>{children}</u>;
    }
    return <span {...props.attributes}>{children}</span>;
  }, []);

  if (!mounted) {
    return <div className="min-h-[500px] p-4 border rounded-lg bg-gray-50">Loading editor...</div>;
  }

  return (
    <>
      <Slate editor={editor} initialValue={initialValue} onChange={handleChange}>
        <Toolbar />
        <Editable
          className="min-h-[500px] p-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 prose max-w-none text-gray-900"
          placeholder="Start typing..."
          renderElement={renderElement}
          renderLeaf={renderLeaf}
          onKeyDown={(event) => {
            if (!event.ctrlKey) return;

            switch (event.key) {
              case "b": {
                event.preventDefault();
                const isActive = Editor.marks(editor)?.bold;
                if (isActive) {
                  Editor.removeMark(editor, "bold");
                } else {
                  Editor.addMark(editor, "bold", true);
                }
                break;
              }
              case "i": {
                event.preventDefault();
                const isActive = Editor.marks(editor)?.italic;
                if (isActive) {
                  Editor.removeMark(editor, "italic");
                } else {
                  Editor.addMark(editor, "italic", true);
                }
                break;
              }
              case "u": {
                event.preventDefault();
                const isActive = Editor.marks(editor)?.underline;
                if (isActive) {
                  Editor.removeMark(editor, "underline");
                } else {
                  Editor.addMark(editor, "underline", true);
                }
                break;
              }
            }
          }}
        />

        <AISuggestions
          isOpen={showAIModal}
          onClose={onCloseAIModal}
        />
      </Slate>
    </>
  );
}

function ExportModal({ onClose }: { onClose: () => void }) {
  const handleExport = async (format: string) => {
    // This is a simplified export - in a real app you'd get the actual content
    const mockContent = [
      {
        type: "paragraph",
        children: [{ text: "This is exported content from the collaborative editor." }],
      },
    ];

    try {
      const response = await fetch("/api/export", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ content: mockContent, format }),
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `document.${format}`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        window.URL.revokeObjectURL(url);
        onClose();
      }
    } catch (error) {
      console.error("Export failed:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">Export Document</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <div className="space-y-3">
          <button
            onClick={() => handleExport("txt")}
            className="w-full p-3 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Export as Plain Text (.txt)
          </button>
          <button
            onClick={() => handleExport("html")}
            className="w-full p-3 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Export as HTML (.html)
          </button>
        </div>
      </div>
    </div>
  );
}

export default function EditorWrapper() {
  const [showAIModal, setShowAIModal] = useState(false);
  const [showExportModal, setShowExportModal] = useState(false);

  const handleSaveVersion = async () => {
    // Get current editor content from the room
    // This is a simplified version - in a real app you'd get the content from the editor
    alert("Version saved! (This would save to database)");
  };

  const handleExport = () => {
    setShowExportModal(true);
  };

  return (
    <div className="relative max-w-4xl mx-auto p-6">
      <div className="mb-4 flex justify-between items-center">
        <div className="text-sm text-gray-600">
          Real-time collaboration demo (single user mode)
        </div>
        <div className="flex gap-2">
          <button
            onClick={handleSaveVersion}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600"
          >
            Save Version
          </button>
          <button
            onClick={handleExport}
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Export
          </button>
          <button
            onClick={() => setShowAIModal(true)}
            className="px-4 py-2 bg-purple-500 text-white rounded hover:bg-purple-600"
          >
            AI Suggest
          </button>
        </div>
      </div>

      <CollaborativeEditor showAIModal={showAIModal} onCloseAIModal={() => setShowAIModal(false)} />

      {showExportModal && (
        <ExportModal onClose={() => setShowExportModal(false)} />
      )}
    </div>
  );
}