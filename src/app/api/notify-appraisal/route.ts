import https from "node:https";

const RECIPIENT = "daniel@rowanappraisals.com";

type ResendResult = {
  status: number;
  body: string;
};

async function postToResend(body: string, apiKey: string): Promise<ResendResult> {
  if (process.env.NODE_ENV === "production") {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body,
    });
    return { status: response.status, body: await response.text() };
  }

  return new Promise((resolve, reject) => {
    const request = https.request(
      "https://api.resend.com/emails",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
        rejectUnauthorized: false,
      },
      (response) => {
        const chunks: Buffer[] = [];
        response.on("data", (chunk: Buffer) => chunks.push(chunk));
        response.on("end", () => {
          resolve({
            status: response.statusCode ?? 0,
            body: Buffer.concat(chunks).toString("utf8"),
          });
        });
      },
    );

    request.on("error", reject);
    request.write(body);
    request.end();
  });
}

type AppraisalNotification = {
  street: string;
  city: string;
  state: string;
  zip: string;
  purpose: string;
  name: string;
  email: string;
  phone: string;
  notes: string;
};

function textField(value: unknown, maxLength: number) {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLength);
}

function notificationFromBody(body: unknown): AppraisalNotification | null {
  if (!body || typeof body !== "object") return null;

  const record = body as Record<string, unknown>;
  const notification = {
    street: textField(record.street, 200),
    city: textField(record.city, 100),
    state: textField(record.state, 40),
    zip: textField(record.zip, 20),
    purpose: textField(record.purpose, 200),
    name: textField(record.name, 200),
    email: textField(record.email, 200),
    phone: textField(record.phone, 40),
    notes: textField(record.notes, 4000),
  };

  const required = [
    notification.street,
    notification.city,
    notification.state,
    notification.zip,
    notification.purpose,
    notification.name,
    notification.email,
    notification.phone,
  ];

  if (required.some((value) => value.length === 0)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(notification.email)) return null;

  return notification;
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.RESEND_FROM_EMAIL?.trim();
  if (!apiKey || !from) {
    const message = !apiKey
      ? "RESEND_API_KEY is not set."
      : "RESEND_FROM_EMAIL is not set.";
    console.error("[notify-appraisal]", {
      message,
      hasApiKey: Boolean(apiKey),
      hasFromEmail: Boolean(from),
    });
    return Response.json({ ok: false, error: message }, { status: 503 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const notification = notificationFromBody(body);
  if (!notification) {
    return Response.json({ error: "Incomplete request." }, { status: 400 });
  }

  const submittedAt = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "short",
    timeZone: "America/Chicago",
  }).format(new Date());

  const rows = [
    ["Street address", notification.street],
    ["City", notification.city],
    ["State", notification.state],
    ["ZIP", notification.zip],
    ["Purpose", notification.purpose],
    ["Full name", notification.name],
    ["Email", notification.email],
    ["Phone", notification.phone],
    ["Notes", notification.notes || "None"],
    ["Submitted", submittedAt],
  ];

  const text = [
    "New appraisal request",
    "",
    ...rows.map(([label, value]) => `${label}: ${value}`),
  ].join("\n");

  const html = `<h1>New appraisal request</h1><table>${rows
    .map(
      ([label, value]) =>
        `<tr><td><strong>${escapeHtml(label)}</strong></td><td>${escapeHtml(value).replaceAll("\n", "<br>")}</td></tr>`,
    )
    .join("")}</table>`;

  const payload = {
    from,
    to: [RECIPIENT],
    reply_to: notification.email,
    subject: `New appraisal request: ${notification.street}, ${notification.city}`,
    text,
    html,
  };

  console.error("[notify-appraisal] sending", {
    from,
    to: RECIPIENT,
    hasApiKey: true,
  });

  let result: ResendResult;
  try {
    result = await postToResend(JSON.stringify(payload), apiKey);
  } catch (error) {
    const cause = error instanceof Error ? error.cause : undefined;
    console.error("[notify-appraisal] Resend request failed", {
      message: error instanceof Error ? error.message : String(error),
      cause,
      stack: error instanceof Error ? error.stack : undefined,
    });
    const message = error instanceof Error ? error.message : String(error);
    const causeMessage =
      cause instanceof Error
        ? cause.message
        : typeof cause === "string"
          ? cause
          : undefined;
    return Response.json(
      {
        ok: false,
        error: causeMessage
          ? `Could not reach Resend: ${message} (${causeMessage})`
          : `Could not reach Resend: ${message}`,
      },
      { status: 502 },
    );
  }

  const details = result.body;
  console.error("[notify-appraisal] Resend response", {
    status: result.status,
    ok: result.status >= 200 && result.status < 300,
    body: details,
  });

  if (result.status < 200 || result.status >= 300) {
    let message = "The notification email could not be sent.";
    try {
      const parsed = JSON.parse(details) as { message?: unknown };
      if (typeof parsed.message === "string" && parsed.message.trim()) {
        message = parsed.message.trim();
      }
    } catch {
      if (details.trim()) message = details.trim().slice(0, 500);
    }
    return Response.json({ ok: false, error: message }, { status: 502 });
  }

  return Response.json({
    ok: true,
    message: `Email sent to ${RECIPIENT}.`,
  });
}
