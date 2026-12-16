"use client";

import { useState, type FormEvent } from "react";
import { firm } from "@/lib/firm";

type Need = "Rooftop solar" | "Electrical work" | "Both";

type Fields = {
  name: string;
  place: string;
  phone: string;
  need: Need | "";
  note: string;
};

const empty: Fields = {
  name: "",
  place: "",
  phone: "",
  need: "",
  note: "",
};

const needs = ["Rooftop solar", "Electrical work", "Both"] as const;

export function VisitForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>({});
  const [pending, setPending] = useState(false);
  const [prepared, setPrepared] = useState("");

  function validate(next: Fields) {
    const found: Partial<Record<keyof Fields, string>> = {};
    if (next.name.trim().length < 2) {
      found.name = "Enter the name we should ask for.";
    }
    if (next.place.trim().length < 2) {
      found.place = "Enter the place in West Bengal.";
    }
    if (!/^[6-9]\d{9}$/.test(next.phone.trim())) {
      found.phone = "Enter a 10-digit mobile number, starting from 6, 7, 8, or 9.";
    }
    if (!next.need) {
      found.need = "Choose what the visit should look at.";
    }
    return found;
  }

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
    setErrors((current) => ({ ...current, [key]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setPending(true);
    const summary = [
      "M/s Mitra Construction visit note",
      `Name: ${fields.name.trim()}`,
      `Place: ${fields.place.trim()}`,
      `Phone: ${fields.phone.trim()}`,
      `Look at: ${fields.need}`,
      fields.note.trim() ? `Note: ${fields.note.trim()}` : "Note: none",
    ].join("\n");
    await new Promise((resolve) => window.setTimeout(resolve, 280));
    setPrepared(summary);
    setPending(false);
  }

  async function copy() {
    try {
      await navigator.clipboard.writeText(prepared);
    } catch {
      setErrors({ note: "Copy was blocked. Select the note and copy it yourself." });
    }
  }

  if (prepared) {
    return (
      <div className="form-panel note" role="status">
        <p>The note is ready. This page does not send it. Open it in your mail to {firm.person}, or copy it.</p>
        <pre>{prepared}</pre>
        <a
          className="submit"
          href={`mailto:${firm.email}?subject=${encodeURIComponent("Visit request")}&body=${encodeURIComponent(prepared)}`}
        >
          Send the note to {firm.person}
        </a>
        <button className="text-action" type="button" onClick={copy}>
          Copy the note
        </button>
      </div>
    );
  }

  return (
    <form className="form-panel" onSubmit={onSubmit} noValidate>
      <div className="entry-row">
        <label className="entry">
          <span>Name</span>
          <input
            name="name"
            autoComplete="name"
            value={fields.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={errors.name ? "name-error" : undefined}
            onChange={(event) => update("name", event.target.value)}
          />
          {errors.name ? (
            <p className="error" id="name-error">
              {errors.name}
            </p>
          ) : null}
        </label>
        <label className="entry">
          <span>Place in West Bengal</span>
          <input
            name="place"
            autoComplete="address-level2"
            value={fields.place}
            aria-invalid={errors.place ? true : undefined}
            aria-describedby={errors.place ? "place-error" : undefined}
            onChange={(event) => update("place", event.target.value)}
          />
          {errors.place ? (
            <p className="error" id="place-error">
              {errors.place}
            </p>
          ) : null}
        </label>
      </div>
      <label className="entry">
        <span>Mobile number</span>
        <input
          name="phone"
          inputMode="numeric"
          autoComplete="tel"
          value={fields.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          onChange={(event) => update("phone", event.target.value)}
        />
        {errors.phone ? (
          <p className="error" id="phone-error">
            {errors.phone}
          </p>
        ) : null}
      </label>
      <fieldset className="choices">
        <legend>What should we look at?</legend>
        <div>
          {needs.map((option) => (
            <label className="choice" key={option} data-checked={fields.need === option ? "true" : "false"}>
              <input
                type="radio"
                name="need"
                value={option}
                checked={fields.need === option}
                onChange={() => update("need", option)}
              />
              <span>{option}</span>
            </label>
          ))}
        </div>
        {errors.need ? <p className="error">{errors.need}</p> : null}
      </fieldset>
      <label className="entry">
        <span>A note about the house</span>
        <textarea name="note" value={fields.note} onChange={(event) => update("note", event.target.value)} />
        {errors.note ? <p className="error">{errors.note}</p> : null}
      </label>
      <button className="submit" type="submit" disabled={pending}>
        {pending ? "Preparing the note" : "Prepare the note"}
      </button>
    </form>
  );
}
