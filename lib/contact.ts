import { z } from "zod";
import { isLocale } from "@/lib/i18n/config";
import { pt } from "@/lib/i18n/dictionaries/pt";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_HITS = 5;

const hits = new Map<string, number[]>();

import { contactReasons, contactRoles, type ContactReason } from "@/lib/contact-options";

export { contactReasons, contactRoles };

export type ContactMessages = {
  name: string;
  nameMax: string;
  email: string;
  emailMax: string;
  subject: string;
  subjectMax: string;
  message: string;
  messageMax: string;
  phoneMax: string;
  companyMax: string;
  role: string;
  reason: string;
};

/** Telefone opcional: só dígitos, espaço, +, -, ponto e parênteses, com 8 a 15 dígitos. */
const phoneOk = (value: string) => {
  if (!value) return true;
  if (!/^[+\d\s().-]+$/.test(value)) return false;
  const digits = value.replace(/\D/g, "").length;
  return digits >= 8 && digits <= 15;
};

/** Campo opcional: o FormData manda null quando nada foi escolhido; vira "". */
const blank = <T extends z.ZodType>(schema: T) => z.preprocess((value) => value ?? "", schema);

/** Obrigatórios: nome, e-mail, assunto e mensagem. O resto é opcional. */
export const contactSchemaFor = (m: ContactMessages) =>
  z.object({
    name: z.string().trim().min(2, m.name).max(80, m.nameMax),
    email: z.string().trim().max(160, m.emailMax).email(m.email),
    phone: blank(z.string().trim().max(30, m.phoneMax).refine(phoneOk, m.phoneMax)),
    company: blank(z.string().trim().max(120, m.companyMax)),
    role: blank(z.union([z.literal(""), z.enum(contactRoles)], { message: m.role })),
    /** Texto livre quando o cargo é "Outro". */
    roleOther: blank(z.string().trim().max(60, m.role)),
    reason: blank(z.union([z.literal(""), z.enum(contactReasons)], { message: m.reason })),
    /** Texto livre quando o motivo é "Outro". */
    reasonOther: blank(z.string().trim().max(60, m.reason)),
    subject: z.string().trim().min(2, m.subject).max(120, m.subjectMax),
    message: z.string().trim().min(10, m.message).max(4000, m.messageMax),
    lang: z.string().optional().default("pt"),
    /** Campo escondido: só robô preenche. */
    website: z.string().trim().max(200).optional().default(""),
  });

export const contactSchema = contactSchemaFor(pt.api);

export type ContactInput = z.infer<typeof contactSchema>;

export function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip")?.trim();
  return ip || "unknown";
}

/** Returns true when the IP is still inside the window. */
export function allowContact(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < WINDOW_MS);
  if (recent.length >= MAX_HITS) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export function singleLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").replace(/\s+/g, " ").trim();
}

const SITE = "https://rafaelblanco.vercel.app";

/** Cores da marca: tinta, papel, creme, sol, brasa. */
const C = { ink: "#2b1e20", paper: "#fffbf2", cream: "#fff6e0", sun: "#ffbc00", ember: "#b45309", muted: "#5c4a4d", line: "#f0e3c4" };
const FONT_LABEL = "'Montserrat',Arial,Helvetica,sans-serif";
const FONT_TEXT = "'Inter',Arial,Helvetica,sans-serif";
const FONT_DISPLAY = "'Unbounded','Arial Black',Arial,sans-serif";

/** Etiqueta curta e colorida para o motivo do contato, para bater o olho na caixa de entrada. */
const reasonColor: Record<ContactReason, string> = {
  project: "#ffbc00",
  job: "#ff7f1a",
  freelance: "#ffd23f",
  partnership: "#f6c78b",
  other: "#f0e3c4",
};

