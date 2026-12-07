import type { Locale } from "@root/i18n-config";

type Localized = Record<Locale, string>;

export interface IExperience {
  company: string
  job: Localized
  date: Localized
  description: Localized
  skills: string[]
}

/** Work history, newest first. Source: LinkedIn profile (Dec 2026). */
export const experiences: IExperience[] = [
  {
    company: "Spin by OXXO",
    job: { "es-MX": "Senior Software Engineer",
      "en-US": "Senior Software Engineer" },
    date: { "es-MX": "Diciembre 2024 – Actual",
      "en-US": "December 2024 – Present" },
    description: {
      "es-MX": "Equipo mobile de Spin by OXXO, la billetera digital de FEMSA. Desarrollo apps con React Native aplicando BDD y TDD con pruebas E2E, manejo de estado con Zustand y TypeScript. Convierto requerimientos complejos en soluciones técnicas claras y arquitecturas escalables.",
      "en-US": "Mobile team at Spin by OXXO, FEMSA's digital wallet. I build React Native apps applying BDD and TDD with E2E testing, state management with Zustand and TypeScript. I turn complex requirements into clear technical solutions and scalable architectures."
    },
    skills: [ "React Native", "TypeScript", "Zustand", "Jest", "Testing Library", "E2E", "TDD / BDD" ]
  },
  {
    company: "Globant",
    job: { "es-MX": "Frontend Engineer",
      "en-US": "Frontend Engineer" },
    date: { "es-MX": "Febrero 2022 – Diciembre 2024",
      "en-US": "February 2022 – December 2024" },
    description: {
      "es-MX": "Desarrollo y análisis de soluciones frontend enfocadas en rendimiento y escalabilidad en proyectos de e-commerce, fintech y multiplataforma. Lideré iniciativas clave, guié al equipo en buenas prácticas y arquitecturas modernas, y mentoreé a otros desarrolladores.",
      "en-US": "Built and analyzed frontend solutions focused on performance and scalability across e-commerce, fintech and multiplatform projects. Led key initiatives, guided the team on best practices and modern architectures, and mentored other developers."
    },
    skills: [ "React Native", "React", "TypeScript", "Next.js", "Jest", "Testing Library" ]
  },
  {
    company: "Globant",
    job: { "es-MX": "Frontend Engineer · Tech Lead",
      "en-US": "Frontend Engineer · Tech Lead" },
    date: { "es-MX": "Noviembre 2021 – Febrero 2022",
      "en-US": "November 2021 – February 2022" },
    description: {
      "es-MX": "Convertí requerimientos funcionales y no funcionales en especificaciones técnicas, planeé y coordiné el trabajo con equipos multidisciplinarios usando metodologías ágiles, propuse la arquitectura del software y mentoreé al equipo.",
      "en-US": "Turned functional and non-functional requirements into technical specifications, planned and coordinated work with multidisciplinary teams using agile methods, proposed the software architecture and mentored the team."
    },
    skills: [ "React", "TypeScript", "Software architecture", "Agile", "Mentoring" ]
  },
  {
    company: "LearnAla",
    job: { "es-MX": "Senior Software Engineer · Technical Lead",
      "en-US": "Senior Software Engineer · Technical Lead" },
    date: { "es-MX": "Marzo 2020 – Diciembre 2021",
      "en-US": "March 2020 – December 2021" },
    description: {
      "es-MX": "Plataforma en producción para el control y la gestión escolar. Entré como Software Engineer y en 2021 pasé a liderar técnicamente el producto.",
      "en-US": "Production platform for school control and management. I joined as a Software Engineer and became the product's technical lead in 2021."
    },
    skills: [ "Python", "Django", "React", "AWS", "Jest", "Testing Library" ]
  },
  {
    company: "BD TravelSolution",
    job: { "es-MX": "Web Developer",
      "en-US": "Web Developer" },
    date: { "es-MX": "Marzo 2019 – Octubre 2020",
      "en-US": "March 2019 – October 2020" },
    description: {
      "es-MX": "Migré componentes de jQuery a React e implementé metodologías de CSS en motores de reservas para turismo.",
      "en-US": "Migrated jQuery components to React and introduced CSS methodologies in travel booking engines."
    },
    skills: [ "React", "JavaScript", "HTML", "CSS", "AWS" ]
  },
  {
    company: "Addonis Developer Solutions",
    job: { "es-MX": "Full Stack Developer",
      "en-US": "Full Stack Developer" },
    date: { "es-MX": "Agosto 2018 – Marzo 2019",
      "en-US": "August 2018 – March 2019" },
    description: {
      "es-MX": "Plataforma para vendedores de bienes raíces donde los clientes comparaban servicios y acumulaban puntos canjeables.",
      "en-US": "Platform for real estate sellers where clients compared services and earned redeemable points."
    },
    skills: [ "React", "JavaScript", "HTML", "CSS", "AWS" ]
  },
  {
    company: "Social Astronauts",
    job: { "es-MX": "Desarrollador web",
      "en-US": "Web Developer" },
    date: { "es-MX": "Julio 2017 – Agosto 2018",
      "en-US": "July 2017 – August 2018" },
    description: {
      "es-MX": "Desarrollo de sitios web.",
      "en-US": "Website development."
    },
    skills: [ "HTML", "CSS", "JavaScript" ]
  }
];

export interface IEducation {
  school: string
  degree: Localized
  years: string
}

export const education: IEducation[] = [
  {
    school: "Universidad Autónoma de Guadalajara",
    degree: { "es-MX": "Maestría en Ciencias de la Computación",
      "en-US": "Master of Computer Science" },
    years: "2022 – 2024"
  },
  {
    school: "Universidad Politécnica de Quintana Roo",
    degree: { "es-MX": "Ingeniería en Software",
      "en-US": "B.Eng. in Software Engineering" },
    years: "2015 – 2018"
  }
];

/** Course names stay in their original language. */
export const certifications: string[] = [
  "The Hard Parts of UI Development",
  "Enterprise UI Development: Testing",
  "Web App Testing",
  "Test Automation Foundations",
  "Master in ASP.NET Core"
];
