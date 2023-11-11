import { useState } from "react";

// TODO: real auth. the api doesn't check anything yet
export default function LoginPage() {
  const [password, setPassword] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (password === "admin") {
          localStorage.setItem("admin", "1");
          window.location.href = "/";
        }
      }}
    >
      <h2>Login</h2>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button type="submit">Log in</button>
    </form>
  );
}
