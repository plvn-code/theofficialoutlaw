"use client";

import { useState } from "react";
import { WordWall } from "./WordWall";

export function Newsletter() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle");
  const [err, setErr] = useState("");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setState("busy");
    try {
      const r = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: f.get("email"), phone: f.get("phone"), website: f.get("website") }),
      });
      const j = await r.json();
      if (!j.ok) throw new Error(j.error || "Something went wrong");
      setState("ok");
    } catch (x) {
      setErr((x as Error).message);
      setState("err");
    }
  }

  return (
    <section className="news">
      <WordWall rows={7} />
      <div className="news__box">
        <h2>Sign up for drop alerts</h2>
        <p>Limited runs, 1 of 1s and pop-up dates — first.</p>
        {state === "ok" ? (
          <p className="news__ok">You’re on the list. Stay consistent. 🤝</p>
        ) : (
          <form onSubmit={submit} className="news__form">
            <input name="email" type="email" placeholder="Enter email" aria-label="Email" autoComplete="email" />
            <input name="phone" type="tel" placeholder="Enter phone number" aria-label="Phone" autoComplete="tel" />
            <input name="website" className="hp" tabIndex={-1} autoComplete="off" aria-hidden />
            <button className="btn btn--block" disabled={state === "busy"}>
              {state === "busy" ? "…" : "Sign up"}
            </button>
            {state === "err" && <p className="form-err">{err}</p>}
          </form>
        )}
      </div>
    </section>
  );
}
