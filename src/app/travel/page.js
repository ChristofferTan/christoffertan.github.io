import Link from "next/link";
import RedirectTo from "@/components/site/RedirectTo";

// The old /travel/ page now lives in Rewind. Static hosting can't send a 301, so redirect on the client.
export const metadata = {
  title: "Moved to Rewind",
  robots: { index: false },
  alternates: { canonical: "/rewind/" },
};

export default function Travel() {
  return (
    <main id="main" className="mx-auto w-full max-w-column flex-1 px-5 py-20">
      <RedirectTo href="/rewind/#places-h" />
      <h1 className="font-display text-[40px] text-ink">Travel moved to Rewind.</h1>
      <p className="mt-3 text-[17px] text-ink-soft">
        Places now live alongside the years they belong to. <Link href="/rewind/#places-h" className="link">Go to Rewind</Link>.
      </p>
    </main>
  );
}
