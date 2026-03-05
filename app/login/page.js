"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);

export default function Login() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const login = async () => {
    const { error } = await supabase.auth.signInWithOtp({
      email: email,
    });

    if (error) {
      setMessage("Hata oluştu");
    } else {
      setMessage("Giriş linki mailine gönderildi");
    }
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Vault Login</h1>

      <input
        type="email"
        placeholder="Email gir"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <br /><br />

      <button onClick={login}>Giriş linki gönder</button>

      <p>{message}</p>
    </div>
  );
}