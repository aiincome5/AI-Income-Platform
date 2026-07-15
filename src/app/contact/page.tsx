import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "残土BANK OKINAWAへのお問い合わせはこちらから。",
};

export default function ContactPage() {
  return (
    <Container className="py-10">
      <h1 className="mb-2 text-2xl font-black text-slate-900 sm:text-3xl">
        お問い合わせ
      </h1>
      <p className="mb-8 text-slate-500">
        サービスに関するご質問・ご相談はこちらのフォームからお気軽にお問い合わせください。
      </p>
      <ContactForm />
    </Container>
  );
}
