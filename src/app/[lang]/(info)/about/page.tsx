import { ArrowRight, FileText, Languages, MapPin } from "lucide-react";
import { Metadata } from "next";
import Link from "next/link";

import SkillsIcon from "@components/dataDisplay/SkillsIcon";
import Timeline from "@components/dataDisplay/Timeline";
import { JsonLd } from "@components/SEO";
import { CardProject } from "@components/Surfaces";
import PageLayout from "@components/Surfaces/PageLayout";
import Section from "@components/Surfaces/Section";
import { Button } from "@components/ui/button";
import { certifications, education, experiences } from "@lib/data";
import { getPublishedPosts } from "@lib/mdx";
import { PROJECTS } from "@lib/projects";
import { AUTHOR_NAME, localeAlternates, SITE_URL } from "@lib/site";
import { isSkillIcon, skillLabel, SKILL_GROUPS } from "@lib/skills";
import { CV_URL, SOCIALS } from "@lib/socials";
import { formatDate } from "@lib/utils";
import { getDictionary } from "@root/get-dictionary";
import { Locale } from "@root/i18n-config";

interface Props {
  params: Promise<{ lang: Locale }>
}

/** Latest posts listed under "What I write". */
const LATEST_POSTS = 3;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const { about } = await getDictionary(lang);

  return {
    alternates: localeAlternates(lang, "/about"),
    title: `${about.title} | Monster Codes`,
    description: about.description,
    openGraph: {
      title: `${about.title} | Monster Codes`,
      description: about.description,
      type: "profile"
    }
  };
}

