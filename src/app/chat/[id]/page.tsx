import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ChatThread } from "@/components/chat/ChatThread";

export const metadata: Metadata = {
  title: "チャット",
};

export default async function ChatRoomPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <Container className="max-w-2xl py-10">
      <ChatThread roomId={id} />
    </Container>
  );
}
