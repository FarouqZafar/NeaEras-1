import type { Dict } from "./en";

const fi: Dict = {
  meta: {
    title: "NeaEras – Rakennamme digitaalisia kokemuksia",
    description:
      "NeaEras on kahden hengen studio, joka rakentaa verkko-, mobiili- ja yritystason tuotteita.",
    ogLocale: "fi_FI",
  },
  // Tailwind size classes for the giant headings. Each language tunes these
  // so the longest word fits the screen.
  sizes: {
    hero: "text-[length:min(12.4vw,27.5svh)]",
    services: "text-[13.4vw] md:text-[13.9vw]",
    work: "text-[19vw] md:text-[17vw]",
    about: "text-[16vw] md:text-[15vw]",
    contact: "text-[18vw] md:text-[17vw]",
  },
  skip: "Siirry sisältöön",
  nav: {
    work: "Työmme",
    services: "Näin autamme",
    studio: "Studio",
    contact: "Ota yhteyttä",
    menu: "Valikko",
    close: "Sulje",
    main: "Päävalikko",
    home: "NeaEras – etusivu",
    language: "Kieli",
  },
  hero: {
    lines: ["Suunnittelemme ja", "rakennamme kestäviä", "digituotteita."],
    blurb:
      "Helsinkiläinen studio, joka rakentaa verkko-, mobiili- ja yritystason tuotteita tiimeille, joille jokainen yksityiskohta merkitsee.",
    ticker: [
      "Koska hidas sivusto on suljettu ovi.",
      "Koska asiakkaasi päättävät kolmessa sekunnissa.",
      "Koska hyvä työ ansaitsee tulla löydetyksi.",
    ],
  },
  statement: {
    q1: "Mikä sitten tekee digitaalisesta kokemuksesta hyvän?",
    q2: "Ja miten sellainen rakennetaan?",
    lead: "Olemme design- ja kehitysstudio, joka työskentelee kunnianhimoisten tiimien rinnalla brändin terävöittämiseksi, digituotteiden luomiseksi ja skaalautuvien ohjelmistojen julkaisemiseksi.",
    pillars: [
      {
        title: "Verkkosivustot ja alustat",
        description:
          "Saat nopeita ja erottuvia verkkokokemuksia, jotka tukevat liiketoimintaasi ja jäävät mieleen.",
      },
      {
        title: "Vahvempi brändi",
        description:
          "Saat visuaalisen identiteetin ja design-järjestelmän, jonka ihmiset tunnistavat ja johon he luottavat.",
      },
      {
        title: "Yritysjärjestelmät ja tekoäly",
        description:
          "Saat älykkäämpiä työkaluja ja skaalautuvia alustoja, jotka säästävät aikaa ja tukevat kasvua.",
      },
      {
        title: "Digitaaliset tuotteet",
        description:
          "Saat viimeisteltyjä verkko- ja mobiilisovelluksia, jotka ratkaisevat oikeita ongelmia ja skaalautuvat.",
      },
    ],
  },
  featured: {
    all: "Kaikki työt",
    view: "Katso",
    label: "Valikoidut työt",
  },
  pills: {
    label: "Asiakkaamme",
    text: "ravintoloita, kylpylöitä, perustajia ja instituutioita, jotka vievät asioita eteenpäin.",
  },
  servicesSection: {
    small: "Palvelumme luovat todellista vaikuttavuutta",
    big: ["Kaiken", "digin."],
    heading: "Palvelut",
    learnMore: "Lue lisää",
    projects: "Projektit",
    goToServices: "Siirry palveluihin",
  },
  facts: {
    about: "Meistä",
    aboutText:
      "NeaEras on kahden hengen studio, joka rakentaa verkko-, mobiili- ja yritystason tuotteita tiimeille, joille yksityiskohdat ovat tärkeitä.",
    numbers: "Lukuina",
    how: "Näin työskentelemme",
    people: "Kaksi ihmistä",
    aboutLink: "Lisää studiosta →",
  },
  cta: {
    title: "Valmis rakentamaan jotain, joka erottaa brändisi muista?",
    muted: "Rakennetaan se yhdessä.",
    text: "Uskomme yhteistyöhön ja olemme tarpeeksi pieni välittääksemme. Mikään toimeksianto ei ole liian pieni tai liian monimutkainen.",
    button: "Ota yhteyttä",
    emailLabel: "Lähetä sähköpostia NeaErasille",
    workLabel: "Katso projektimme",
  },
  footer: {
    location: "Helsinki, Suomi",
    country: "Suomi",
    remote: "Työskentelemme maailmanlaajuisesti — etänä.",
    credit: "Suunnittelu ja toteutus: NeaEras",
    stayTitle: "Pysy ajan tasalla",
    stayText:
      "Lähetämme satunnaisesti kuulumisia ja oivalluksia toteuttamistamme projekteista.",
    emailPlaceholder: "Sähköpostiosoite",
    subscribe: "Tilaa",
    subscribed: "Tilattu",
  },
  notFound: {
    text: "Tätä sivua ei löydy.",
    back: "Takaisin etusivulle →",
  },
  workPage: {
    metaTitle: "Työt – NeaEras",
    metaDescription: "Valikoituja projekteja NeaEras-studiolta.",
    title: "Työmme",
    label: "Valikoidut projektit",
    heading: "Katsaus valikoituihin asiakasprojekteihin ja studion töihin.",
    view: "Katso projekti",
    text: "brändejä, sovelluksia ja järjestelmiä, jotka olemme toteuttaneet. Avaa projekti ja lue lisää.",
    ctaLead: "Valmis ottamaan seuraavan askeleen liiketoiminnassasi?",
    ctaMuted: "Aloitetaan keskustelu.",
    ctaButton: "Ota yhteyttä",
  },
  project: {
    client: "Asiakas",
    scope: "Laajuus",
    year: "Vuosi",
    challenge: "Haaste",
    solution: "Ratkaisu",
    impact: "Vaikutus",
    next: "Seuraava projekti",
    nextLabel: "Seuraava projekti",
    nextCursor: "Seuraava",
    visit: "Käy sivustolla →",
    closing: "Haluatko rakentaa jotain vastaavaa?",
    talk: "Jutellaan.",
    onPhone: "puhelimessa",
    picture: "kuva",
  },
  about: {
    metaTitle: "Studio – NeaEras",
    title: "Studio",
    label: "Meistä",
    text: "pieni helsinkiläinen studio kunnianhimoiseen työhön.",
    who: "Keitä olemme",
    whoLead:
      "NeaEras on kahden hengen studio Helsingissä. Rakennamme verkkosivustoja, mobiilisovelluksia, brändi-identiteettejä ja sisäisiä järjestelmiä – yhden sivun markkinointisivustoista 80+ yliopistoportaaliin.",
    whoText:
      "Tartumme töihin, joissa design ja tekniikka ovat yhtä ja samaa keskustelua. Toinen meistä kirjoittaa koodin, toinen muotoilee, miltä lopputulos näyttää ja tuntuu. Ei luovutuksia tiimiltä toiselle. Ei väliportaita.",
    numbers: "Lukuina",
    team: "Tiimi",
    tools: "Työkalut, joihin tartumme",
    // Same order as the tool groups in the About page.
    groups: ["Frontend", "Mobiili", "Backend", "Yritysjärjestelmät ja tekoäly", "Työkalut"],
  },
  contact: {
    metaTitle: "Yhteystiedot – NeaEras",
    metaDescription: "Aloita projekti NeaErasin kanssa.",
    title: "Sano hei",
    label: "Aloita projekti",
    text: "kerro, mitä olet rakentamassa ja milloin sen pitää olla valmista.",
    email: "Sähköposti",
    studio: "Studio",
    location: "Helsinki, Suomi",
    remote: "Teemme töitä ympäri maailman – ensisijaisesti etänä.",
    takeOn: "Mitä teemme",
    takeOnList: [
      "Markkinointi- ja brändisivustot",
      "Mobiilisovellukset (iOS / Android)",
      "Visuaaliset identiteetit",
      "Yritysalustat ja tekoälytyökalut",
    ],
  },
  form: {
    name: "Nimi",
    namePlaceholder: "Nimesi",
    email: "Sähköposti",
    emailPlaceholder: "sinä@domain.fi",
    scope: "Palvelu",
    scopes: ["Verkkosivusto", "Mobiilisovellus", "Brändi", "Yritysjärjestelmä"],
    budget: "Budjetti",
    message: "Kerro projektista",
    messagePlaceholder: "Mitä olet rakentamassa, ja milloin sen pitää olla valmista?",
    send: "Lähetä yhteydenotto →",
    sending: "Lähetetään…",
    opening: "Avataan sähköpostiohjelmaasi…",
    subject: "NeaEras – uusi yhteydenotto, lähettäjä",
  },
  service: {
    service: "Palvelu",
    get: "Mitä saat",
    fit: "Sopii sinulle, kun",
    end: "Lopputulos",
    how: "Näin työskentelemme",
    questions: "Kysymyksiä",
    next: "Seuraava palvelu",
  },
};

export default fi;
