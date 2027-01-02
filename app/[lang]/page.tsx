import dynamic from "next/dynamic";
import { notFound } from "next/navigation";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { About } from "@/components/sections/About";
import { Band } from "@/components/sections/Band";
import { Experience } from "@/components/sections/Experience";
import { Featured } from "@/components/sections/Featured";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { Recommendations } from "@/components/sections/Recommendations";
import { SiteNav } from "@/components/sections/SiteNav";
import { isLocale } from "@/lib/i18n/config";
import { getContent } from "@/lib/i18n/content";
import { getDictionary } from "@/lib/i18n/dictionaries";

const Study = dynamic(() => import("@/components/sections/Study").then((mod) => mod.Study));
const Projects = dynamic(() => import("@/components/sections/Projects").then((mod) => mod.Projects));
const Contact = dynamic(() => import("@/components/sections/Contact").then((mod) => mod.Contact));
const Footer = dynamic(() => import("@/components/sections/Footer").then((mod) => mod.Footer));

// uma tela por projeto; sistemas e SaaS abrem o ritmo, sites entram no intervalo
// claro/escuro para a emenda do loop não colar duas telas parecidas
const bandShots = [
  "mirante-01-dashboard",
  "t2-01-home",
  "coachup-08-dashboard-visao-geral",
  "diamond-01-hero",
  "carretel-01-hoje",
  "gatelite-01-inicio",
  "xerox-02-admin-dashboard",
  "rogue-one-01-hero",
  "cresce-01-painel",
  "merry-office-01-visao-geral",
  "diario-07-painel-escuro",
  "giz-04-site",
  "profundo-02-parallax",
  "nlw-01-assistente",
  "bicus",
  "gatlas-01-inicio",
  "somnus-d",
  "unicorp-01-inicio",
  "velory-desktop",
  "gatoterra-01-inicio",
  "helena-duarte-02-hero-noite",
  "fireflies-of-hope-01-hero",
  "apertou-d",
  "junto-d",
  "voxx",
  "seeb-01-inicio",
];

const featuredIds = ["coachup", "gatlas", "gatelite", "gatoterra", "mirante", "t2", "carretel", "cresce"];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const content = getContent(lang);

  // telas da faixa curva do contato: uma imagem por projeto, sistemas e SaaS na frente, em 1080px pelo otimizador
  const bandImages = bandShots.map((name) => ({ src: `/_next/image?url=${encodeURIComponent(`/images/projects/${name}.webp`)}&w=1080&q=75` }));

  return (
    <>
      <ScrollProgress />
      <SiteNav />
      <main>
        <Hero t={t.hero} />
        <Marquee label={t.marquee.label} />
        <About t={t.about} />
        <Experience t={t.experience} items={content.experiences} />
        <Study studies={content.studies} />
        <Band words={t.band.words} />
        <Featured title={t.featured.title} projects={content.projects} ids={featuredIds} />
        <Projects projects={content.projects} filters={content.filters} />
        <Recommendations title={t.recommendations.title} items={content.recommendations} />
        <Contact bandImages={bandImages} />
      </main>
      <Footer />
    </>
  );
}
