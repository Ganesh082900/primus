"use client";

import { useState } from "react";
import { products, services } from "@/lib/site";

const interests = [...products, ...services].map((i) => i.title);
const field =
  "mt-1 w-full rounded-sm border border-line-strong px-3 py-2.5 text-sm outline-none focus:border-primary-light focus:ring-2 focus:ring-primary-soft";

export default function ContactForm() {
  const [sent, setSent] = useState(false);

  // TODO: wire this up to a backend, CRM or email service.
  function handleSubmit(e) {
    e.preventDefault();
    setSent(true);
  }

  if (sent) {
    return (
      <div className="card text-center">
        <h2 className="text-2xl font-semibold text-heading">Thank you!</h2>
        <p className="mt-2 text-body">Our team will reach out within one working day.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card grid gap-5 sm:grid-cols-2">
      <label className="text-sm font-medium text-body-strong">
        Full name
        <input required name="name" className={field} />
      </label>
      <label className="text-sm font-medium text-body-strong">
        Work email
        <input required type="email" name="email" className={field} />
      </label>
      <label className="text-sm font-medium text-body-strong">
        Company
        <input name="company" className={field} />
      </label>
      <label className="text-sm font-medium text-body-strong">
        Phone
        <input type="tel" name="phone" className={field} />
      </label>
      <label className="text-sm font-medium text-body-strong sm:col-span-2">
        I&apos;m interested in
        <select name="interest" className={field} defaultValue="">
          <option value="" disabled>
            Select a product or service
          </option>
          {interests.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-body-strong sm:col-span-2">
        Message
        <textarea name="message" rows={5} className={field} />
      </label>
      <button type="submit" className="btn-primary sm:col-span-2">
        Send message
      </button>
    </form>
  );
}