/** One-page résumé for recruiters: who I am, contact, experience, skills, projects and writing. */
export default async function AboutPage({ params }: Props) {
  const { lang } = await params;
  const [ dictionary, posts ] = await Promise.all([ getDictionary(lang), getPublishedPosts(lang) ]);
  const t = dictionary.about;
  const featured = PROJECTS.filter((project) => project.featured);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: AUTHOR_NAME,
    jobTitle: experiences[0]?.job[lang],
    worksFor: experiences[0] && { "@type": "Organization",
      name: experiences[0].company },
    url: `${SITE_URL}/${lang}/about`,
    email: "mailto:jglez.dev@gmail.com",
    address: { "@type": "PostalAddress",
      addressLocality: "Cancún",
      addressRegion: "Quintana Roo",
      addressCountry: "MX" },
    alumniOf: education.map((item) => ({ "@type": "CollegeOrUniversity",
      name: item.school })),
    knowsLanguage: [ "es", "en" ],
    knowsAbout: SKILL_GROUPS.flatMap(({ skills }) => skills),
    sameAs: SOCIALS.map(({ href }) => href)
  };
  const latestPosts = posts.slice(0, LATEST_POSTS);

  const header = (
    <div className="mt-3">
      {/* Printed CV heading: name and current role instead of "About me". */}
      <p className="m-0 hidden text-2xl font-bold text-foreground print:block">{AUTHOR_NAME}</p>
      <p className="m-0 hidden text-base font-semibold text-primary print:block">{experiences[0]?.job[lang]}</p>
      <p className="m-0 text-lg text-muted-foreground print:hidden">
        {dictionary.introduction.title} · <span className="text-cosmic font-semibold">{dictionary.introduction.subtitle.trim()}</span>
      </p>
      <ul className="m-0 mt-3 flex list-none flex-wrap gap-x-5 gap-y-1 p-0 text-sm text-muted-foreground">
        <li className="flex items-center gap-1.5"><MapPin aria-hidden="true" className="h-4 w-4 text-primary" />{t.location}</li>
        <li className="flex items-center gap-1.5">
          <Languages aria-hidden="true" className="h-4 w-4 text-primary" />
          <span className="sr-only">{t.languages}: </span>{t.languagesText}
        </li>
      </ul>
      {/* Printed CV: plain contact line instead of the buttons. */}
      <p className="m-0 mt-2 hidden text-sm print:block">
        jglez.dev@gmail.com · {SOCIALS.map(({ href }) => href.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")).join(" · ")} · monstercodes.dev
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-2 print:hidden" aria-label={t.contact}>
        <Button asChild>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer">
            <FileText aria-hidden="true" />
            {t.downloadCv}
          </a>
        </Button>
        {SOCIALS.map(({ label, href, Icon }) => (
          <Button key={label} asChild variant="outline">
            <a href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" />
              {label}
            </a>
          </Button>
        ))}
      </div>
    </div>
  );

  return (
    <>
      <JsonLd data={person} />
      <PageLayout
        title={t.title}
        hideTitleInPrint
        meta={header}
        breadcrumbItems={[ { label: t.title,
          href: `/${lang}/about` } ]}
      >
        <Section id="summary" title={t.summary} className="pt-6">
          <p className="m-0 max-w-3xl font-roboto text-lg leading-relaxed print:text-sm text-muted-foreground">{t.summaryText}</p>
        </Section>

        <Section id="experience" title={t.experience}>
          <Timeline
            experiences={experiences.map((item) => ({ title: item.company,
              job: item.job[lang],
              date: item.date[lang],
              description: item.description[lang],
              skills: item.skills }))}
          />
        </Section>

        <Section id="skills" title={t.skills}>
          {/* Printed CV: one line per group instead of the logo cards. */}
          <dl className="m-0 hidden space-y-1 text-sm print:block">
            {SKILL_GROUPS.map(({ group, skills }) => (
              <div key={group} className="flex gap-2">
                <dt className="w-28 shrink-0 font-semibold text-foreground">{t.groups[group]}</dt>
                <dd className="m-0 text-muted-foreground">{skills.map(skillLabel).join(", ")}</dd>
              </div>
            ))}
          </dl>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 print:hidden">
            {SKILL_GROUPS.map(({ group, skills }) => (
              <div key={group} className="rounded-xl border border-border bg-card p-5">
                <h3 className="m-0 text-sm font-semibold uppercase tracking-wider text-muted-foreground">{t.groups[group]}</h3>
                <ul className="m-0 mt-3 flex list-none flex-wrap gap-2 p-0">
                  {skills.map((skill) => (
                    <li key={skill} className="rounded-lg border border-border bg-background">
                      {isSkillIcon(skill)
                        ? <SkillsIcon icon={skill} direction="horizontal" size={20} />
                        : <span className="flex items-center px-3 py-2 text-sm font-medium">{skill}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <div className="grid gap-x-12 md:grid-cols-2 print:!grid-cols-2">
          <Section id="education" title={t.education} className="py-8">
            <ul className="m-0 list-none space-y-4 p-0">
              {education.map((item) => (
                <li key={item.school}>
                  <p className="m-0 font-semibold text-foreground">{item.degree[lang]}</p>
                  <p className="m-0 text-sm text-muted-foreground">{item.school} · {item.years}</p>
                </li>
              ))}
            </ul>
          </Section>
          <Section id="certifications" title={t.certifications} className="py-8">
            <ul className="m-0 list-disc space-y-1.5 pl-5 font-roboto text-muted-foreground marker:text-primary">
              {certifications.map((name) => <li key={name}>{name}</li>)}
            </ul>
          </Section>
        </div>

        <Section id="projects" title={t.projects} action={{ href: `/${lang}/projects`,
          label: t.allProjects }}>
          {/* Printed CV: a compact list; the cards stay on screen. */}
          <ul className="m-0 hidden list-none space-y-3 p-0 text-sm print:block">
            {featured.map((project) => (
              <li key={project.title}>
                <p className="m-0 font-semibold text-foreground">
                  {project.title}
                  <span className="font-normal text-muted-foreground"> · {(project.href ?? project.repoUrl ?? "").replace(/^https:\/\/(www\.)?/, "")}</span>
                </p>
                <p className="m-0 text-muted-foreground">{project.description[lang]}</p>
                <p className="m-0 text-xs text-muted-foreground">{project.technologies.join(" · ")}</p>
              </li>
            ))}
          </ul>
          <div className="grid gap-6 md:grid-cols-2 print:hidden">
            {featured.map((project) => (
              <div key={project.title}>
                <CardProject
                  title={project.title}
                  description={project.description[lang]}
                  href={project.href}
                  repoUrl={project.repoUrl}
                  isOnline={Boolean(project.href)}
                  technologies={project.technologies}
                  icon={project.icon}
                  labels={dictionary.projects.card}
                />
              </div>
            ))}
          </div>
        </Section>

        {latestPosts.length > 0 && (
          <Section id="writing" title={t.writing} className="print:hidden">
            <p className="m-0 font-roboto text-muted-foreground">{t.writingDescription}</p>
            <ul className="m-0 mt-4 list-none divide-y divide-border p-0">
              {latestPosts.map((post) => (
                <li key={post.slug} className="py-4">
                  <time dateTime={post.date} className="text-xs text-muted-foreground">
                    {formatDate(post.date, lang, { year: "numeric",
                      month: "short",
                      day: "numeric" })}
                  </time>
                  <Link
                    href={`/${lang}/posts/${post.slug}`}
                    className="mt-1 block rounded-sm text-lg font-semibold leading-snug text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {post.title}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`/${lang}/posts`}
              className="mt-2 inline-flex items-center gap-2 rounded-sm text-sm font-medium text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              {t.allPosts}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </Section>
        )}
      </PageLayout>
    </>
  );
}
