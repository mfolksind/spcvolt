"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";

const buyerTypes = [
  { id: "epc", label: "EPC company" },
  { id: "contractor", label: "Electrical contractor" },
  { id: "distributor", label: "Distributor or dealer" },
  { id: "end-user", label: "End user or owner" },
  { id: "consultant", label: "Consultant" },
];

const verticalOptions = [
  { id: "earthing-lps", label: "Earthing & lightning protection" },
  { id: "cables", label: "Wires & cables" },
  { id: "fmeg", label: "FMEG" },
];

/**
 * The form builds an email to info@spcvolt.com in the visitor's own mail app
 * (and a WhatsApp message when a WhatsApp number is set in lib/site.ts).
 * Nothing is stored on the server. Connect it to a lead inbox or CRM later.
 */
export default function QuoteForm() {
  const params = useSearchParams();
  const pre = [params.get("product"), params.get("segment"), params.get("document")].filter(Boolean).join(", ");
  const [type, setType] = useState(buyerTypes.some((b) => b.id === params.get("type")) ? (params.get("type") as string) : "");
  const [vertical, setVertical] = useState(verticalOptions.some((v) => v.id === params.get("vertical")) ? (params.get("vertical") as string) : "earthing-lps");
  const [sent, setSent] = useState(false);

  function body(form: HTMLFormElement) {
    const f = new FormData(form);
    const lines = [
      `Name: ${f.get("name") ?? ""}`,
      `Company: ${f.get("company") ?? ""}`,
      `Phone: ${f.get("phone") ?? ""}`,
      `Email: ${f.get("email") ?? ""}`,
      `City / country: ${f.get("city") ?? ""}`,
      `Buyer type: ${buyerTypes.find((b) => b.id === type)?.label ?? ""}`,
      `Product line: ${verticalOptions.find((v) => v.id === vertical)?.label ?? ""}`,
      `Products needed: ${f.get("products") ?? ""}`,
      `Project size: ${f.get("size") ?? ""}`,
      "",
      `${f.get("message") ?? ""}`,
    ];
    return lines.join("\n");
  }

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const subject = `Quote request: ${verticalOptions.find((v) => v.id === vertical)?.label ?? "SPC"}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body(e.currentTarget))}`;
    setSent(true);
  }

  function onWhatsApp(e: React.MouseEvent<HTMLButtonElement>) {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    const link = whatsappLink(body(form));
    if (link) window.open(link, "_blank", "noopener,noreferrer");
  }

  const wa = whatsappLink();

  return (
    <form className="form card" onSubmit={onSubmit}>
      <div className="field">
        I am a
        <div className="chips" role="radiogroup" aria-label="Buyer type">
          {buyerTypes.map((b) => (
            <label key={b.id} className="chip">
              <input type="radio" name="type" value={b.id} checked={type === b.id} onChange={() => setType(b.id)} required />
              {b.label}
            </label>
          ))}
        </div>
      </div>
      <div className="form-row">
        <label className="field">
          Name
          <input name="name" required autoComplete="name" />
        </label>
        <label className="field">
          Company
          <input name="company" autoComplete="organization" />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          Phone or WhatsApp
          <input name="phone" type="tel" required autoComplete="tel" />
        </label>
        <label className="field">
          Email
          <input name="email" type="email" autoComplete="email" />
        </label>
      </div>
      <div className="form-row">
        <label className="field">
          City and country
          <input name="city" />
        </label>
        <label className="field">
          Product line
          <select value={vertical} onChange={(e) => setVertical(e.target.value)}>
            {verticalOptions.map((v) => (
              <option key={v.id} value={v.id}>
                {v.label}
              </option>
            ))}
          </select>
        </label>
      </div>
      <label className="field">
        Products needed
        <input name="products" defaultValue={pre} placeholder="For example: 48 mm copper bonded electrodes, 25 kg compound" />
      </label>
      <label className="field">
        Project size
        <input name="size" placeholder="For example: 5 MW solar plant, 12-storey building, 40 earth pits" />
      </label>
      <label className="field">
        Anything else
        <textarea name="message" rows={4} placeholder="Site location, timeline, approvals you need" />
      </label>
      <div className="btn-row" style={{ marginTop: 4 }}>
        <button type="submit" className="btn btn-primary">
          Send by email
        </button>
        {wa ? (
          <button type="button" className="btn btn-ghost" onClick={onWhatsApp}>
            Send on WhatsApp
          </button>
        ) : null}
      </div>
      {sent ? (
        <p className="note" role="status">
          Your email app should have opened with your request. If it did not, write to {site.email} or call {site.phoneDisplay}.
        </p>
      ) : (
        <p className="note">This opens your email app with your request filled in, addressed to {site.email}.</p>
      )}
    </form>
  );
}
