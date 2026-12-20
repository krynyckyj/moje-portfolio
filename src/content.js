// All bilingual copy lives here. Each entry has a `cs` and `en` value.
export const content = {
  nav: {
    work: { cs: 'Projekty', en: 'Work' },
    contact: { cs: 'Kontakt', en: 'Contact' },
    menuLabel: { cs: 'Navigace', en: 'Navigation' },
    skip: { cs: 'Přeskočit na obsah', en: 'Skip to content' },
  },
  hero: {
    wordmark: 'Krynyckyj',
    tagline: {
      cs: 'Dělám weby a',
      en: 'I build websites and',
    },
    // The last word links to the hardware lab.
    taglineLink: { cs: 'věci', en: 'stuff' },
    primary: { cs: 'Napiš mi', en: 'Say hi' },
  },
  projects: {
    heading: { cs: 'Projekty', en: 'Work' },
    items: [
      {
        title: 'Noizlee',
        year: '2026',
        href: 'https://noizlee.com',
        image: '/noizlee.webp',
        imageMobile: '/noizlee-mobile.webp',
        desc: {
          cs: 'Hra, kde hádáš písničky podle prvních vteřin.',
          en: 'Guess the song from its first few seconds.',
        },
        role: { cs: 'Design · vývoj · hosting', en: 'Design · build · hosting' },
      },
      {
        title: 'Kuchyně Srubař',
        year: '2025',
        href: 'https://www.kuchyne-srubar.cz/',
        desc: {
          cs: 'Web truhlářství. Technická stránka věci.',
          en: "A joinery's website. The technical side.",
        },
        role: { cs: 'Hosting · migrace · CMS · doména', en: 'Hosting · migration · CMS · domain' },
        // Its current look is not my design, so no big button: just the domain.
        quietLink: 'kuchyne-srubar.cz',
      },
    ],
    visit: { cs: 'Otevřít web', en: 'Visit site' },
    // Screen readers hear which site, not two identical "Visit site" links.
    visitLabel: { cs: 'Otevřít web {name}', en: 'Visit {name}' },
  },
  contact: {
    lead: { cs: 'Něco v plánu? Napiš.', en: 'Got something? Say hi.' },
    copied: { cs: 'Zkopírováno', en: 'Copied' },
    copyHint: { cs: 'Zkopírovat e-mail', en: 'Copy email' },
    form: {
      name: { cs: 'Jméno', en: 'Name' },
      email: { cs: 'E-mail', en: 'Email' },
      message: { cs: 'Zpráva', en: 'Message' },
      send: { cs: 'Odeslat', en: 'Send' },
      sending: { cs: 'Odesílám…', en: 'Sending…' },
      error: {
        cs: 'Neodešlo se to. Zkus to znovu, nebo napiš rovnou na e-mail.',
        en: "Didn't go through. Try again, or just email me.",
      },
      thankyou: { cs: 'Díky, dorazilo to', en: 'Thanks, got it' },
      thankyouSub: {
        cs: 'Brzo se ozvu.',
        en: "I'll get back to you soon.",
      },
    },
  },
  links: {
    emailAddress: 'maximkportfolio@gmail.com',
    linkedin: 'https://www.linkedin.com/in/maxim-krynyckyj/',
    github: 'https://github.com/krynyckyj',
    lab: 'https://lab.krynyckyj.dev',
  },
}
