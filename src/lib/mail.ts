import "server-only";
import nodemailer from "nodemailer";

const esc = (s = "") => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendEnquiryEmail(e: { name: string; email: string; phone?: string; service?: string; message?: string }) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, FROM_EMAIL, CONTACT_RECEIVER_EMAIL } = process.env;
  if (!SMTP_HOST || !CONTACT_RECEIVER_EMAIL) return false;
  const port = Number(SMTP_PORT || 587);
  const t = nodemailer.createTransport({ host: SMTP_HOST, port, secure: port === 465, auth: SMTP_USER ? { user: SMTP_USER, pass: SMTP_PASS } : undefined });
  const rows = [["Name", e.name], ["Email", e.email], ["Phone", e.phone], ["Service", e.service], ["Message", e.message]]
    .map(([k, v]) => `<tr><td style="padding:6px 12px;font-weight:600">${k}</td><td style="padding:6px 12px">${esc(v || "—")}</td></tr>`).join("");
  await t.sendMail({
    from: FROM_EMAIL || SMTP_USER, to: CONTACT_RECEIVER_EMAIL, replyTo: e.email,
    subject: `New website enquiry — ${e.name}`,
    text: `Name: ${e.name}\nEmail: ${e.email}\nPhone: ${e.phone || "-"}\nService: ${e.service || "-"}\n\n${e.message || ""}`,
    html: `<h2 style="font-family:sans-serif;color:#092B50">New website enquiry</h2><table style="font-family:sans-serif;font-size:14px">${rows}</table>`,
  });
  return true;
}
