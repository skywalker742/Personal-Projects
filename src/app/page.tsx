import Link from "next/link";

export default function Home() {
  return (
    <div className="ruled min-h-[70vh]">
      <div className="mx-auto max-w-3xl px-4 py-12 pl-14">
        <h1 className="text-3xl font-semibold leading-[48px]">Learn Gregg Shorthand Simplified</h1>
        <p className="mt-0 leading-[48px] text-ink-soft">
          Type English and watch it written in Gregg, stroke by stroke.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/playground" className="rounded-md bg-accent px-4 py-2 text-paper">
            Open the Playground
          </Link>
          <Link href="/lessons" className="rounded-md border border-border px-4 py-2">
            Lessons
          </Link>
        </div>
      </div>
    </div>
  );
}
