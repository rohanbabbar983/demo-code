"use client";

import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";

import { Table } from '@tiptap/extension-table/table'
import { TableHeader } from '@tiptap/extension-table/header'
import { TableCell } from '@tiptap/extension-table/cell'
import { TableRow } from '@tiptap/extension-table/row'

import {
  Bold,
  Italic,
  Strikethrough,
  Heading1,
  Heading2,
  List,
  ListOrdered,
  Undo,
  Redo,
  LinkIcon,
  ImageIcon,
  Pilcrow,
} from "lucide-react";

const MenuBar = ({ editor }) => {
  if (!editor) return null;

  const addImage = () => {
    const url = window.prompt("Enter image URL");
    if (url) {
      editor.chain().focus().setImage({ src: url }).run();
    }
  };

  const setLink = () => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter URL", previousUrl);

    if (url === null) return; // cancelled
    if (url === "") {
      editor.chain().focus().unsetLink().run();
      return;
    }

    editor.chain().focus().setLink({ href: url }).run();
  };

  return (
    <div className="flex flex-wrap gap-2 border-b border-gray-200 bg-gray-50 p-2 rounded-t-md">
      {[
        {
          icon: <Bold size={16} />,
          action: () => editor.chain().focus().toggleBold().run(),
          active: editor.isActive("bold"),
        },
        {
          icon: <Italic size={16} />,
          action: () => editor.chain().focus().toggleItalic().run(),
          active: editor.isActive("italic"),
        },
        {
          icon: <Strikethrough size={16} />,
          action: () => editor.chain().focus().toggleStrike().run(),
          active: editor.isActive("strike"),
        },
        {
          icon: <Pilcrow size={16} />,
          action: () => editor.chain().focus().setParagraph().run(),
          active: editor.isActive("paragraph"),
        },
        {
          icon: <Heading1 size={16} />,
          action: () =>
            editor.chain().focus().toggleHeading({ level: 1 }).run(),
          active: editor.isActive("heading", { level: 1 }),
        },
        {
          icon: <Heading2 size={16} />,
          action: () =>
            editor.chain().focus().toggleHeading({ level: 2 }).run(),
          active: editor.isActive("heading", { level: 2 }),
        },
        {
          icon: <List size={16} />,
          action: () => editor.chain().focus().toggleBulletList().run(),
          active: editor.isActive("bulletList"),
        },
        {
          icon: <ListOrdered size={16} />,
          action: () => editor.chain().focus().toggleOrderedList().run(),
          active: editor.isActive("orderedList"),
        },
      ].map((btn, i) => (
        <button
          key={i}
          type="button"
          onClick={btn.action}
          className={`p-1.5 rounded hover:bg-gray-200 transition ${
            btn.active ? "bg-blue-500 text-white" : "bg-white"
          }`}
        >
          {btn.icon}
        </button>
      ))}

      {/* Link */}
      <button
        type="button"
        onClick={setLink}
        className={`p-1.5 rounded hover:bg-gray-200 transition ${
          editor.isActive("link") ? "bg-blue-500 text-white" : "bg-white"
        }`}
      >
        <LinkIcon size={16} />
      </button>

      {/* Image */}
      <button
        type="button"
        onClick={addImage}
        className="p-1.5 rounded hover:bg-gray-200 transition bg-white"
      >
        <ImageIcon size={16} />
      </button>

      {/* Undo/Redo */}
      <button
        type="button"
        onClick={() => editor.chain().focus().undo().run()}
        className="p-1.5 rounded hover:bg-gray-200 transition bg-white"
      >
        <Undo size={16} />
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().redo().run()}
        className="p-1.5 rounded hover:bg-gray-200 transition bg-white"
      >
        <Redo size={16} />
      </button>
    </div>
  );
};

const Tiptap = ({ content, onChange }) => {
  const editor = useEditor({
    editorProps:{
        attributes:{
            class: "focus:outline-none print:border-0 border bg-white flex flex-col min-h-[800px] w-[1058px] max-w-[90vw] p-4 cursor-text"
        }
    },
    extensions: [
      StarterKit,
      Table,
      TableCell,
      TableHeader,
      TableRow,
      Link.configure({
        openOnClick: false,
      }),
      Image,
    ],
    content: content || `<p>Write something...</p>`,
    onUpdate: ({ editor }) => {
      onChange({
        html: editor.getHTML(),
        json: editor.getJSON(),
      });
    },
    immediatelyRender: false,
  });

  return (
    <div className="size-full bg-[#f9fbfd] border border-gray-300 rounded-md px-4 overflow-x-auto print:p-0 print:bg-white print:overflow-visible">
      <MenuBar editor={editor} />
      <div className="min-w-max flex  py-2 print:py-0 mx-auto print:w-full print:min-w-0">
        <EditorContent
          editor={editor}
          className="p-4 min-h-[80vh] outline-none focus:outline-none prose prose-sm max-w-none"
        />
      </div>
    </div>
  );
};

export default Tiptap;
