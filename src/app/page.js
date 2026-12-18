import AskShell from "@/components/ask/AskShell";
import AskHome from "@/components/ask/AskHome";
import { og } from "@/components/site/seo";

export const metadata = {
  title: { absolute: "Christoffer Tan — Ask" },
  alternates: { canonical: "/" },
  openGraph: og({ title: "Christoffer Tan", url: "/" }),
};

export default function Home() {
  return (
    <AskShell>
      <AskHome />
    </AskShell>
  );
}
