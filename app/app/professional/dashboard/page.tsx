
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function ProfessionalDashboard() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadProfile() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/professional/login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, city, role")
        .eq("id", user.id)
        .single();

      if (error || !data || data.role !== "professional") {
        await supabase.auth.signOut();
        router.replace("/professional/login");
        return;
      }

      setName(data.full_name);
      setCity(data.city || "");
      setLoading(false);
    }

    loadProfile();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/professional/login");
  }

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <main style={{ maxWidth: 700, margin: "40px auto", padding: 24 }}>
      <h1>Welcome, {name}!</h1>
      <h2>Professional Dashboard</h2>
      <p>City: {city}</p>
      <p>Welcome to Karmsetra Professional Panel.</p>

      <button onClick={() => router.push("/professionals")}>
        View Marketplace
      </button>

      <p>
        <button onClick={logout}>Logout</button>
      </p>
    </main>
  );
}
