import { EditorClient } from "@/components/editor/EditorClient";

export default function EditorPage({ params }: { params: { clipId: string } }) {
  return <EditorClient clipId={params.clipId} />;
}
