"use client";
import { FormEvent, useEffect, useState } from "react";

const URL_ = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
const roles = ["farmer", "cooperative", "buyer", "supplier", "institution/NGO", "partner", "other"];

export default function InterestForm() {
  const [role, setRole] = useState("farmer");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "demo" | "error">("idle");
  useEffect(() => {
    const r = new URLSearchParams(location.search).get("role");
    if (r && roles.includes(r)) setRole(r);
  }, []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!URL_) return setState("demo");
    const form = e.currentTarget;
    setState("sending");
    try {
      const res = await fetch(URL_, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(new FormData(form))) });
      if (!res.ok) throw new Error();
      form.reset(); setState("sent");
    } catch { setState("error"); }
  }
  const field = (name: string, label: string, required = false, type = "text") => (
    <label>{label}{required ? "" : " (optional)"}<input name={name} type={type} required={required} maxLength={160} /></label>
  );
  const buying = role === "buyer";
  return (
    <form onSubmit={submit}>
      {!URL_ && <p className="note">Demo mode: this form is not connected yet, so nothing you type is sent or saved.</p>}
      <label>I am a<select name="role" value={role} onChange={e => setRole(e.target.value)}>{roles.map(r => <option key={r} value={r}>{r}</option>)}</select></label>
      {field("name", "Name", true)}{field("email", "Email", true, "email")}{field("phone", "Phone", false, "tel")}
      {field("county", "County or location", true)}{field("organisation", "Organisation")}
      {field("crops", buying ? "Crops you source and rough volumes" : "Crops or interest")}
      <label className="wide">Message<textarea name="message" required minLength={10} maxLength={2000} rows={4} /></label>
      <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <label className="wide check"><input type="checkbox" name="consent" value="yes" required />I agree that AgriLink Africa may store these details to contact me about this interest.</label>
      <button className="btn" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Send interest"}</button>
      <p className="wide" role="status">
        {state === "sent" && "Received. Thank you."}
        {state === "demo" && "Your entries are valid, but nothing was sent because the form is not connected."}
        {state === "error" && "Not sent. Please check your connection and try again; your entries are still here."}
      </p>
    </form>
  );
}
