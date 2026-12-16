"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { supabase } from "@/lib/supabase";

const STEPS = [
  "Property",
  "Purpose",
  "Contact",
  "Notes",
  "Review",
] as const;

const PURPOSES = [
  "Tax Measurement & Data Review",
  "Tax Protest Appraisal",
  "Estate",
  "Divorce",
  "Pre-Listing",
  "Attorney/Court",
  "Other",
] as const;

type FormData = {
  purpose: string;
  otherPurpose: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

const INITIAL_DATA: FormData = {
  purpose: "",
  otherPurpose: "",
  name: "",
  email: "",
  phone: "",
  notes: "",
};

const inputClassName =
  "mt-1.5 w-full rounded-xl border border-slate-200 bg-white px-3.5 py-3 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-teal-600 focus:ring-2 focus:ring-teal-600/20";

const labelClassName = "block text-sm font-medium text-slate-700";

function ChoiceButton({
  name,
  value,
  selected,
  children,
  onSelect,
}: {
  name: string;
  value: string;
  selected: boolean;
  children: string;
  onSelect: () => void;
}) {
  return (
    <label
      className={`relative flex min-h-12 w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3.5 py-3 text-left text-sm font-medium touch-manipulation select-none transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal-700 has-[:focus-visible]:ring-offset-2 ${
        selected
          ? "border-teal-700 bg-teal-700 text-white"
          : "border-slate-200 bg-white text-slate-800 [@media(hover:hover)_and_(pointer:fine)]:hover:border-teal-600 [@media(hover:hover)_and_(pointer:fine)]:hover:bg-teal-50"
      }`}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={onSelect}
        className="absolute inset-0 z-10 h-full w-full cursor-pointer appearance-none opacity-0"
      />
      <span>{children}</span>
      {selected ? (
        <svg viewBox="0 0 20 20" aria-hidden="true" className="h-4 w-4 shrink-0">
          <path
            fill="currentColor"
            d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0L3.3 9.1a1 1 0 1 1 1.4-1.4l4.1 4.1 6.5-6.5a1 1 0 0 1 1.4 0z"
          />
        </svg>
      ) : null}
    </label>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-slate-100 py-3 last:border-0 sm:flex-row sm:justify-between sm:gap-4">
      <dt className="text-sm text-slate-500">{label}</dt>
      <dd className="text-sm font-medium text-slate-900 sm:max-w-[65%] sm:text-right">
        {value}
      </dd>
    </div>
  );
}

export function OrderForm() {
  const [step, setStep] = useState(1);
  const [street, setStreet] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [zip, setZip] = useState("");
  const canContinue = street.trim() !== "" && city.trim() !== "" && state.trim() !== "" && zip.trim() !== "";
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((prev) => ({ ...prev, [key]: value }));
    setError("");
  }

  const purposeLabel =
    data.purpose === "Other" && data.otherPurpose.trim()
      ? `Other: ${data.otherPurpose.trim()}`
      : data.purpose;

  const addressLabel = [
    street.trim(),
    [city.trim(), [state.trim(), zip.trim()].filter(Boolean).join(" ")]
      .filter(Boolean)
      .join(", "),
  ]
    .filter(Boolean)
    .join(", ");

  function validateStep(current: number) {
    if (current === 1) {
      if (!street.trim() || !city.trim() || !state.trim() || !zip.trim()) {
        return "Please enter the street address, city, state, and ZIP code.";
      }
    }
    if (current === 2) {
      if (!data.purpose) {
        return "Please select the purpose of the appraisal.";
      }
      if (data.purpose === "Other" && !data.otherPurpose.trim()) {
        return "Please describe the purpose.";
      }
    }
    if (current === 3) {
      if (!data.name.trim() || !data.email.trim() || !data.phone.trim()) {
        return "Please enter your name, email, and phone number.";
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
        return "Please enter a valid email address.";
      }
    }
    return "";
  }

  function goNext() {
    const message = validateStep(step);
    if (message) {
      setError(message);
      return;
    }
    setError("");
    setStep((current) => Math.min(current + 1, STEPS.length));
  }

  function goBack() {
    setError("");
    setStep((current) => Math.max(current - 1, 1));
  }

  async function continueOrSubmit() {
    if (submitting) return;

    if (step < STEPS.length) {
      goNext();
      return;
    }

    const message = validateStep(1) || validateStep(2) || validateStep(3);
    if (message) {
      setError(message);
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      const { error } = await supabase.from("appraisal_requests").insert({
        address: addressLabel,
        purpose: purposeLabel,
        name: data.name,
        email: data.email,
        phone: data.phone,
        notes: data.notes,
        status: "new",
      });

      if (error) {
        setError(error.message);
        return;
      }

      try {
        await fetch("/api/notify-appraisal", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            street: street.trim(),
            city: city.trim(),
            state: state.trim(),
            zip: zip.trim(),
            purpose: purposeLabel,
            name: data.name.trim(),
            email: data.email.trim(),
            phone: data.phone.trim(),
            notes: data.notes.trim(),
          }),
        });
      } catch {
        // The request is already saved. A notification failure stays off the page.
      }

      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : String(error));
    } finally {
      setSubmitting(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void continueOrSubmit();
  }

  return (
    <div className="flex flex-1 flex-col bg-slate-50 text-slate-900">
      <main className="mx-auto w-full max-w-lg flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <Link
          href="/"
          className="inline-flex text-sm font-medium text-teal-800 hover:text-teal-900"
        >
          ← Back
        </Link>

        {submitted ? (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-teal-50 text-teal-700">
              <svg viewBox="0 0 20 20" aria-hidden="true" className="h-7 w-7">
                <path
                  fill="currentColor"
                  d="M16.7 5.3a1 1 0 0 1 0 1.4l-7.2 7.2a1 1 0 0 1-1.4 0L3.3 9.1a1 1 0 1 1 1.4-1.4l4.1 4.1 6.5-6.5a1 1 0 0 1 1.4 0z"
                />
              </svg>
            </div>
            <p className="mt-4 text-sm font-medium text-teal-800">Request received</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight">
              Thank you
            </h1>
            <p className="mt-3 text-base leading-7 text-slate-600">
              Your appraisal request for {addressLabel || "the property"} has
              been submitted. Daniel will follow up at {data.email} or{" "}
              {data.phone}.
            </p>
            <Link
              href="/"
              className="mt-8 flex w-full items-center justify-center rounded-xl bg-teal-700 px-6 py-4 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              Done
            </Link>
          </section>
        ) : (
          <section className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p className="text-sm font-medium text-slate-500">
              Step {step} of {STEPS.length}
            </p>
            <div className="mt-3 flex gap-1.5" aria-hidden="true">
              {STEPS.map((label, index) => (
                <div
                  key={label}
                  className={`h-1.5 flex-1 rounded-full ${
                    index < step ? "bg-teal-700" : "bg-slate-200"
                  }`}
                />
              ))}
            </div>
            <ol className="mt-2 grid grid-cols-5 gap-1">
              {STEPS.map((label, index) => (
                <li
                  key={label}
                  className={`truncate text-center text-[11px] leading-4 ${
                    index + 1 === step
                      ? "font-semibold text-teal-800"
                      : index + 1 < step
                        ? "text-slate-600"
                        : "text-slate-400"
                  }`}
                >
                  {label}
                </li>
              ))}
            </ol>
            {step > 1 ? (
              <h1 className="mt-5 text-2xl font-semibold tracking-tight">
                {step === 2 && "Purpose of appraisal"}
                {step === 3 && "Your contact info"}
                {step === 4 && "Timing and notes"}
                {step === 5 && "Review your request"}
              </h1>
            ) : null}

            <form className="mt-6" onSubmit={handleSubmit}>
              {step === 1 && (
                <div>
                  <h2 className="text-2xl font-semibold mb-6">Property details</h2>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="street" className={labelClassName}>
                        Street address
                      </label>
                      <input
                        id="street"
                        type="text"
                        value={street}
                        onChange={(e) => setStreet(e.target.value)}
                        className={inputClassName}
                        placeholder="123 Main St"
                      />
                    </div>
                    <div>
                      <label htmlFor="city" className={labelClassName}>
                        City
                      </label>
                      <input
                        id="city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className={inputClassName}
                        placeholder="Waxahachie"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="col-span-1">
                        <label htmlFor="state" className={labelClassName}>
                          State
                        </label>
                        <input
                          id="state"
                          type="text"
                          value={state}
                          onChange={(e) => setState(e.target.value)}
                          className={inputClassName}
                          placeholder="TX"
                        />
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="zip" className={labelClassName}>
                          ZIP
                        </label>
                        <input
                          id="zip"
                          type="text"
                          inputMode="numeric"
                          value={zip}
                          onChange={(e) => setZip(e.target.value)}
                          className={inputClassName}
                          placeholder="75165"
                        />
                      </div>
                    </div>
                  </div>

                  <button
                    type="button"
                    disabled={!canContinue}
                    onClick={() => setStep(2)}
                    className={`mt-6 w-full rounded-xl py-4 font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed ${
                      canContinue ? "bg-teal-700 hover:bg-teal-800" : "bg-slate-300"
                    }`}
                  >
                    Continue
                  </button>
                </div>
              )}

              {step === 2 && (
                <fieldset>
                  <legend className="sr-only">Purpose of appraisal</legend>
                  <div className="grid grid-cols-1 gap-2">
                    {PURPOSES.map((purpose) => (
                      <ChoiceButton
                        key={purpose}
                        name="purpose"
                        value={purpose}
                        selected={data.purpose === purpose}
                        onSelect={() => update("purpose", purpose)}
                      >
                        {purpose}
                      </ChoiceButton>
                    ))}
                  </div>
                  {data.purpose === "Other" && (
                    <div className="mt-4">
                      <label htmlFor="otherPurpose" className={labelClassName}>
                        Describe the purpose
                      </label>
                      <input
                        id="otherPurpose"
                        name="otherPurpose"
                        value={data.otherPurpose}
                        onChange={(event) =>
                          update("otherPurpose", event.target.value)
                        }
                        className={inputClassName}
                        placeholder="Refinance, insurance, etc."
                      />
                    </div>
                  )}
                </fieldset>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div>
                    <label htmlFor="name" className={labelClassName}>
                      Full name
                    </label>
                    <input
                      id="name"
                      name="name"
                      autoComplete="name"
                      value={data.name}
                      onChange={(event) => update("name", event.target.value)}
                      className={inputClassName}
                      placeholder="Jane Smith"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelClassName}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      inputMode="email"
                      value={data.email}
                      onChange={(event) => update("email", event.target.value)}
                      className={inputClassName}
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label htmlFor="phone" className={labelClassName}>
                      Phone
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      inputMode="tel"
                      value={data.phone}
                      onChange={(event) => update("phone", event.target.value)}
                      className={inputClassName}
                      placeholder="(972) 555-0100"
                    />
                  </div>
                </div>
              )}

              {step === 4 && (
                <div>
                  <label htmlFor="notes" className={labelClassName}>
                    Preferred timing or notes{" "}
                    <span className="font-normal text-slate-400">(optional)</span>
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={6}
                    value={data.notes}
                    onChange={(event) => update("notes", event.target.value)}
                    className={`${inputClassName} resize-y`}
                    placeholder="Needed before a hearing date, gate code, access instructions, etc."
                  />
                </div>
              )}

              {step === 5 && (
                <dl>
                  <SummaryRow label="Address" value={addressLabel} />
                  <SummaryRow label="Purpose" value={purposeLabel} />
                  <SummaryRow label="Name" value={data.name} />
                  <SummaryRow label="Email" value={data.email} />
                  <SummaryRow label="Phone" value={data.phone} />
                  <SummaryRow
                    label="Notes"
                    value={data.notes.trim() || "None"}
                  />
                </dl>
              )}

              {step > 1 ? (
                <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={goBack}
                    disabled={submitting}
                    className="flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:min-w-28"
                  >
                    Back
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex w-full flex-1 items-center justify-center rounded-xl bg-teal-700 px-6 py-3.5 text-base font-semibold text-white shadow-sm transition-colors hover:bg-teal-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none disabled:hover:bg-slate-300"
                  >
                    {submitting
                      ? "Submitting..."
                      : step === STEPS.length
                        ? "Submit Request"
                        : "Continue"}
                  </button>
                </div>
              ) : null}

              {error ? (
                <p className="mt-4 text-sm font-medium text-red-700" role="alert">
                  {error}
                </p>
              ) : null}
            </form>
          </section>
        )}
      </main>
    </div>
  );
}
