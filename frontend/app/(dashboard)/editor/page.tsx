import { EditorClient } from "@/components/editor/EditorClient";

export default function VideoEditorPage() {
  // Me-mount komponen EditorClient yang sudah Full-Functional (Zustand + Rendering + Controls)
  // Menambahkan dummy clipId karena halaman ini adalah root /editor (bukan /editor/[id])
  return <EditorClient clipId="live-editor-demo" />;
}
