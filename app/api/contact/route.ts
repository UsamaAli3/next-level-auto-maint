import nodemailer from "nodemailer";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
};

function isString(value: unknown): value is string {
  return typeof value === "string";
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return Response.json({ message: "Please submit a valid contact form." }, { status: 400 });
    }
    payload = body as ContactPayload;
  } catch {
    return Response.json({ message: "Please submit a valid contact form." }, { status: 400 });
  }

  if (isString(payload.website) && payload.website.trim()) {
    return Response.json({ message: "Your message has been sent." });
  }

  const name = isString(payload.name) ? payload.name.trim() : "";
  const email = isString(payload.email) ? payload.email.trim() : "";
  const phone = isString(payload.phone) ? payload.phone.trim() : "";
  const service = isString(payload.service) ? payload.service.trim() : "";
  const message = isString(payload.message) ? payload.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > 100 ||
    /[\r\n]/.test(name) ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    phone.length > 30 ||
    service.length > 100 ||
    message.length < 10 ||
    message.length > 2000
  ) {
    return Response.json(
      { message: "Please check your details and enter a message between 10 and 2,000 characters." },
      { status: 400 },
    );
  }

  const host = process.env.SMTP_HOST;
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const from = process.env.SMTP_FROM ?? user;
  const recipient = process.env.CONTACT_EMAIL;

  if (!host || !Number.isInteger(port) || port < 1 || port > 65535 || !from || !recipient) {
    console.error("Contact form email is not configured. Set SMTP_HOST, SMTP_PORT, SMTP_FROM, and CONTACT_EMAIL.");
    return Response.json(
      { message: "Email enquiries are temporarily unavailable. Please call or WhatsApp us instead." },
      { status: 503 },
    );
  }

  if ((user && !pass) || (!user && pass)) {
    console.error("Contact form SMTP authentication is incomplete. Set both SMTP_USER and SMTP_PASS.");
    return Response.json(
      { message: "Email enquiries are temporarily unavailable. Please call or WhatsApp us instead." },
      { status: 503 },
    );
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: process.env.SMTP_SECURE === "true" || port === 465,
    ...(user && pass ? { auth: { user, pass } } : {}),
  });

  try {
    await transporter.sendMail({
      from,
      to: recipient,
      replyTo: { name, address: email },
      subject: "New website enquiry — Next Level Auto Maint",
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone: ${phone || "Not provided"}`,
        `Service: ${service || "Not specified"}`,
        "",
        "Message:",
        message,
      ].join("\n"),
    });

    return Response.json({ message: "Your message has been sent." });
  } catch (error) {
    console.error("Failed to send the Next Level Auto Maint contact enquiry.", error);
    return Response.json(
      { message: "We couldn't send your message. Please call or WhatsApp us instead." },
      { status: 502 },
    );
  }
}
