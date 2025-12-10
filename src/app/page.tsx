"use client";

import { FormEvent, useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function HomePage() {
  const [users, setUsers] = useState<User[]>([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  async function loadUsers() {
    const res = await fetch("/api/users");
    const data = await res.json();
    setUsers(data);
  }

  useEffect(() => {
    loadUsers();
  }, []);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email }),
      });

      if (!res.ok) {
        console.error("Failed to create user");
        return;
      }

      setName("");
      setEmail("");
      await loadUsers();
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-start p-8 gap-8 bg-slate-50">
      <h1 className="text-3xl font-bold">Neon + Next.js + Prisma</h1>

      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-4 p-4 bg-white rounded shadow max-w-sm w-full"
      >
        <h2 className="text-xl font-semibold">Add User</h2>
        <input
          className="border rounded px-3 py-2"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="border rounded px-3 py-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white rounded px-4 py-2 disabled:opacity-60"
        >
          {loading ? "Saving..." : "Save"}
        </button>
      </form>

      <section className="w-full max-w-md">
        <h2 className="text-xl font-semibold mb-2">Users</h2>
        <ul className="space-y-2">
          {users.map((u) => (
            <li key={u.id} className="bg-white rounded shadow p-3">
              <div className="font-medium">{u.name}</div>
              <div className="text-sm text-gray-500">{u.email}</div>
            </li>
          ))}
        </ul>
        {users.length === 0 && <p className="text-gray-500 mt-2">No users yet.</p>}
      </section>
    </main>
  );
}
