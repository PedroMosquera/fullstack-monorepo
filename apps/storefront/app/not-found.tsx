import Link from "next/link";

export default function NotFound() {
  return (
    <main>
      <h1>Not found</h1>
      <p>
        That product does not exist (anymore?). <Link href="/">Back to the shop</Link>
      </p>
    </main>
  );
}
