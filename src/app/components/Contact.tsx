import { useEffect, useRef, useState } from "react";
import type { FormEvent, MouseEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUp, ArrowUpRight, Check, Copy, Github, Linkedin, MapPin } from "lucide-react";
import { profile } from "../../content/portfolio";
import { contactEndpoint, deliverContactMessage } from "../../lib/contactDelivery";
import { BrandMark } from "./BrandMark";
import { useI18n } from "../i18n";
import "../../styles/contact.css";

type Field = "email" | "message";
// Errors are stored as dictionary keys, so they follow a language switch.
type ErrorKey = "errorEmailMissing" | "errorEmailInvalid" | "errorMessage";
type FormState = "idle" | "sending" | "success" | "error";

export function Contact() {
  const { t } = useI18n();
  const c = t.ui.contact;
  const reducedMotion = useReducedMotion();
  const [status, setStatus] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Partial<Record<Field, ErrorKey>>>({});
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "manual">("idle");
  const emailLink = useRef<HTMLAnchorElement>(null);
  const pending = useRef(false);
  const copying = useRef(false);
  const request = useRef<AbortController | null>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => {
    request.current?.abort();
    clearTimeout(copyTimer.current);
  }, []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending.current || status === "success" || !contactEndpoint) return;
    const fields = event.currentTarget.elements;
    const email = fields.namedItem("email") as HTMLInputElement;
    const message = fields.namedItem("message") as HTMLTextAreaElement;
    const name = fields.namedItem("name") as HTMLInputElement;
    const nextErrors: Partial<Record<Field, ErrorKey>> = {};
    if (!email.value.trim()) nextErrors.email = "errorEmailMissing";
    else if (email.validity.typeMismatch) nextErrors.email = "errorEmailInvalid";
    if (!message.value.trim()) nextErrors.message = "errorMessage";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      (nextErrors.email ? email : message).focus();
      return;
    }

    pending.current = true;
    setStatus("sending");
    const controller = new AbortController();
    request.current = controller;
    const timeout = setTimeout(() => controller.abort(), 20000);
    try {
      await deliverContactMessage({
        name: name.value.trim(), email: email.value.trim(), message: message.value.trim(),
      }, contactEndpoint, controller.signal);
      setStatus("success");
      // Keep the draft visible, including after an accepted submission.
    } catch {
      setStatus("error");
    } finally {
      clearTimeout(timeout);
      pending.current = false;
      request.current = null;
    }
  }

  function edit(field?: Field) {
    if (field) setErrors(current => ({ ...current, [field]: undefined }));
    if (status === "success" || status === "error") setStatus("idle");
  }

  async function copyEmail() {
    if (copying.current) return;
    copying.current = true;
    clearTimeout(copyTimer.current);
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopyStatus("copied");
      copyTimer.current = setTimeout(() => setCopyStatus("idle"), 3000);
    } catch {
      // Select the visible, still-working mailto link for keyboard/manual copying.
      const selection = window.getSelection();
      if (emailLink.current && selection) {
        const range = document.createRange();
        range.selectNodeContents(emailLink.current);
        selection.removeAllRanges();
        selection.addRange(range);
        emailLink.current.focus();
      }
      setCopyStatus("manual");
    } finally {
      copying.current = false;
    }
  }

  function backToTop(event: MouseEvent<HTMLAnchorElement>) {
    // Preserve normal link behavior for modified clicks.
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" });
    window.history.replaceState(null, "", "#home");
    document.querySelector<HTMLAnchorElement>(".brand")?.focus({ preventScroll: true });
  }

  const entrance = reducedMotion ? undefined : { y: [12, 0] };
  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-title">
      <div className="page-width contact-inner">
        <div className="contact-layout">
          <motion.div className="contact-copy" initial={false} whileInView={entrance}
            viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45 }}>
            <p className="section-overline">
              <span className="section-number">04</span>
              {c.overline}
              <span className="section-rule" aria-hidden="true" />
              <span className="section-reading">{c.reading}</span>
            </p>
            <h2 id="contact-title" className="contact-title">
              <span>{c.title[0]}</span>
              <span className="accent-text">{c.title[1]}</span>
            </h2>
            <p className="contact-introduction">
              {c.intro}
            </p>
            <p className="location contact-location">
              <MapPin size={24} aria-hidden="true" />{t.profile.location}
            </p>
          </motion.div>
          <motion.div className="contact-conversation" initial={false} whileInView={entrance}
            viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.45, delay: 0.08 }}>
            <div className="contact-panel">
              <p className="contact-eyebrow">{c.eyebrow}</p>
              <h3 id="contact-form-title">{c.formTitle}</h3>
              <form aria-labelledby="contact-form-title" noValidate
                onSubmit={submit} aria-busy={status === "sending"}>
                <fieldset>
                  <legend className="contact-sr-only">{c.legend}</legend>
                  <div className="contact-field-row">
                    <div className="contact-field">
                      <label htmlFor="contact-name">{c.name}</label>
                      <input id="contact-name" name="name" autoComplete="name"
                        placeholder={c.namePlaceholder} maxLength={200} readOnly={status === "sending"} onChange={() => edit()} />
                    </div>
                    <div className="contact-field">
                      <label htmlFor="contact-email">{c.email}</label>
                      <input id="contact-email" name="email" type="email" autoComplete="email"
                        placeholder={c.emailPlaceholder} required maxLength={254} readOnly={status === "sending"}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                        onChange={() => edit("email")} />
                      {errors.email && <p id="contact-email-error" className="contact-field-error" role="alert">{c[errors.email]}</p>}
                    </div>
                  </div>
                  <div className="contact-field">
                    <label htmlFor="contact-message">{c.message}</label>
                    <textarea id="contact-message" name="message" rows={4} required maxLength={10000} readOnly={status === "sending"}
                      placeholder={c.messagePlaceholder}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                      onChange={() => edit("message")} />
                    {errors.message && <p id="contact-message-error" className="contact-field-error" role="alert">{c[errors.message]}</p>}
                  </div>
                  <button className="contact-submit" type="submit"
                    disabled={!contactEndpoint}
                    // Not `disabled`: that would drop keyboard focus. submit() ignores repeats.
                    aria-disabled={status === "sending" || status === "success"}
                    aria-describedby={!contactEndpoint ? "contact-unavailable" : undefined}>
                    <span>{status === "sending" ? c.sending : status === "success" ? c.sent : c.send}</span>
                    {status === "success" ? <Check size={22} aria-hidden="true" /> : <ArrowUpRight size={23} aria-hidden="true" />}
                  </button>
                </fieldset>
                {!contactEndpoint && <p className="contact-availability" id="contact-unavailable">{c.unavailable}</p>}
                <div className="contact-form-status" role="status" aria-live="polite" aria-atomic="true">
                  {status === "success" && <p>{c.success}</p>}
                  {status === "error" && <p className="contact-field-error">{c.error}</p>}
                </div>
              </form>
              <div className="contact-email-row">
                <a ref={emailLink} className="email-action" href={`mailto:${profile.email}`}>{profile.email}</a>
                <button type="button" className="contact-copy-button" onClick={copyEmail}
                  aria-label={copyStatus === "copied" ? c.copiedLabel : c.copyLabel}>
                  {copyStatus === "copied" ? <Check size={20} aria-hidden="true" /> : <Copy size={20} aria-hidden="true" />}
                  {copyStatus === "copied" ? c.copied : c.copy}
                </button>
              </div>
              <p className={`contact-copy-status${copyStatus === "manual" ? " is-manual" : " contact-sr-only"}`}
                role="status" aria-live="polite" aria-atomic="true">
                {copyStatus === "copied" ? c.copiedStatus : copyStatus === "manual" ? c.copyManual : ""}
              </p>
            </div>
            <div className="contact-socials" aria-label={c.socials}>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
                <Linkedin size={29} aria-hidden="true" /><span>LinkedIn</span><ArrowUpRight size={23} aria-hidden="true" />
              </a>
              <a href={profile.github} target="_blank" rel="noopener noreferrer">
                <Github size={29} aria-hidden="true" /><span>GitHub</span><ArrowUpRight size={23} aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
        <div className="contact-motif" aria-hidden="true"><BrandMark /></div>
        <footer className="contact-footer">
          <a href="#home">{profile.name}</a>
          <p>{t.profile.headline}</p>
          <a className="contact-back-top" href="#home" onClick={backToTop}>{c.backToTop}<ArrowUp size={20} aria-hidden="true" /></a>
        </footer>
      </div>
    </section>
  );
}
