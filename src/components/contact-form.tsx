"use client";

import { FormEvent, useState } from "react";
import { Check, Copy, Mail, Send } from "lucide-react";

const email = "pranavvanandd@gmail.com";

export function ContactForm() {
  const [copied, setCopied] = useState(false);
  const [opened, setOpened] = useState(false);

  function openGmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const senderEmail = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = `Portfolio inquiry from ${name}`;
    const body = `Hi Pranav,\n\n${message}\n\nFrom: ${name}\nEmail: ${senderEmail}`;
    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: email,
      su: subject,
      body,
    });
    const gmailUrl = `https://mail.google.com/mail/?${params.toString()}`;
    const popup = window.open(gmailUrl, "_blank");

    if (popup) {
      popup.opener = null;
    } else {
      window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }
    setOpened(true);
  }

  async function copyEmail() {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  }

  return (
    <form className="contact-form" onSubmit={openGmail}>
      <p className="form-title" aria-hidden="true">
        <span className="dot r" /><span className="dot y" /><span className="dot g" />
        <span>new-message.txt</span>
      </p>
      <div className="field-row">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label>
          Your email
          <input name="email" type="email" autoComplete="email" required />
        </label>
      </div>

      <label>
        Message
        <textarea name="message" rows={5} required />
      </label>

      <div className="form-actions">
        <button className="button button-primary" type="submit">
          <Send size={17} aria-hidden="true" />
          Continue in Gmail
        </button>
        <button className="copy-button" type="button" onClick={copyEmail}>
          {copied ? <Check size={17} /> : <Copy size={17} />}
          {copied ? "Copied" : "Copy email"}
        </button>
      </div>

      <p className="form-note" aria-live="polite">
        {opened ? (
          <>
            <Check size={15} aria-hidden="true" /> Gmail draft opened in a new tab.
          </>
        ) : (
          <>
            <Mail size={15} aria-hidden="true" /> Your message stays on this device until Gmail opens.
          </>
        )}
      </p>
    </form>
  );
}
