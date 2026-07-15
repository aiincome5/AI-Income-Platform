import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ChatRoomList } from "@/components/chat/ChatRoomList";

export const metadata: Metadata = {
  title: "チャット一覧",
};

export default function ChatListPage() {
  return (
    <Container className="max-w-2xl py-10">
      <h1 className="mb-6 text-2xl font-black text-slate-900">チャット一覧</h1>
      <ChatRoomList />
    </Container>
  );
}
