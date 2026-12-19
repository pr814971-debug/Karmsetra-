
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function CustomerRegister() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function register(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          role: "customer",
          phone,
          city
        }
      }
    });

    if (error) {
      setMessage(error.message);
      setLoading(false);
      return;
    }

    if (data.session) {
      const { error: profileError } = await supabase
        .from("profiles")
        .insert({
          id: data.user!.id,
          full_name: name,
          role: "customer",
          phone,
          city
        });

      if (profileError) {
        setMessage("Account bana, lekin profile save nahi hua: " + profileError.message);
        setLoading(false);
        return;
      }

      router.push("/customer/dashboard");
    } else {
      setMessage("Registration successful! Email verify karke login karein.");
    }

    setLoading(false);
  }

  return (
    <main style={{maxWidth:420,margin:"50px auto",padding:24}}>
      <h1>Customer Registration</h1>
      <form onSubmit={register}>
        <input required placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
        <input required type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input required type="password" minLength={8} placeholder="Password (8 characters)" value={password} onChange={e=>setPassword(e.target.value)} />
        <input placeholder="Phone" value={phone} onChange={e=>setPhone(e.target.value)} />
        <input placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
        <button disabled={loading}>{loading ? "Please wait..." : "Create Account"}</button>
      </form>
      <p>{message}</p>
      <p>Already registered? <a href="/customer/login">Login</a></p>
    </main>
  );
}
