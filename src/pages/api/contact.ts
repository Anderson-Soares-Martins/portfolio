import type { APIRoute } from "astro";
import nodemailer from "nodemailer";
import { site } from "../../content/site";

export const prerender = false;

const LIMITS = { name: 200, email: 320, message: 5000 };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (message: string, status: number) =>
  new Response(JSON.stringify({ message }), { status, headers: { "Content-Type": "application/json" } });

const clean = (value: unknown, max: number) => (typeof value === "string" ? value.trim().slice(0, max) : "");

export const POST: APIRoute = async ({ request }) => {
  const body = await request.json().catch(() => null);
  const name = clean(body?.name, LIMITS.name);
  const email = clean(body?.email, LIMITS.email);
  const message = clean(body?.message, LIMITS.message);

  if (!name || !message || !EMAIL_PATTERN.test(email)) {
    return json("Missing or invalid fields", 400);
  }

  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.error("contact form error: EMAIL_USER or EMAIL_PASS is not set");
    return json("Email delivery is not configured", 503);
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      replyTo: email,
      to: site.email,
      subject: `Portfolio contact: ${name}`,
      text: `${message}\n\n${name} (${email})`
    });
    return json("Email sent successfully", 200);
  } catch (error) {
    console.error("contact form error", error);
    return json("Failed to send email", 500);
  }
};
