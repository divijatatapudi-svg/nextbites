import Link from "next/link";

export default function NavBar() {
  return (
    <header className="w-full border-b border-black/10 px-6 py-4 dark:border-white/15">
      <nav className="mx-auto flex w-full max-w-5xl items-center" aria-label="Main navigation">
        <Link className="text-xl font-semibold tracking-tight" href="/">
          NextBites
        </Link>
      </nav>
    </header>
  );
}
