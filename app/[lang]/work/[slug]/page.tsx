import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Media from "@/components/Media";
import ScrollReveal from "@/components/ScrollReveal";
import { projects as baseProjects } from "@/data/projects";
import { alternates, href, type Lang } from "@/i18n/config";
import { getDict } from "@/i18n";
import { getProjects } from "@/data/localized";

type Params = { lang: Lang; slug: string };

export function generateStaticParams() {
  return baseProjects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Params;
}): Metadata {
  const project = getProjects(params.lang).find((p) => p.slug === params.slug);
  if (!project) return {};
  return {
    title: `${project.name} — NeaEras`,
    description: project.description,
    alternates: alternates(params.lang, `/work/${project.slug}`),
  };
}

const h3 = "font-serif text-4xl leading-[1.1] tracking-[-0.02em] md:text-[64px]";
const body = "mt-8 max-w-[30rem] text-[15px] leading-relaxed text-warm/85 md:text-base";

export default function ProjectPage({
  params,
}: {
  params: Params;
}) {
  const { lang } = params;
  const t = getDict(lang).project;
  const projects = getProjects(lang);
  const index = projects.findIndex((p) => p.slug === params.slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const gallery = project.images.slice(1);
  const facts = [
    { label: t.client, value: project.name },
    { label: t.scope, value: project.category },
    { label: t.year, value: project.year },
  ].filter((f) => f.value);

  return (
    <>
      <Link
        href={href(lang, `/work/${next.slug}`)}
        aria-label={`${t.nextLabel}: ${next.name}`}
        className="fixed right-5 top-20 z-30 grid h-14 w-14 place-items-center bg-warm text-3xl text-ink transition-transform hover:translate-x-1 md:right-[6vw] md:top-24"
      >
        →
      </Link>

      <section className="bg-warm px-5 pt-36 text-ink md:px-[6vw] md:pt-[210px]">
        <div className="text-[10px] uppercase tracking-[0.12em]">
          {project.category}
        </div>
        <h1 className="mt-5 font-serif text-[13vw] leading-[1.05] tracking-[-0.02em] md:max-w-[62%] md:text-[104px]">
          {project.headline}
        </h1>
        <dl className="mt-10 text-lg leading-[1.45] md:ml-[51.5%] md:text-[19px]">
          {facts.map((f) => (
            <div key={f.label} className="flex gap-1.5">
              <dt>{f.label} |</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <div
        className="px-5 pt-14 md:px-[6vw] md:pt-24"
        style={{ background: "linear-gradient(to bottom, #F2ECE7 50%, #151515 50%)" }}
      >
        <div className="group relative aspect-[16/10] overflow-hidden rounded-lg bg-smoke md:aspect-video">
          <Media project={project} pictureWord={t.picture} sizes="100vw" priority />
        </div>
      </div>

      <div className="bg-ink px-5 pb-24 text-warm md:px-[6vw] md:pb-36">
        <section className="pt-24 md:pt-40">
          <ScrollReveal>
            <h2 className={`${h3} md:max-w-[50%]`}>{project.statement}</h2>
            <p className={`${body} md:ml-[51.5%] md:mt-14`}>{project.description}</p>
          </ScrollReveal>
        </section>

        <section className="pt-24 md:pt-40">
          <ScrollReveal>
            <h3 className={h3}>{t.challenge}</h3>
            <p className={body}>{project.challenge}</p>
          </ScrollReveal>
        </section>

        {gallery.length >= 2 && (
          <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2">
            {[1, 2].map((i) => (
              <ScrollReveal key={i}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-smoke">
                  <Media project={project} pictureWord={t.picture} index={i} sizes="(max-width: 768px) 100vw, 44vw" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        )}

        <section className="pt-24 md:ml-[51.5%] md:pt-40">
          <ScrollReveal>
            <h3 className={h3}>{t.solution}</h3>
            <p className={body}>{project.solution}</p>
            <ul className="mt-6 max-w-[30rem] list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-warm/85 md:text-base">
              {project.solutionPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </ScrollReveal>
        </section>

        {gallery.length >= 3 && (
          <ScrollReveal className="mt-16 md:mt-24">
            <div className="relative aspect-[16/10] overflow-hidden rounded-lg bg-smoke">
              <Media project={project} pictureWord={t.picture} index={3} sizes="100vw" />
            </div>
          </ScrollReveal>
        )}

        <section className="pt-24 md:pt-40">
          <ScrollReveal>
            <h3 className={h3}>{t.impact}</h3>
            <p className={body}>{project.impact}</p>
          </ScrollReveal>
        </section>

        {(project.mobile || gallery.length >= 4) && (
          <div className="mt-16 grid gap-4 md:mt-24 md:grid-cols-2">
            {gallery.length >= 4 && (
              <ScrollReveal>
                <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-smoke">
                  <Media project={project} pictureWord={t.picture} index={4} sizes="(max-width: 768px) 100vw, 44vw" />
                </div>
              </ScrollReveal>
            )}
            {project.mobile && (
              <ScrollReveal>
                <div className="grid aspect-[4/3] place-items-center overflow-hidden rounded-lg bg-smoke">
                  <div className="relative h-[86%] aspect-[390/844] overflow-hidden rounded-[1.6rem] border-4 border-black shadow-2xl">
                    <Image
                      src={project.mobile}
                      alt={`${project.name} — ${t.onPhone}`}
                      fill
                      sizes="300px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </ScrollReveal>
            )}
            {gallery.length >= 6 &&
              [5, 6].map((i) => (
                <ScrollReveal key={i}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-lg bg-smoke">
                    <Media project={project} pictureWord={t.picture} index={i} sizes="(max-width: 768px) 100vw, 44vw" />
                  </div>
                </ScrollReveal>
              ))}
          </div>
        )}

        <div className="mt-20 flex flex-wrap items-center gap-2 md:ml-[51.5%] md:mt-28">
          {project.tags.map((t) => (
            <span key={t} className="rounded-full border hairline-light px-3 py-1 text-xs text-warm/80">
              {t}
            </span>
          ))}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="ml-2 text-sm underline underline-offset-4 hover:text-white"
            >
              {t.visit}
            </a>
          )}
        </div>

        <section className="mt-24 border-t hairline-light pt-6 md:mt-36">
          <h4 className="font-serif text-3xl italic tracking-[-0.02em] md:text-[40px]">
            {t.next}
          </h4>
          <Link
            href={href(lang, `/work/${next.slug}`)}
            data-cursor={t.nextCursor}
            className="group mt-8 grid gap-8 md:grid-cols-2"
          >
            <div>
              <div className="font-serif text-3xl leading-tight tracking-[-0.02em] md:text-[40px]">
                {next.name}
              </div>
              <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-warm/85">
                {next.description}
              </p>
            </div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-lg bg-smoke">
              <Media project={next} pictureWord={t.picture} sizes="(max-width: 768px) 100vw, 44vw" />
            </div>
          </Link>
        </section>
      </div>

      <section className="bg-warm px-5 py-24 text-ink md:px-[6vw] md:py-40">
        <h3 className="font-serif text-[11vw] leading-[1.05] tracking-[-0.02em] md:max-w-[85%] md:text-[104px]">
          {t.closing}{" "}
          <Link href={href(lang, "/contact")} className="underline decoration-1 underline-offset-[0.12em] hover:opacity-70">
            {t.talk}
          </Link>
        </h3>
      </section>
    </>
  );
}
