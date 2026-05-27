"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {

  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (
      email === "admin@shabdkalash.com" &&
      password === "123456"
    ) {
      router.push("/admin/dashboard");
    } else {
      alert("Wrong Email or Password");
    }

  };

  return (
    <main className="min-h-screen bg-black flex justify-center items-center px-6">

      <div className="bg-[#1a1a1a] p-10 rounded-[30px] w-full max-w-md text-white">

        <h1 className="text-4xl font-bold text-center">
          Admin Login
        </h1>

        <div className="mt-10 grid gap-6">

          <input
            type="email"
            placeholder="Admin Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="px-5 py-4 rounded-xl text-black"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="px-5 py-4 rounded-xl text-black"
          />

          <button
            onClick={handleLogin}
            className="bg-orange-500 hover:bg-orange-600 py-4 rounded-xl text-xl font-semibold"
          >
            Login
          </button>

        </div>

      </div>

    </main>
  );
}