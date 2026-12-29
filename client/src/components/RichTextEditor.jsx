import { useEffect, useRef } from "react";

export default function RichTextEditor({ value, onChange }) {
  const editorRef = useRef(null);

  useEffect(() => {
    if (editorRef.current && editorRef.current.innerHTML !== value) {
      editorRef.current.innerHTML = value || "";
    }
  }, [value]);

  const exec = (command, commandValue = null) => {
    editorRef.current?.focus();
    document.execCommand(command, false, commandValue);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  const handleLink = () => {
    const url = window.prompt("Enter link URL (https://...):");
    if (!url) return;
    const normalized = url.startsWith("http://") || url.startsWith("https://")
      ? url
      : `https://${url}`;
    exec("createLink", normalized);
  };

  return (
    <div className="border border-gray-300 rounded-lg overflow-hidden bg-white">
      <div className="flex flex-wrap items-center gap-1.5 px-3 py-2 bg-gray-50 border-b border-gray-200">
        <button
          type="button"
          onClick={() => exec("bold")}
          className="px-2.5 py-1 text-sm font-bold border border-gray-300 rounded bg-white hover:bg-gray-100"
          title="Bold"
        >
          B
        </button>
        <button
          type="button"
          onClick={() => exec("italic")}
          className="px-2.5 py-1 text-sm italic border border-gray-300 rounded bg-white hover:bg-gray-100"
          title="Italic"
        >
          I
        </button>
        <button
          type="button"
          onClick={() => exec("underline")}
          className="px-2.5 py-1 text-sm underline border border-gray-300 rounded bg-white hover:bg-gray-100"
          title="Underline"
        >
          U
        </button>
        <button
          type="button"
          onClick={() => exec("insertUnorderedList")}
          className="px-2.5 py-1 text-sm border border-gray-300 rounded bg-white hover:bg-gray-100"
          title="Bullet List"
        >
          • List
        </button>
        <button
          type="button"
          onClick={handleLink}
          className="px-2.5 py-1 text-sm border border-gray-300 rounded bg-white hover:bg-gray-100 text-blue-600"
          title="Insert Hyperlink"
        >
          Link
        </button>
        <label
          className="flex items-center gap-1 px-2 py-1 text-sm border border-gray-300 rounded bg-white hover:bg-gray-100 cursor-pointer"
          title="Text Color"
        >
          <span>Color</span>
          <input
            type="color"
            defaultValue="#111827"
            onChange={(e) => exec("foreColor", e.target.value)}
            className="w-5 h-5 p-0 border-0 cursor-pointer"
          />
        </label>
        <button
          type="button"
          onClick={() => exec("removeFormat")}
          className="px-2.5 py-1 text-xs border border-gray-300 rounded bg-white hover:bg-gray-100 text-gray-600 ml-auto"
          title="Clear Formatting"
        >
          Clear
        </button>
      </div>

      <div
        ref={editorRef}
        contentEditable
        onInput={(e) => onChange(e.currentTarget.innerHTML)}
        className="min-h-[180px] p-3 text-sm text-gray-900 focus:outline-none prose prose-sm max-w-none"
        data-placeholder="Write job description..."
      />
    </div>
  );
}
