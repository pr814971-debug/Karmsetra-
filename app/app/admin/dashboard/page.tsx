
"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function AdminDashboard() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [email, setEmail] = useState("");

  useEffect(() => {
    async function checkAdmin() {
      const { data: { user } } = await supabase.auth.getUser();

      if (!user) {
        router.replace("/admin/login");
        return;
      }

      const { data, error } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      if (error || data?.role !== "admin") {
        await supabase.auth.signOut();
        router.replace("/admin/login");
        return;
      }

      setEmail(user.email || "");
      setLoading(false);
    }

    checkAdmin();
  }, [router]);

  async function logout() {
    await supabase.auth.signOut();
    router.replace("/admin/login");
  }

  if (loading) return <p>Checking admin access...</p>;

  return (
    <main style={{ maxWidth: 800, margin: "40px auto", padding: 24 }}>
      <h1>Karmsetra Admin Panel</h1>
      <h2>Welcome Admin</h2>
      <p>Logged in as: {email}</p>

      <h3>Management</h3>
      <ul>
        <li>User Management</li>
        <li>Professional Verification</li>
        <li>Booking Management</li>
        <li>Commission Management</li>
        <li>Reports and Complaints</li>
      </ul>

      <p>These management modules will be connected next.</p>

      <button onClick={logout}>Admin Logout</button>
    </main>
  );
}
