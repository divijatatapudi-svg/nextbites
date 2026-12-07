import Link from "next/link";

export default function NotFound() {
  return (
    <main className="state-page">
      <section className="state-panel">
        <h1>Recipe not found</h1>
        <p>We couldn&apos;t find that recipe. Try exploring the recipes on our homepage.</p>
        <Link className="state-link" href="/">
          Back to recipes
        </Link>
      </section>
    </main>
  );
}