function formatWhen(date: Date) {
  return new Intl.DateTimeFormat("pt-BR", {
    timeZone: "America/Sao_Paulo",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

function messageHtml(value: string) {
  return escapeHtml(value).replace(/\r\n|\r|\n/g, "<br>");
}

function safeMailto(email: string) {
  return /^[^\s<>"']+$/.test(email) ? email : "";
}

function replyHref(email: string, subject: string) {
  const replySubject = subject ? `Re: ${subject}` : "Re: Contato pelo portfólio";
  return `mailto:${safeMailto(email)}?subject=${encodeURIComponent(replySubject)}`;
}

/** Link do WhatsApp a partir do telefone. Número brasileiro sem DDI (10 ou 11 dígitos) ganha o 55. */
function whatsappHref(phone: string, name: string) {
  let digits = phone.replace(/\D/g, "");
  if (!digits) return "";
  if (!phone.trim().startsWith("+") && (digits.length === 10 || digits.length === 11)) digits = `55${digits}`;
  const hello = `Oi, ${name.split(" ")[0]}! Aqui é o Rafael, vi sua mensagem pelo portfólio.`;
  return `https://wa.me/${digits}?text=${encodeURIComponent(hello)}`;
}

function detailRow(label: string, valueHtml: string, first = false) {
  return `<tr>
                          <td class="email-label" style="padding:${first ? 18 : 12}px 22px 0;font-family:${FONT_LABEL};font-size:11px;font-weight:800;font-style:italic;letter-spacing:0.12em;text-transform:uppercase;color:${C.ember};">${label}</td>
                        </tr>
                        <tr>
                          <td class="email-ink" style="padding:4px 22px 0;font-family:${FONT_TEXT};font-size:16px;line-height:1.45;color:${C.ink};word-break:break-word;">${valueHtml}</td>
                        </tr>`;
}

function button(href: string, label: string, primary: boolean) {
  const bg = primary ? C.sun : C.ink;
  const fg = primary ? C.ink : C.paper;
  return `<td class="${primary ? "email-btn" : "email-btn-dark"}" bgcolor="${bg}" style="background:${bg};border-radius:999px;">
                            <a href="${escapeHtml(href)}" style="display:inline-block;padding:13px 24px;font-family:${FONT_LABEL};font-size:12px;font-weight:800;font-style:italic;letter-spacing:0.06em;text-transform:uppercase;color:${fg};text-decoration:none;">${label}</a>
                          </td>`;
}

export function contactBodies(input: ContactInput, sentAt: Date = new Date()) {
  const labels = pt.contact;
  const name = singleLine(input.name);
  const email = singleLine(input.email);
  const subject = singleLine(input.subject);
  const phone = singleLine(input.phone);
  const company = singleLine(input.company);
  const roleOther = singleLine(input.roleOther);
  const reasonOther = singleLine(input.reasonOther);
  // "Outro" mostra o que a pessoa digitou; sem nada digitado, fica a palavra "Outro"
  const role = input.role === "other" ? roleOther || labels.roles.other : input.role ? labels.roles[input.role] : "";
  const reason = input.reason === "other" ? reasonOther || labels.reasons.other : input.reason ? labels.reasons[input.reason] : "";
  const lang = isLocale(input.lang) ? pt.nav.languageNames[input.lang] : input.lang;
  const when = formatWhen(sentAt);
  const href = replyHref(email, subject);
  const wa = phone ? whatsappHref(phone, name) : "";
  const who = [role, company].filter(Boolean).join(" · ");

  const rows = [
    detailRow("E-mail", `<a class="email-ink" href="${escapeHtml(`mailto:${safeMailto(email)}`)}" style="color:${C.ember};text-decoration:underline;">${escapeHtml(email)}</a>`, true),
    phone
      ? detailRow(
          escapeHtml(labels.fields.phone),
          wa
            ? `<a class="email-ink" href="${escapeHtml(wa)}" style="color:${C.ember};text-decoration:underline;">${escapeHtml(phone)}</a>`
            : escapeHtml(phone),
        )
      : "",
    company ? detailRow("Empresa", escapeHtml(company)) : "",
    role ? detailRow("Cargo", escapeHtml(role)) : "",
    reason ? detailRow("Motivo", escapeHtml(reason)) : "",
    detailRow("Idioma do site", escapeHtml(lang)),
  ].join("\n                        ");

  const text = [
    reason ? `Nova mensagem pelo portfólio · ${reason}` : "Nova mensagem pelo portfólio",
    "",
    `Recebida em ${when} (horário de São Paulo).`,
    "",
    `Nome: ${name}`,
    `E-mail: ${email}`,
    ...(phone ? [`${labels.fields.phone}: ${phone}`] : []),
    ...(company ? [`Empresa: ${company}`] : []),
    ...(role ? [`Cargo: ${role}`] : []),
    ...(reason ? [`Motivo: ${reason}`] : []),
    `Assunto: ${subject}`,
    `Idioma do site: ${lang}`,
    "",
    "Mensagem:",
    input.message,
    "",
    `Responder: ${href}`,
    ...(wa ? [`WhatsApp: ${wa}`] : []),
    `Site: ${SITE}`,
  ].join("\n");

  const initials = name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");

  const html = `<!doctype html>
<html lang="pt-BR" xmlns="http://www.w3.org/1999/xhtml">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width,initial-scale=1">
    <meta name="color-scheme" content="light dark">
    <meta name="supported-color-schemes" content="light dark">
    <title>Nova mensagem pelo portfólio</title>
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600&amp;family=Montserrat:ital,wght@1,800&amp;family=Unbounded:wght@700&amp;display=swap">
    <style>
      @media (prefers-color-scheme: dark) {
        .email-bg { background-color: #1e1416 !important; }
        .email-card { background-color: #2b1e20 !important; }
        .email-ink, .email-ink a { color: #fffbf2 !important; }
        .email-muted { color: #fff6e0 !important; }
        .email-panel, .email-message { background-color: #1e1416 !important; color: #fffbf2 !important; }
        .email-btn { background-color: #ffbc00 !important; }
        .email-btn a { color: #2b1e20 !important; }
        .email-btn-dark { background-color: #fffbf2 !important; }
        .email-btn-dark a { color: #2b1e20 !important; }
      }
      @media (max-width: 480px) {
        .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
        .email-stack { display: block !important; width: 100% !important; padding: 0 0 10px !important; }
      }
    </style>
  </head>
  <body class="email-bg" style="margin:0;padding:0;background:${C.paper};color:${C.ink};">
    <div style="display:none;max-height:0;overflow:hidden;opacity:0;">${escapeHtml(`${reason ? `${reason} · ` : ""}${name}${company ? ` (${company})` : ""}: ${subject}`)}</div>
    <table role="presentation" class="email-bg" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.paper}" style="background:${C.paper};">
      <tr>
        <td align="center" style="padding:28px 12px;">
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;">
            <tr>
              <td class="email-card" bgcolor="${C.cream}" style="background:${C.cream};border-radius:22px;overflow:hidden;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                  <tr>
                    <td height="8" style="background:${C.sun};background-image:linear-gradient(90deg,${C.sun},#ff7f1a);font-size:0;line-height:0;">&nbsp;</td>
                  </tr>
                  <tr>
                    <td class="email-pad" style="padding:26px 28px 6px;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td style="font-family:${FONT_LABEL};font-size:12px;font-weight:800;font-style:italic;letter-spacing:0.14em;text-transform:uppercase;color:${C.ember};">Portfólio · Rafael Blanco</td>
                          <td align="right">
                            ${reason ? `<span style="display:inline-block;padding:6px 12px;border-radius:999px;background:${input.reason ? reasonColor[input.reason] : C.line};font-family:${FONT_LABEL};font-size:11px;font-weight:800;font-style:italic;letter-spacing:0.08em;text-transform:uppercase;color:${C.ink};">${escapeHtml(reason)}</span>` : ""}
                          </td>
                        </tr>
                      </table>
                      <h1 class="email-ink" style="margin:18px 0 0;font-family:${FONT_DISPLAY};font-size:24px;line-height:1.2;font-weight:700;color:${C.ink};">Nova mensagem pelo portfólio</h1>
                      <p class="email-muted" style="margin:8px 0 0;font-family:${FONT_TEXT};font-size:13px;line-height:1.45;color:${C.muted};">Recebida em ${escapeHtml(when)} (horário de São Paulo).</p>
                    </td>
                  </tr>
                  <tr>
                    <td class="email-pad" style="padding:18px 28px 0;">
                      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td width="56" valign="middle" style="width:56px;">
                            <div style="width:48px;height:48px;border-radius:999px;background:${C.ink};border:2px solid ${C.sun};color:${C.sun};font-family:${FONT_DISPLAY};font-size:18px;font-weight:700;line-height:48px;text-align:center;">${escapeHtml(initials || "?")}</div>
                          </td>
                          <td valign="middle" style="padding-left:14px;">
                            <p class="email-ink" style="margin:0;font-family:${FONT_DISPLAY};font-size:20px;line-height:1.2;font-weight:700;color:${C.ink};word-break:break-word;">${escapeHtml(name)}</p>
                            ${who ? `<p class="email-muted" style="margin:4px 0 0;font-family:${FONT_TEXT};font-size:14px;line-height:1.4;color:${C.muted};">${escapeHtml(who)}</p>` : ""}
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:18px 20px 0;">
                      <table role="presentation" class="email-message" width="100%" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td class="email-message" bgcolor="${C.paper}" style="background:${C.paper};border-left:4px solid ${C.sun};border-radius:14px;padding:18px 20px;">
                            <p class="email-label" style="margin:0 0 6px;font-family:${FONT_LABEL};font-size:11px;font-weight:800;font-style:italic;letter-spacing:0.12em;text-transform:uppercase;color:${C.ember};">${escapeHtml(subject)}</p>
                            <p class="email-ink" style="margin:0;font-family:${FONT_TEXT};font-size:16px;line-height:1.6;color:${C.ink};word-break:break-word;">${messageHtml(input.message)}</p>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:14px 20px 0;">
                      <table role="presentation" class="email-panel" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.paper}" style="background:${C.paper};border-radius:16px;">
                        ${rows}
                        <tr>
                          <td style="height:18px;font-size:0;line-height:0;">&nbsp;</td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td class="email-pad" style="padding:22px 28px 6px;">
                      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                        <tr>
                          <td class="email-stack" style="padding-right:10px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${button(href, "Responder por e-mail", true)}</tr></table>
                          </td>
                          ${
                            wa
                              ? `<td class="email-stack">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>${button(wa, "Chamar no WhatsApp", false)}</tr></table>
                          </td>`
                              : ""
                          }
                        </tr>
                      </table>
                    </td>
                  </tr>
                  <tr>
                    <td class="email-pad" style="padding:14px 28px 26px;border-top:1px solid ${C.line};">
                      <p class="email-muted" style="margin:12px 0 0;font-family:${FONT_TEXT};font-size:12px;line-height:1.5;color:${C.muted};">Enviado pelo formulário de <a class="email-ink" href="${SITE}" style="color:${C.ember};text-decoration:underline;">rafaelblanco.vercel.app</a>. Responder a este e-mail vai direto para ${escapeHtml(email)}.</p>
                    </td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: `${reason ? `[${reason}] ` : ""}${subject} · ${name}${company ? ` (${company})` : ""}`,
    text,
    html,
    replyTo: email,
  };
}
