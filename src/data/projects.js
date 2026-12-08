class Project {
  constructor(title, technologies, description, link) {
    this.title = title;
    this.technologies = technologies;
    this.description = description;
    this.link = link;
  }
}

export const projects = [
  new Project(
    "Tournament Prediction Web App (MM-veikkaus)",
    "TypeScript, React, Next.js, Tailwind CSS, MongoDB Atlas, Google OAuth 2.0, Playwright, GitHub Actions, Vercel",
    {
      en: "A full-stack web application for tournament predictions featuring Google OAuth 2.0 authentication, MongoDB Atlas storage, and automated match result updates via Playwright and GitHub Actions.",
      fi: "Full-stack-verkkosovellus kisaveikkauksiin. Sisältää Google OAuth 2.0 -kirjautumisen, MongoDB Atlas -tietokannan sekä automaattiset ottelutulosten päivitykset Playwrightilla ja GitHub Actionsilla.",
    },
    "https://github.com/aapelinilasto47/mm-veikkaus",
  ),

  new Project(
    "Technical Assignment Demo (Kotova)",
    "TypeScript, React, Next.js",
    {
      en: "A custom web application demo built as a technical assignment for a job application, focusing on clean UI implementation, TypeScript structure, and reliable functionality.",
      fi: "Työhakemuksen ennakkotehtävänä toteutettu verkkosovellusdemo, jossa painotin siistiä käyttöliittymää, selkeää TypeScript-rakennetta ja luotettavaa toimintaa.",
    },
    "https://github.com/aapelinilasto47/Kotova-demo",
  ),

  new Project(
    "Browser & Workflow Automation (RPA)",
    "Python, Playwright, Robocorp",
    {
      en: "A team automation project built with Python, Playwright, and Robocorp to automate multi-step browser workflows. I took lead responsibility for code quality, structure, and core automation logic.",
      fi: "Pythonilla, Playwrightilla ja Robocorpilla toteutettu selainautomaation tiimiprojekti. Vastasin projektissa erityisesti koodin laadusta, rakenteesta sekä keskeisestä automaatiologiikasta.",
    },
    "https://github.com/aapelinilasto47/RPA-Python-2",
  ),

  new Project(
    "Django REST API Backend",
    "Python, Django, Django REST Framework, PostgreSQL, Postman",
    {
      en: "A RESTful backend API built with Django and PostgreSQL, featuring structured endpoints, data validation, and API testing with Postman.",
      fi: "Djangolla ja PostgreSQL-tietokannalla toteutettu REST-rajapinta, joka sisältää tietojen validoinnin sekä rajapintatestauksen Postmanilla.",
    },
    "https://github.com/aapelinilasto47/djangoprojekti",
  ),
];
