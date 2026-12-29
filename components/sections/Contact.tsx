"use client";

import { useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import {
  IconAlertTriangle,
  IconAt,
  IconBolt,
  IconBrandGithub,
  IconBrandLinkedin,
  IconBriefcase,
  IconBuilding,
  IconChevronDown,
  IconCircleCheck,
  IconDots,
  IconHeartHandshake,
  IconId,
  IconLink,
  IconMapPin,
  IconMessage2,
  IconPencil,
  IconPhone,
  IconRocket,
  IconSend,
  IconTag,
  IconUser,
} from "@tabler/icons-react";
import { useI18n } from "@/lib/i18n/I18nProvider";
import { Reveal } from "@/components/motion/Reveal";
import { SplitText } from "@/components/motion/SplitText";
import { Button } from "@/components/ui/Button";
import dynamic from "next/dynamic";
import { NearView } from "@/components/motion/NearView";
import { contactReasons, contactRoles, type ContactReason } from "@/lib/contact-options";

const TiltedGridHero = dynamic(() => import("@/components/ui/tilted-grid-hero").then((mod) => mod.TiltedGridHero), { ssr: false });

type FieldIcon = ComponentType<{ size?: number; stroke?: number; className?: string; "aria-hidden"?: boolean | "true" | "false" }>;

const reasonIcons: Record<ContactReason, FieldIcon> = {
  project: IconRocket,
  job: IconBriefcase,
  freelance: IconBolt,
  partnership: IconHeartHandshake,
  other: IconDots,
};

const MESSAGE_MAX = 4000;

/**
 * Máscara do telefone enquanto digita. Sem "+", formata como número brasileiro:
 * (11) 91234-5678 ou (11) 1234-5678. Com "+", agrupa o internacional: +55 11 91234-5678.
 */
function maskPhone(raw: string) {
  const intl = raw.trim().startsWith("+");
  const d = raw.replace(/\D/g, "").slice(0, intl ? 15 : 11);
  if (intl) {
    if (!d) return "+";
    if (d.startsWith("55")) {
      const [cc, ddd, rest] = [d.slice(0, 2), d.slice(2, 4), d.slice(4)];
      const tail = rest.length > 8 ? `${rest.slice(0, 5)}-${rest.slice(5)}` : rest.length > 4 ? `${rest.slice(0, 4)}-${rest.slice(4)}` : rest;
      return ["+" + cc, ddd, tail].filter(Boolean).join(" ");
    }
    // outros países: código do país e o resto em blocos de 3, fechando com 4
    const cc = d.slice(0, d.length > 11 ? 3 : d.length > 10 ? 2 : 1);
    const rest = d.slice(cc.length);
    const blocks: string[] = [];
    for (let i = 0; i < rest.length; ) {
      const size = rest.length - i <= 4 ? 4 : 3;
      blocks.push(rest.slice(i, i + size));
      i += size;
    }
    return ["+" + cc, ...blocks].join(" ").trim();
  }
  if (d.length <= 2) return d ? `(${d}` : "";
  const ddd = d.slice(0, 2);
  const n = d.slice(2);
  if (n.length <= 4) return `(${ddd}) ${n}`;
  const cut = n.length > 8 ? 5 : 4;
  return `(${ddd}) ${n.slice(0, cut)}-${n.slice(cut)}`;
}

/** Campo extra que desliza para dentro quando "Outro" é escolhido. */
function SlideIn({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <div
      inert={!open}
      className={`grid transition-[grid-template-rows,opacity,margin] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${open ? "mt-3 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0"}`}
    >
      <div className="overflow-hidden p-0.5">{children}</div>
    </div>
  );
}

const channels = [
  { href: "https://www.linkedin.com/in/rafael-henrique-blanco-0455b12a6/", label: "LinkedIn", host: "linkedin.com/in/rafael-henrique-blanco", Icon: IconBrandLinkedin },
  { href: "https://github.com/devrafcks", label: "GitHub", host: "github.com/devrafcks", Icon: IconBrandGithub },
  { href: "https://devrafcks.github.io/Linkbio/", label: "LinkBio", host: "devrafcks.github.io/Linkbio", Icon: IconLink },
];

const WireGlobe = dynamic(() => import("@/components/ui/WireGlobe").then((mod) => mod.WireGlobe), { ssr: false });

/** Separador pontilhado que some nas pontas, como o da referência. */
function DottedRule() {
  return (
    <div
      aria-hidden="true"
      className="h-2 w-full text-ink/30 dark:text-white/25"
      style={{
        backgroundImage: "radial-gradient(circle, currentColor 1px, transparent 1.2px)",
        backgroundSize: "7px 100%",
        maskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
        WebkitMaskImage: "linear-gradient(to right, transparent, #000 10%, #000 90%, transparent)",
      }}
    />
  );
}

/** Rótulo pequeno no estilo das etiquetas do site (Montserrat itálico, caixa alta). */
const labelClass = "font-label text-[0.68rem] font-extrabold tracking-[0.08em] text-ink/75 uppercase italic dark:text-white/75";

/**
 * Caixa do campo: fundo creme, ícone à esquerda e anel cor de sol no foco.
 * `user-invalid` só acende depois que a pessoa mexeu no campo, nunca ao carregar a página.
 */
const boxClass =
  "group/field relative flex rounded-2xl bg-cream ring-1 ring-ink/12 transition-[box-shadow,background-color] duration-300 focus-within:bg-paper focus-within:ring-2 focus-within:ring-sun has-[:user-invalid]:ring-2 has-[:user-invalid]:ring-ember dark:bg-night-2 dark:ring-white/12 dark:focus-within:bg-night";

const inputClass =
  "w-full min-w-0 border-0 bg-transparent py-3.5 pr-4 pl-11 text-ink shadow-none outline-none placeholder:text-ink/35 focus:shadow-none focus:ring-0 focus:outline-none focus-visible:outline-none disabled:opacity-60 dark:text-white dark:placeholder:text-white/35";

const optionalClass = "ml-1.5 font-sans text-[0.7rem] font-normal tracking-normal normal-case not-italic opacity-70";

const iconClass =
  "pointer-events-none absolute top-[0.95rem] left-4 text-ink/40 transition-colors duration-300 group-focus-within/field:text-ember-ink dark:text-white/40";

/** Rótulo + caixa com ícone. `optional` mostra o "(opcional)" ao lado do rótulo. */
function Field({
  id,
  label,
  Icon,
  optional,
  aside,
  after,
  className = "",
  children,
}: {
  id: string;
  label: string;
  Icon: FieldIcon;
  optional?: string;
  aside?: ReactNode;
  after?: ReactNode;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={id} className={labelClass}>
          {label}
          {optional ? <span className={optionalClass}>({optional})</span> : null}
        </label>
        {aside}
      </div>
      <div className={`mt-2 ${boxClass}`}>
        <Icon size={20} stroke={1.75} aria-hidden="true" className={iconClass} />
        {children}
      </div>
      {after}
    </div>
  );
}

export function Contact({ bandImages }: { bandImages: { src: string }[] }) {
  const { t, locale } = useI18n();
  const c = t.contact;
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState("");
  const [length, setLength] = useState(0);
  const [reason, setReason] = useState("");
  const [role, setRole] = useState("");
  const [phone, setPhone] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setSending(true);
    setStatus("idle");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-lang": locale },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          phone: data.get("phone"),
          company: data.get("company"),
          role: data.get("role"),
          roleOther: data.get("roleOther"),
          reason: data.get("reason"),
          reasonOther: data.get("reasonOther"),
          subject: data.get("subject"),
          message: data.get("message"),
          website: data.get("website"),
          lang: locale,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { error?: string } | null;

      if (response.ok) {
        form.reset();
        setLength(0);
        setReason("");
        setRole("");
        setPhone("");
        setStatus("success");
        return;
      }

      setStatus("error");
      if (response.status === 400 || response.status === 429) {
        setError(payload?.error || c.checkFields);
        return;
      }
      setError(c.failed);
    } catch {
      setStatus("error");
      setError(c.failed);
    } finally {
      setSending(false);
    }
  }

  return (
    <section id="contato" className="relative isolate pb-24">
      {/* o título fica no HTML; a faixa curva de telas por trás só baixa quando o contato está chegando */}
      <div className="relative h-[clamp(22rem,52vw,34rem)] w-full overflow-hidden">
        <NearView className="absolute inset-0" fallback={null}>
          <TiltedGridHero images={bandImages} className="h-full w-full" axis={62} tileHeight={28} gap={10} curve={48} speed={5} fade={26} />
        </NearView>
        {/* as pontas dissolvem no papel da página, para o card da borda não terminar num corte reto */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-[min(20vw,11rem)] bg-gradient-to-r from-paper from-0% via-paper/85 via-45% to-transparent dark:from-night dark:via-night/85" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-[min(20vw,11rem)] bg-gradient-to-l from-paper from-0% via-paper/85 via-45% to-transparent dark:from-night dark:via-night/85" />
        <div className="relative z-10 mx-auto max-w-xl px-5 pt-10 sm:px-10">
          <h2 className="text-center font-display text-[clamp(2rem,1.2rem+2.4vw,3.4rem)] leading-none font-semibold tracking-[-0.04em]">
            <SplitText text={c.title} />
          </h2>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <Reveal delay={0.2}>
          <p className="mx-auto max-w-xl text-center text-[clamp(1rem,0.95rem+0.2vw,1.125rem)] leading-relaxed text-ink/85 dark:text-white/80">{c.text}</p>
        </Reveal>

        <div className="mt-12 grid items-start gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:gap-14">
          {/* coluna dos canais: título, links e o globo com São Paulo marcado */}
          <Reveal delay={0.25} x={-24} y={0} className="lg:sticky lg:top-24">
            <h3 className="font-display text-[clamp(1.4rem,1.15rem+0.8vw,1.9rem)] leading-tight font-semibold tracking-[-0.03em]">{c.channelsTitle}</h3>
            <p className="mt-3 max-w-sm leading-relaxed text-ink/80 dark:text-white/75">{c.channelsText}</p>
            <ul className="mt-6 flex flex-col gap-3">
              {channels.map(({ href, label, host, Icon }) => (
                <li key={label}>
                  <a href={href} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cream text-ink/70 ring-1 ring-ink/12 transition-[background-color,color,transform] duration-300 group-hover:-rotate-6 group-hover:bg-sun group-hover:text-ink dark:bg-night-2 dark:text-white/70 dark:ring-white/12">
                      <Icon size={20} stroke={1.75} aria-hidden="true" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-label text-[0.7rem] font-extrabold tracking-[0.08em] text-ink uppercase italic dark:text-white">{label}</span>
                      <span className="block truncate text-sm text-ink/70 transition-colors duration-300 group-hover:text-ember-ink dark:text-white/65">{host}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="relative mx-auto mt-8 h-64 max-w-sm overflow-hidden sm:h-72 lg:mx-0">
              <NearView className="absolute inset-x-0 top-0" fallback={<div className="aspect-square w-full" />}>
                <WireGlobe />
              </NearView>
              {/* o globo some na base, como na referência, no papel do site */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-paper to-transparent dark:from-night" />
              <p className="absolute bottom-2 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-paper/90 px-3 py-1.5 font-label text-[0.66rem] font-extrabold tracking-[0.06em] whitespace-nowrap text-ink uppercase italic ring-1 ring-ink/12 backdrop-blur-sm dark:bg-night/90 dark:text-white dark:ring-white/12">
                <IconMapPin size={14} stroke={2} aria-hidden="true" className="text-ember-ink" />
                {c.location}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.35} x={24} y={0} amount={0.1}>
          <form
            onSubmit={onSubmit}
            className="relative grid gap-5 rounded-[1.75rem] bg-paper p-5 shadow-[0_30px_60px_-30px_rgba(43,30,32,0.35)] ring-1 ring-ink/10 sm:grid-cols-2 sm:p-8 dark:bg-night dark:ring-white/12"
          >
            {/* faixa cor de sol no topo do cartão, o mesmo toque das fitas do site */}
            <span aria-hidden="true" className="pointer-events-none absolute inset-x-8 top-0 h-1 rounded-b-full bg-gradient-to-r from-sun via-sun to-ember" />

            <div className="sm:col-span-2">
              <h3 className="font-display text-xl font-semibold tracking-[-0.03em]">{c.formTitle}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-ink/75 dark:text-white/70">{c.formText}</p>
              <DottedRule />
            </div>

            {/* motivo do contato: botões de rádio com cara de etiqueta */}
            <fieldset className="sm:col-span-2" disabled={sending}>
              <legend className={labelClass}>
                {c.fields.reason}
                <span className={optionalClass}>({c.optional})</span>
              </legend>
              <div className="mt-3 flex flex-wrap gap-2">
                {contactReasons.map((item) => {
                  const Icon = reasonIcons[item];
                  return (
                    <label key={item} className="group relative cursor-pointer">
                      <input type="radio" name="reason" value={item} checked={reason === item} onChange={() => setReason(item)} className="peer sr-only" />
                      <span className="inline-flex items-center gap-2 rounded-full bg-cream px-4 py-2.5 font-label text-[0.72rem] font-extrabold tracking-[0.06em] text-ink/80 uppercase italic ring-1 ring-ink/12 transition-[background-color,color,box-shadow,transform] duration-300 group-hover:ring-ink/35 peer-checked:bg-ink peer-checked:text-sun peer-checked:ring-ink peer-focus-visible:ring-2 peer-focus-visible:ring-sun active:scale-95 dark:bg-night-2 dark:text-white/80 dark:ring-white/12 dark:peer-checked:bg-sun dark:peer-checked:text-ink">
                        <Icon size={16} stroke={2} aria-hidden="true" />
                        {c.reasons[item]}
                      </span>
                    </label>
                  );
                })}
              </div>
              <SlideIn open={reason === "other"}>
                <div className={boxClass}>
                  <IconPencil size={20} stroke={1.75} aria-hidden="true" className={iconClass} />
                  <input
                    name="reasonOther"
                    type="text"
                    maxLength={60}
                    aria-label={`${c.fields.reason}: ${c.reasons.other}`}
                    placeholder={c.placeholders.reasonOther}
                    disabled={sending || reason !== "other"}
                    className={inputClass}
                  />
                </div>
              </SlideIn>
            </fieldset>

            <Field id="nome" label={c.fields.name} Icon={IconUser}>
              <input id="nome" name="name" type="text" required minLength={2} maxLength={80} autoComplete="name" placeholder={c.placeholders.name} disabled={sending} className={inputClass} />
            </Field>
            <Field id="email" label={c.fields.email} Icon={IconAt}>
              <input id="email" name="email" type="email" required maxLength={160} autoComplete="email" placeholder={c.placeholders.email} disabled={sending} className={inputClass} />
            </Field>

            <Field id="telefone" label={c.fields.phone} Icon={IconPhone} optional={c.optional}>
              <input
                id="telefone"
                name="phone"
                type="tel"
                maxLength={30}
                autoComplete="tel"
                inputMode="tel"
                placeholder={c.placeholders.phone}
                value={phone}
                onChange={(event) => setPhone(maskPhone(event.currentTarget.value))}
                disabled={sending}
                className={inputClass}
              />
            </Field>
            <Field id="empresa" label={c.fields.company} Icon={IconBuilding} optional={c.optional}>
              <input id="empresa" name="company" type="text" maxLength={120} autoComplete="organization" placeholder={c.placeholders.company} disabled={sending} className={inputClass} />
            </Field>

            <Field
              id="cargo"
              label={c.fields.role}
              Icon={IconId}
              optional={c.optional}
              after={
                <SlideIn open={role === "other"}>
                  <div className={boxClass}>
                    <IconPencil size={20} stroke={1.75} aria-hidden="true" className={iconClass} />
                    <input
                      name="roleOther"
                      type="text"
                      maxLength={60}
                      aria-label={`${c.fields.role}: ${c.roles.other}`}
                      placeholder={c.placeholders.roleOther}
                      disabled={sending || role !== "other"}
                      className={inputClass}
                    />
                  </div>
                </SlideIn>
              }
            >
              <select
                id="cargo"
                name="role"
                value={role}
                onChange={(event) => setRole(event.currentTarget.value)}
                disabled={sending}
                className={`${inputClass} cursor-pointer appearance-none pr-10 ${role ? "" : "text-ink/40 dark:text-white/40"}`}
              >
                <option value="" className="bg-[#fffbf2] text-ink dark:bg-[#1e1416] dark:text-[#f6efe6]">
                  {c.selectRole}
                </option>
                {contactRoles.map((role) => (
                  <option key={role} value={role} className="bg-[#fffbf2] text-ink dark:bg-[#1e1416] dark:text-[#f6efe6]">
                    {c.roles[role]}
                  </option>
                ))}
              </select>
              <IconChevronDown size={18} stroke={2} aria-hidden="true" className="pointer-events-none absolute top-[1.05rem] right-4 text-ink/45 dark:text-white/45" />
            </Field>
            <Field id="assunto" label={c.fields.subject} Icon={IconTag}>
              <input id="assunto" name="subject" type="text" required minLength={2} maxLength={120} autoComplete="off" placeholder={c.placeholders.subject} disabled={sending} className={inputClass} />
            </Field>

            <Field
              id="mensagem"
              label={c.fields.message}
              Icon={IconMessage2}
              className="sm:col-span-2"
              aside={
                <span
                  aria-hidden="true"
                  className={`font-label text-[0.68rem] font-extrabold tabular-nums italic ${length > MESSAGE_MAX * 0.9 ? "text-ember-ink" : "text-ink/45 dark:text-white/45"}`}
                >
                  {length.toLocaleString(locale)}/{MESSAGE_MAX.toLocaleString(locale)}
                </span>
              }
            >
              <textarea
                id="mensagem"
                name="message"
                required
                minLength={10}
                rows={5}
                maxLength={MESSAGE_MAX}
                placeholder={c.placeholders.message}
                disabled={sending}
                onChange={(event) => setLength(event.currentTarget.value.length)}
                className={`${inputClass} min-h-36 resize-y`}
              />
            </Field>

            {/* campo-armadilha: só robô preenche */}
            <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
              <label htmlFor="website">Website</label>
              <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" defaultValue="" />
            </div>

            <div className="sm:col-span-2">
              <Button
                type="submit"
                variant="primary"
                className="group w-full py-4 text-[0.82rem] shadow-[0_14px_30px_-12px_rgba(255,127,26,0.7)]"
                disabled={sending}
              >
                {sending ? <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-ink/30 border-t-ink" /> : null}
                {sending ? c.sending : c.send}
                {!sending && (
                  <IconSend size={18} stroke={1.75} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                )}
              </Button>
              <p role="status" aria-live="polite" className="mt-4 flex min-h-6 justify-center">
                {status !== "idle" && (
                  <span
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${status === "success" ? "bg-sun/30 text-ink dark:bg-sun/20 dark:text-white" : "bg-ember/15 text-ink dark:bg-ember/20 dark:text-white"}`}
                  >
                    {status === "success" ? (
                      <IconCircleCheck size={18} stroke={2} aria-hidden="true" className="text-ember-ink" />
                    ) : (
                      <IconAlertTriangle size={18} stroke={2} aria-hidden="true" className="text-ember-ink" />
                    )}
                    {status === "success" ? c.success : error}
                  </span>
                )}
              </p>
            </div>
          </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
