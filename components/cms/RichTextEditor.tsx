"use client";

import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import TextAlign from "@tiptap/extension-text-align";
import { Table } from "@tiptap/extension-table";
import { TableRow } from "@tiptap/extension-table-row";
import { TableCell } from "@tiptap/extension-table-cell";
import { TableHeader } from "@tiptap/extension-table-header";
import { useEffect } from "react";

export function RichTextEditor({
  value,
  onChange,
}: {
  value: Record<string, unknown>;
  onChange: (value: Record<string, unknown>) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Link.configure({ openOnClick: false }),
      Image,
      TextAlign.configure({ types: ["heading", "paragraph"] }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
    ],
    content: value,
    onUpdate: ({ editor: current }) => onChange(current.getJSON()),
  });

  useEffect(() => {
    if (editor && value && JSON.stringify(editor.getJSON()) !== JSON.stringify(value)) {
      editor.commands.setContent(value);
    }
  }, [editor, value]);

  if (!editor) return <div className="h-96 rounded border border-[#d8c8b2] bg-white" />;

  const button = (label: string, action: () => void, active = false) => (
    <button type="button" onClick={action} className={`rounded px-2 py-1 text-xs ${active ? "bg-[#183d32] text-white" : "border border-[#d8c8b2]"}`}>{label}</button>
  );

  return (
    <div className="overflow-hidden rounded-[6px] border border-[#d8c8b2] bg-white">
      <div className="flex flex-wrap gap-1 border-b border-[#d8c8b2] p-2">
        {button("H2", () => editor.chain().focus().toggleHeading({ level: 2 }).run(), editor.isActive("heading", { level: 2 }))}
        {button("H3", () => editor.chain().focus().toggleHeading({ level: 3 }).run(), editor.isActive("heading", { level: 3 }))}
        {button("متن", () => editor.chain().focus().setParagraph().run(), editor.isActive("paragraph"))}
        {button("بولد", () => editor.chain().focus().toggleBold().run(), editor.isActive("bold"))}
        {button("ایتالیك", () => editor.chain().focus().toggleItalic().run(), editor.isActive("italic"))}
        {button("فهرست", () => editor.chain().focus().toggleBulletList().run(), editor.isActive("bulletList"))}
        {button("شماره", () => editor.chain().focus().toggleOrderedList().run(), editor.isActive("orderedList"))}
        {button("نقل‌قول", () => editor.chain().focus().toggleBlockquote().run(), editor.isActive("blockquote"))}
        {button("جدول", () => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run())}
        {button("راست", () => editor.chain().focus().setTextAlign("right").run())}
        {button("وسط", () => editor.chain().focus().setTextAlign("center").run())}
      </div>
      <EditorContent editor={editor} className="[&_.tiptap]:min-h-[420px] [&_.tiptap]:p-6 [&_.tiptap]:outline-none [&_.tiptap_h2]:text-2xl [&_.tiptap_h3]:text-xl [&_.tiptap_table]:w-full [&_.tiptap_td]:border [&_.tiptap_td]:border-[#d8c8b2] [&_.tiptap_td]:p-2 [&_.tiptap_th]:border [&_.tiptap_th]:border-[#d8c8b2] [&_.tiptap_th]:p-2" />
    </div>
  );
}
