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
        year: { cs: '2026', en: '2026' },
        href: 'https://noizlee.com',
        external: true,
        // Screenshot in the visitor's language where the site has one.
        image: { cs: '/noizlee-cs.webp', en: '/noizlee-en.webp' },
        desc: {
          cs: 'Hra, kde hádáš písničky podle prvních vteřin.',
          en: 'Guess the song from its first few seconds.',
        },
        note: {
          cs: 'Navrhl jsem ji, postavil a provozuju.',
          en: 'Designed it, built it, keep it running.',
        },
      },
      {
        title: 'Kuchyně Srubař',
        year: { cs: '2025', en: '2025' },
        href: 'https://www.kuchyne-srubar.cz/',
        external: true,
        image: { cs: '/srubar.webp', en: '/srubar.webp' }, // Czech-only site
        desc: { cs: 'Web truhlářství.', en: "A joinery's website." },
        // Its current look is not my design; say so plainly.
        note: {
          cs: 'Design není můj. Přestěhoval jsem web na nový hosting a starám se o CMS a doménu.',
          en: 'Not my design. I moved it to new hosting and look after the CMS and domain.',
        },
      },
    ],
    newTab: { cs: '(otevře se v nové kartě)', en: '(opens in a new tab)' },
  },
  contact: {
    lead: { cs: 'Něco v plánu? Napiš.', en: 'Got something? Say hi.' },
    copied: { cs: 'Zkopírováno', en: 'Copied' },
    copyAction: { cs: 'Kopírovat e-mail', en: 'Copy email' },
    copyError: { cs: 'Kopírování se nezdařilo', en: 'Copy failed' },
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
    emailAddress: 'maxim@krynyckyj.dev',
    linkedin: 'https://www.linkedin.com/in/maxim-krynyckyj/',
    github: 'https://github.com/krynyckyj',
    lab: 'https://lab.krynyckyj.dev',
  },
}
