import Link from "next/link";
import { SunMark } from "@/components/ui/Icons";

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-ink px-6 text-center">
      <SunMark className="size-12 text-gold" />
      <p className="eyebrow mt-10 text-mist">Error 404</p>
      <h1 className="text-display-lg mt-6">
        This page has <span className="accent">set.</span>
      </h1>
      <p className="mt-6 max-w-md text-mist">The page you are looking for does not exist or has moved.</p>
      <Link
        href="/"
        className="mt-10 inline-flex h-14 items-center rounded-full bg-gold px-8 text-sm font-medium text-ink transition-colors hover:bg-white"
      >
        Return home
      </Link>
    </main>
  );
}
