import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-svh flex-col justify-between px-6 pb-10 pt-28 md:px-10">
      <p className="label">404 — Page not found</p>
      <div>
        <p className="max-w-[18ch] text-4xl leading-[1.05] tracking-tight md:text-7xl">
          That page isn&apos;t here.
        </p>
        <Link href="/" className="label mt-8 inline-block underline underline-offset-4 hover:text-fg">
          ← Back to the portfolio
        </Link>
      </div>
    </main>
  );
}
