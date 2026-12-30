import React, { useState } from "react";
import { Helmet } from "react-helmet";
import { FaInstagram, FaLinkedin } from "react-icons/fa";
import config from "../config";

const field =
  "mt-2 block w-full rounded-[3px] border border-white/20 bg-white/5 px-4 py-3 text-white placeholder:text-slate/70 focus:border-buoy focus:outline-none focus:ring-1 focus:ring-buoy";

const Contact = () => {
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [error, setError] = useState("");

  const mailtoHref = `mailto:${config.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!config.WEB3FORMS_ACCESS_KEY) {
      // No form service set up yet: hand off to the visitor's email app instead
      window.location.href = mailtoHref;
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: config.WEB3FORMS_ACCESS_KEY,
          from_name: "UTUX website",
          subject: `utux.ca: ${subject}`,
          email,
          replyto: email,
          message,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || json.success === false) throw new Error();
      setStatus("sent");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setError(`Your message wasn't sent. Check your connection and try again, or email us at ${config.EMAIL}.`);
    }
  };

  return (
    <>
      <Helmet>
        <title>Contact — UTUX</title>
      </Helmet>
      <section className="bg-abyss pb-24 pt-32 text-white md:pt-40">
        <div className="wrap grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h1 className="text-d-1 font-bold">Get in touch</h1>
            <p className="mt-8 max-w-[44ch] text-lg text-white/80">
              Questions about the team, sponsorship, research partnerships or joining — send us a
              message and we'll reply by email.
            </p>
            <dl className="mt-10 space-y-5">
              <div>
                <dt className="text-sm text-slate">Email</dt>
                <dd>
                  <a href={`mailto:${config.EMAIL}`} className="link-under inline-block py-1.5 font-display text-d-4 text-buoy">
                    {config.EMAIL}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-slate">Social</dt>
                <dd className="mt-1 flex gap-5">
                  <a href={config.INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 hover:text-buoy">
                    <FaInstagram aria-hidden="true" /> Instagram
                  </a>
                  <a href={config.LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-[44px] items-center gap-2 hover:text-buoy">
                    <FaLinkedin aria-hidden="true" /> LinkedIn
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="email" className="font-display text-lg font-medium">Your email</label>
              <input id="email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className={field} autoComplete="email" />
            </div>
            <div>
              <label htmlFor="subject" className="font-display text-lg font-medium">Subject</label>
              <input id="subject" type="text" required value={subject} onChange={(e) => setSubject(e.target.value)} className={field} />
            </div>
            <div>
              <label htmlFor="message" className="font-display text-lg font-medium">Message</label>
              <textarea id="message" required rows={7} value={message} onChange={(e) => setMessage(e.target.value)} className={field} />
            </div>
            <button type="submit" disabled={status === "sending"} className="btn-buoy w-full disabled:opacity-60 sm:w-auto">
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <div aria-live="polite">
              {status === "sent" && (
                <p className="rounded-[3px] border border-buoy/50 bg-buoy/10 px-4 py-3">
                  Message sent. We'll reply to the email address you gave.
                </p>
              )}
              {status === "error" && (
                <p className="rounded-[3px] border border-red-400/60 bg-red-500/10 px-4 py-3 text-red-100">{error}</p>
              )}
            </div>
          </form>
        </div>
      </section>
    </>
  );
};

export default Contact;
