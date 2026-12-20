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
      cs: 'Navrhuji a programuji weby a webové aplikace, od prvního návrhu po spuštění.',
      en: 'I design and build websites and web apps, from first sketch to launch.',
    },
    primary: { cs: 'Napište mi', en: 'Get in touch' },
  },
  projects: {
    heading: { cs: 'Vybrané projekty', en: 'Selected work' },
    items: [
      {
        title: 'Noizlee',
        year: '2026',
        href: 'https://noizlee.com',
        image: '/noizlee.webp',
        imageMobile: '/noizlee-mobile.webp',
        desc: {
          cs: 'Hudební hra: poznej písničku podle prvních vteřin. Denní výzva i párty s kamarády.',
          en: 'A music game: name the song from its first seconds. A daily challenge and parties with friends.',
        },
        role: { cs: 'Design · vývoj · provoz', en: 'Design · build · running it' },
      },
      {
        title: 'Kuchyně Srubař',
        year: '2025',
        href: 'https://www.kuchyne-srubar.cz/',
        desc: {
          cs: 'Technické zázemí webu truhlářství, od hostingu po doménu.',
          en: 'The technical side of a joinery website, from hosting to domain.',
        },
        role: { cs: 'Hosting · migrace · CMS · doména', en: 'Hosting · migration · CMS · domain' },
      },
    ],
    visit: { cs: 'Otevřít web', en: 'Visit site' },
  },
  contact: {
    lead: { cs: 'Máte projekt? Napište mi.', en: 'Have a project? Get in touch.' },
    copied: { cs: 'Zkopírováno', en: 'Copied' },
    copyHint: { cs: 'Kliknutím zkopírujete', en: 'Click to copy' },
    form: {
      name: { cs: 'Jméno', en: 'Name' },
      email: { cs: 'E-mail', en: 'Email' },
      message: { cs: 'Zpráva', en: 'Message' },
      send: { cs: 'Odeslat zprávu', en: 'Send message' },
      sending: { cs: 'Odesílám…', en: 'Sending…' },
      error: {
        cs: 'Zprávu se nepodařilo odeslat. Zkuste to znovu, nebo napište přímo na e-mail.',
        en: "The message didn't go through. Try again, or email me directly.",
      },
      thankyou: { cs: 'Díky, zpráva dorazila', en: 'Thanks, your message arrived' },
      thankyouSub: {
        cs: 'Ozvu se vám co nejdřív.',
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
