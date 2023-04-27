import { useRouter } from "next/router";

export default function Thanks() {
  const { query } = useRouter();
  return (
    <main>
      <h1>Thanks!</h1>
      <p>Order #{query.order} placed. No emails yet.</p>
    </main>
  );
}
