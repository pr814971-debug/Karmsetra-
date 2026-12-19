"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function CustomerDashboard() {
  const router = useRouter();
  const [name, setName] = useState("Customer");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/customer/login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, role")
        .eq("id", user.id)
        .single();

      if (error || !data || data.role !== "customer") {
        await supabase.auth.signOut();
        router.replace("/customer/login");
        return;
      }

      setName(data.full_name || "Customer");
      setLoading(false);
    }

    loadProfile();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/customer/login");
  }

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <main style={{ maxWidth: 700, margin: "40px auto", padding: 24 }}>
      <h1>Welcome, {name}!</h1>
      <h2>Customer Dashboard</h2>
      <p>Welcome to your Karmsetra account.</p>

      <button onClick={() => router.push("/professionals")}>
        Find Professionals
      </button>

      <p>
        <button onClick={logout}>Logout</button>
      </p>
    </main>
  );
}
