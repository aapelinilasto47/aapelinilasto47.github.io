class Course {
  constructor(title, grade, studyPoints, description, year, place) {
    this.title = title;
    this.grade = grade;
    this.studyPoints = studyPoints;
    this.description = description;
    this.year = year;
    this.place = place;
  }
}

const courses = [
  new Course(
    {
      en: "Bachelor of Business Administration (BBA), Business Information Technology",
      fi: "Tradenomi (AMK), Tietojenkäsittely (digitaalisten palveluiden kehittäminen)",
    },
    "GPA 4.41 / 5",
    "213 ECTS",
    {
      en: "Graduated in December 2026 (213 / 210 ECTS). Specialized in Developing Digital Services with a strong focus on software quality assurance, test automation, full-stack web development, information security, and service design.",
      fi: "Valmistuin IT-tradenomiksi 4.12.2026 (213 / 210 op). Suuntautumiseni oli digitaalisten palveluiden kehittäminen, ja opintoni painottuivat ohjelmistojen laadunvarmistukseen, testausautomaatioon, full-stack-kehitykseen, tietoturvaan sekä palvelumuotoiluun.",
    },
    2026,
    "Laurea University of Applied Sciences",
  ),
  new Course(
    {
      en: "Bachelor's Thesis: Quality Assurance and Testing Architecture for AI-Assisted Software Development",
      fi: "Opinnäytetyö: Tekoälyavusteisen ohjelmistokehityksen laadunvarmistus ja testausarkkitehtuuri",
    },
    "5 / 5",
    "15 ECTS",
    {
      en: "Designed and implemented a quality assurance and E2E testing architecture (Playwright) alongside code auditing practices for an AI-assisted brownfield web service.",
      fi: "Suunnittelin ja toteutin laadunvarmistus- ja E2E-testausarkkitehtuurin (Playwright) sekä koodiauditoinnin käytännöt tekoälyavusteisesti kehitettävään brownfield-verkkopalveluun.",
    },
    2026,
    "Laurea University of Applied Sciences",
  ),
  new Course(
    {
      en: "Testing, Quality Assurance & Software Engineering Studies",
      fi: "Testaus, laadunvarmistus ja ohjelmistokehitys (keskeiset opinnot)",
    },
    "4–5 / 5",
    "70+ ECTS",
    {
      en: "Completed the 15 ECTS Testing & QA module with straight 5s: Fundamentals of Software Testing (5), Functional Software Testing (5), and Robotic Process Automation / RPA (5). Other key studies include Full Stack Web Development (4), JavaScript Web Applications (4), Python OOP (4), Software Design Process (5), Databases & SQL (5), Data Networks & Security (5), Service Design (5), and Information Security (4).",
      fi: "Suoritin Testaus ja laadunvarmistus -kokonaisuuden (15 op) pelkillä vitosilla: Ohjelmistotestauksen perusteet (5), Ohjelmistojen toiminnallinen testaus (5) ja Ohjelmistorobotiikka / RPA (5). Muita keskeisiä opintoja: Full Stack -sovelluskehitys (4), Web-sovellusten kehittäminen JavaScriptillä (4), Oliopohjainen Python (4), Ohjelmistotuotteen suunnitteluprosessi (5), Tiedonhallinta ja tietokannat (5), Tietoverkot ja tietoturva (5), Service Design (5) sekä Tietoturvan perusteet (4).",
    },
    2026,
    "Laurea University of Applied Sciences",
  ),
];

export { courses };
