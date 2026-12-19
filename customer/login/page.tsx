"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function CustomerLogin() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function login(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("role")
      .eq("id", data.user.id)
      .single();

    if (profileError || profile?.role !== "customer") {
      await supabase.auth.signOut();
      setMessage("Ye Customer account nahi hai.");
      setLoading(false);
      return;
    }

    router.push("/customer/dashboard");
    router.refresh();
  }

  return (
    <main style={{ maxWidth: 420, margin: "50px auto", padding: 24 }}>
      <h1>Customer Login</h1>

      <form onSubmit={login}>
        <input
          required
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          required
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button disabled={loading}>
          {loading ? "Please wait..." : "Login"}
        </button>
      </form>

      <p>{message}</p>
      <a href="/customer/register">Create Customer Account</a>
    </main>
  );
}
