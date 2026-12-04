"use client";

import { useState, type FormEvent } from "react";
import { contact, contactReasons } from "@/lib/vector-content";

// GitHub Pages is static, so there's no server to receive the form.
// On Send we open the visitor's email app with the note pre-filled.
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();
    const name = get("name");
    const subject = `Website inquiry${name ? ` from ${name}` : ""}`;
    const body = [
      `Name: ${name}`,
      `Email: ${get("email")}`,
      `Company: ${get("company")}`,
      `What brings you here: ${get("why")}`,
      "",
      get("message"),
    ].join("\n");
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) {
    return (
      <div className="sent" role="status">
        <p>Thanks! Your email app should open with your note ready. Just hit send and I&apos;ll be in touch soon.</p>
        <button type="button" className="again" onClick={() => setSent(false)}>
          Back to the form
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit}>
      <div className="row2">
        <label className="f">Name<input name="name" type="text" autoComplete="name" required /></label>
        <label className="f">Email<input name="email" type="email" autoComplete="email" required /></label>
      </div>
      <label className="f">Company<input name="company" type="text" autoComplete="organization" /></label>
      <fieldset style={{ margin: 0, padding: 0, border: 0 }}>
        <legend className="f" style={{ marginBottom: 10 }}>What brings you here?</legend>
        <div className="chips">
          {contactReasons.map((r) => (
            <label key={r}><input type="radio" name="why" value={r} />{r}</label>
          ))}
        </div>
      </fieldset>
      <label className="f">What are you working on?<textarea name="message" rows={5} /></label>
      <button type="submit" className="btn" style={{ alignSelf: "flex-start" }}>Send</button>
    </form>
  );
}
