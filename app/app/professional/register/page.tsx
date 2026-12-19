
"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function ProfessionalRegister() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [city, setCity] = useState("");
  const [skill, setSkill] = useState("");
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
          role: "professional",
          city,
          skill
        }
      }
    });

    if (error) {
      setMessage(error.message);
    } else if (data.session) {
      setMessage("Registration successful! Ab Professional Login karein.");
    } else {
      setMessage("Registration successful! Email verify karke login karein.");
    }

    setLoading(false);
  }

  return (
    <main style={{maxWidth:420,margin:"40px auto",padding:24}}>
      <h1>Professional Registration</h1>

      <form onSubmit={register}>
        <input required placeholder="Full Name" value={name} onChange={e=>setName(e.target.value)} />
        <input required type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input required type="password" minLength={8} placeholder="Password (8 characters)" value={password} onChange={e=>setPassword(e.target.value)} />
        <input required placeholder="City" value={city} onChange={e=>setCity(e.target.value)} />
        <input required placeholder="Your Skill / Profession" value={skill} onChange={e=>setSkill(e.target.value)} />

        <button disabled={loading}>
          {loading ? "Please wait..." : "Register as Professional"}
        </button>
      </form>

      <p>{message}</p>
      <a href="/professional/login">Already registered? Login</a>
    </main>
  );
}
