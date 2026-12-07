import { Metadata } from "next";

import { CardProject } from "@components/Surfaces";
import PageLayout from "@components/Surfaces/PageLayout";
import { PROJECTS } from "@lib/projects";
import { localeAlternates } from "@lib/site";
import { getDictionary } from "@root/get-dictionary";
import { Locale } from "@root/i18n-config";

export type PageProps = {
  params: Promise<{
    lang: Locale
  }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
    
  return {
    alternates: localeAlternates(lang, "/projects"),
    title: `${dictionary.nav.project} | Monster Codes`,
    description: `${dictionary.nav.project} - Monster Codes`,
  };
}

export default async function Page({ params }: PageProps) {
  const { lang } = await params;
  const dictionary = await getDictionary(lang);
  const title = dictionary.nav.project;

  return (
    <PageLayout
      title={title}
      breadcrumbItems={[ { label: title,
        href: `/${lang}/projects` } ]}
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {PROJECTS.map((project) => (
          <div key={project.title} className="mb-2">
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
    </PageLayout>
  );
}
