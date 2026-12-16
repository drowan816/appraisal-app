"use server";

export type AppraisalRequestInput = {
  address: string;
  purpose: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

export type SubmitResult = { ok: true } | { ok: false; error: string };

function clean(value: string) {
  return value.trim();
}

export async function submitAppraisalRequest(
  input: AppraisalRequestInput,
): Promise<SubmitResult> {
  const address = clean(input.address);
  const purpose = clean(input.purpose);
  const name = clean(input.name);
  const email = clean(input.email);
  const phone = clean(input.phone);
  const notes = clean(input.notes);

  if (!address || !purpose || !name || !email || !phone) {
    return { ok: false, error: "Please complete the required fields." };
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "Please enter a valid email address." };
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    const error = new Error("Supabase environment variables are not set.");
    console.error(error);
    return { ok: false, error: error.message };
  }

  try {
    const response = await fetch(`${url}/rest/v1/appraisal_requests`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        address,
        purpose,
        name,
        email,
        phone,
        notes,
        status: "new",
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      const details = await response.text();
      let message = `Supabase insert failed (${response.status})`;
      try {
        const parsed = JSON.parse(details) as { message?: string; hint?: string; code?: string };
        message = [parsed.code, parsed.message, parsed.hint].filter(Boolean).join(" — ");
      } catch {
        if (details) message = details;
      }
      const error = new Error(message);
      console.error(error);
      return { ok: false, error: message };
    }

    return { ok: true };
  } catch (error) {
    console.error(error);
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, error: message };
  }
}
