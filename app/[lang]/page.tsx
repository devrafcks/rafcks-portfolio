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

const bandShots = [
  "diamond-01-hero",
  "rogue-one-01-hero",
  "fireflies-of-hope-01-hero",
  "ana-clara-01-hero-claro",
  "ana-clara-02-hero-noite",
  "coachup-01-landing-hero",
  "gatlas-01-inicio",
  "diario-00-capa",
  "gatelite-01-inicio",
  "gatoterra-11-biomas",
  "carretel-d",
  "t2-01-home",
  "velory-desktop",
  "mirante-01b-faturamento",
  "somnus-d",
  "apertou-d",
  "blog-01-home",
  "coachup-08-dashboard-visao-geral",
  "voxx",
  "nlw-01-assistente",
  "junto-d",
  "seeb-hero",
  "gatelite-03-explorar",
];

const featuredIds = ["coachup", "gatlas", "gatelite", "gatoterra", "mirante", "t2", "carretel", "cresce"];

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const content = getContent(lang);

  // telas da faixa curva do contato: lista curada só com heros e telas de site e app (sem diagrama, código ou terminal), em 640px pelo otimizador
  const bandImages = bandShots.map((name) => ({ src: `/_next/image?url=${encodeURIComponent(`/images/projects/${name}.webp`)}&w=640&q=75` }));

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
