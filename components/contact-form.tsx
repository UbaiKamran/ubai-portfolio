"use client";

import React, { useEffect, useState, FormEvent } from "react";

type FormStatus = "idle" | "sending" | "success" | "error";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ACCESS_KEY = "a96d7863-ee1d-47fd-bb02-6938c4a1e5c7";
const SUCCESS_VISIBLE_MS = 4500;

const INPUT_CLASS =
  "w-full px-5 py-3 rounded-full bg-white border border-[#0a0f18]/15 font-sans text-sm text-[#0a0f18] placeholder:text-[#607d9b]/70 outline-none transition-colors duration-200 focus:border-[#2540e8]";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<{
    name?: string;
    email?: string;
    message?: string;
  }>({});

  useEffect(() => {
    if (status !== "success") return;
    const timeout = window.setTimeout(() => setStatus("idle"), SUCCESS_VISIBLE_MS);
    return () => window.clearTimeout(timeout);
  }, [status]);

  const validate = () => {
    const errors: { name?: string; email?: string; message?: string } = {};

    if (!name.trim()) {
      errors.name = "Name is required.";
    }

    if (!email.trim()) {
      errors.email = "Email is required.";
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    if (!message.trim()) {
      errors.message = "Message is required.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === "sending") return;
    if (!validate()) return;

    setStatus("sending");
    setErrorMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          botcheck: "",
        }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        setFieldErrors({});
      } else {
        setStatus("error");
        setErrorMessage(
          data.message || "Something went wrong. Please try again or email directly."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage("Network error. Please try again or email directly.");
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-8 sm:mb-10 max-w-[54ch]">
      <input type="hidden" name="access_key" value={ACCESS_KEY} readOnly />
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: "none" }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />

      <div className="space-y-4">
        <div>
          <label
            htmlFor="contact-name"
            className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#607d9b] font-semibold mb-1.5"
          >
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (fieldErrors.name) setFieldErrors((prev) => ({ ...prev, name: undefined }));
            }}
            className={INPUT_CLASS}
            aria-invalid={!!fieldErrors.name}
            aria-describedby={fieldErrors.name ? "contact-name-error" : undefined}
          />
          {fieldErrors.name && (
            <p id="contact-name-error" className="mt-1.5 font-mono text-[10px] text-red-600">
              {fieldErrors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#607d9b] font-semibold mb-1.5"
          >
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (fieldErrors.email) setFieldErrors((prev) => ({ ...prev, email: undefined }));
            }}
            className={INPUT_CLASS}
            aria-invalid={!!fieldErrors.email}
            aria-describedby={fieldErrors.email ? "contact-email-error" : undefined}
          />
          {fieldErrors.email && (
            <p id="contact-email-error" className="mt-1.5 font-mono text-[10px] text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block font-mono text-[9px] uppercase tracking-[0.22em] text-[#607d9b] font-semibold mb-1.5"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={4}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              if (fieldErrors.message) setFieldErrors((prev) => ({ ...prev, message: undefined }));
            }}
            className={`${INPUT_CLASS} rounded-2xl resize-y min-h-[120px]`}
            aria-invalid={!!fieldErrors.message}
            aria-describedby={fieldErrors.message ? "contact-message-error" : undefined}
          />
          {fieldErrors.message && (
            <p id="contact-message-error" className="mt-1.5 font-mono text-[10px] text-red-600">
              {fieldErrors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex items-center justify-center px-7 py-3.5 rounded-full bg-[#2540e8] hover:bg-[#1e34d0] disabled:opacity-70 disabled:cursor-not-allowed text-white font-mono text-xs uppercase tracking-wider shadow-[0_8px_24px_rgba(37,64,232,0.28)] hover:shadow-[0_12px_32px_rgba(37,64,232,0.40)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
        >
          {status === "sending" ? "Sending..." : "Send Message"}
        </button>

        {status === "success" && (
          <p className="font-mono text-xs text-[#2540e8]" role="status">
            Message sent — I&apos;ll get back to you soon.
          </p>
        )}

        {status === "error" && (
          <p className="font-mono text-xs text-red-600" role="alert">
            {errorMessage}
          </p>
        )}
      </div>
    </form>
  );
}

export default ContactForm;
