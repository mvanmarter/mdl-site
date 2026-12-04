"use client";

import { useForm, ValidationError } from "@formspree/react";
import { contactReasons } from "@/lib/vector-content";

// GitHub Pages is static, so submissions go to Formspree from the browser.
const FORMSPREE_ID = "xljnrwwl";

export function ContactForm() {
  const [state, handleSubmit, reset] = useForm(FORMSPREE_ID);

  if (state.succeeded) {
    return (
      <div className="sent" role="status">
        <p>Thanks! Your note is on its way. I&apos;ll be in touch soon.</p>
        <button type="button" className="again" onClick={reset}>
          Send another note
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      {/* Formspree uses these for the notification email's subject and Reply-To. */}
      <input type="hidden" name="_subject" value="Website inquiry (Vector CMO)" />
      <div className="row2">
        <label className="f">
          Name<input name="name" type="text" autoComplete="name" required />
          <ValidationError field="name" errors={state.errors} className="ferr" />
        </label>
        <label className="f">
          Email<input name="email" type="email" autoComplete="email" required />
          <ValidationError field="email" errors={state.errors} className="ferr" />
        </label>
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
      <label className="f">
        What are you working on?<textarea name="message" rows={5} />
        <ValidationError field="message" errors={state.errors} className="ferr" />
      </label>
      {/* Form-level errors (network, spam check, form disabled, etc.) */}
      <ValidationError errors={state.errors} className="ferr" />
      <button type="submit" className="btn" style={{ alignSelf: "flex-start" }} disabled={state.submitting}>
        {state.submitting ? "Sending…" : "Send"}
      </button>
    </form>
  );
}
