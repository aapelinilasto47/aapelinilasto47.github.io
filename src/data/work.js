class WorkExperience {
  constructor(position, company, duration, description) {
    this.position = position;
    this.company = company;
    this.duration = duration;
    this.description = description;
  }
}

export const workExperience = [
  new WorkExperience(
    {
      en: "Software QA Trainee – AI-written Software",
      fi: "Software QA Trainee – tekoälyavusteinen ohjelmistokehitys",
    },
    "Flyto, Helsinki",
    "August 2026 - November 2026",
    {
      en: "Responsible for quality assurance, end-to-end test automation (Playwright, Vitest), and code auditing of AI-generated codebases (Claude Code). Focused on ensuring software reliability, security best practices (OWASP), and clean production readiness.",
      fi: "Vastasin tekoälyavusteisesti tuotettujen koodikantojen (Claude Code) laadunvarmistuksesta, E2E-testausautomaation kehittämisestä (Playwright, Vitest) sekä koodi- ja tietoturva-auditoinneista (OWASP) tuotantovalmiuden varmistamiseksi.",
    },
  ),

  new WorkExperience(
    {
      en: "Salesperson",
      fi: "Myyjä",
    },
    "Tokmanni Kerava",
    "12/2026–Present, 5–7/2026, 5–8/2025, 5–8/2024",
    {
      en: "Customer service at the register and store departments, inventory management, and maintaining store operations across multiple fixed-term contracts. Recognized as Customer Service Worker of the Month in June 2025 for dedication to high-quality customer service.",
      fi: "Asiakaspalvelu kassalla ja osastoilla, varastonhallinta sekä myymälän toimintojen ylläpito useissa määräaikaisissa työsuhteissa. Valittiin kuukauden asiakaspalvelijaksi kesäkuussa 2025 erinomaisesta asiakaspalvelusta.",
    },
  ),

  new WorkExperience(
    {
      en: "Digital Marketing Assistant",
      fi: "Digitaalisen markkinoinnin avustaja",
    },
    "Pinja's Photography",
    "August 2023 - April 2026",
    {
      en: "Worked remotely scheduling social media posts, creating visual content, and supporting online marketing operations. Built custom automation scripts to streamline repetitive workflows and improve productivity.",
      fi: "Työskentelin etänä sosiaalisen median julkaisujen aikataulutuksen, sisällöntuotannon ja digimarkkinoinnin parissa. Kehitin lisäksi automaatioskriptejä toistuvien työtehtävien tehostamiseksi.",
    },
  ),

  new WorkExperience(
    {
      en: "Civil Service Worker (IT Support & Operations)",
      fi: "Siviilipalvelushenkilö (IT-tuki ja yleiset tehtävät)",
    },
    "Pekka Halosen Akatemia, Tuusula",
    "March 2023 - December 2023",
    {
      en: "Assisted students and staff with daily operations and provided hands-on IT support by troubleshooting hardware and software issues across the campus.",
      fi: "Avustin opiskelijoita ja henkilökuntaa päivittäisissä toiminnoissa ja toimin IT-tukihenkilönä ratkoen laitteisto- ja ohjelmisto-ongelmia.",
    },
  ),

  new WorkExperience(
    {
      en: "Grocery Order Picker",
      fi: "Verkkokauppakeräilijä",
    },
    "Joblink Oy, Vantaa",
    "August 2022 - January 2023",
    {
      en: "Picked and packed online grocery orders with high accuracy and speed, developing strong organizational skills and attention to detail in a fast-paced environment.",
      fi: "Keräsin ja pakkasin verkkokauppatilauksia tarkasti ja ripeästi, kehittäen organisointitaitoja ja huolellisuutta kiireisessä ympäristössä.",
    },
  ),

  new WorkExperience(
    {
      en: "Salesperson (Summer Worker)",
      fi: "Myyjä (kesätyöntekijä)",
    },
    "Rusta Kerava",
    "April 2022 - August 2022",
    {
      en: "Assisted customers, managed store inventory, and maintained product displays in a fast-paced retail environment.",
      fi: "Palvelin asiakkaita, hallinnoin varastoa ja hoidin tuotteiden esillepanoa myymäläympäristössä.",
    },
  ),
];
