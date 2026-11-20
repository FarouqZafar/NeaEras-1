import type { Dict } from "./en";

const tr: Dict = {
  meta: {
    title: "NeaEras — Dijital deneyimler üretiyoruz",
    description:
      "NeaEras; web, mobil ve kurumsal ürünler geliştiren iki kişilik bir stüdyodur.",
    ogLocale: "tr_TR",
  },
  // Tailwind size classes for the giant headings. Each language tunes these
  // so the longest word fits the screen.
  sizes: {
    hero: "text-[length:min(13.3vw,27.5svh)]",
    services: "text-[13.4vw] md:text-[13.9vw]",
    work: "text-[19vw] md:text-[17vw]",
    about: "text-[16vw] md:text-[15vw]",
    contact: "text-[18vw] md:text-[17vw]",
  },
  skip: "İçeriğe geç",
  nav: {
    work: "İşlerimiz",
    services: "Hizmetlerimiz",
    studio: "Stüdyo",
    contact: "Bize ulaşın",
    menu: "Menü",
    close: "Kapat",
    main: "Ana menü",
    home: "NeaEras — ana sayfa",
    language: "Dil",
  },
  hero: {
    lines: ["Dijital", "deneyimler", "üretiyoruz"],
    ticker: [
      "Çünkü yavaş bir web sitesi, kapalı bir kapıdır.",
      "Çünkü müşterileriniz üç saniyede karar verir.",
      "Çünkü iyi iş, bulunmayı hak eder.",
    ],
  },
  statement: {
    q1: "Peki bir dijital deneyimi iyi yapan nedir?",
    q2: "Ve biz bunu nasıl inşa ediyoruz?",
    lead: "İşte bu soruları yanıtlayan işlerimizden bazıları:",
  },
  featured: {
    all: "Tüm projeleri görün →",
    view: "İncele",
    label: "Seçilmiş işler",
  },
  pills: {
    label: "Müşterilerimiz",
    text: "yol kat eden restoranlar, spalar, girişimciler ve kurumlar.",
  },
  servicesSection: {
    small: "Tek bir küçük stüdyoda",
    big: ["Dijital", "her şey."],
    heading: "Hizmetler",
    learnMore: "Daha fazlası",
    projects: "Projeler",
  },
  facts: {
    about: "Hakkımızda",
    aboutText:
      "NeaEras, ayrıntılara önem veren ekipler için web, mobil ve kurumsal ürünler geliştiren iki kişilik bir stüdyodur.",
    numbers: "Rakamlarla",
    how: "Nasıl çalışıyoruz",
    people: "İki kişi",
    aboutLink: "Stüdyo hakkında →",
  },
  cta: {
    title: "Dijital bir projeye başlamak mı istiyorsunuz?",
    text: "İş birliğine büyük önem veriyoruz; her işle yakından ilgilenecek kadar da küçüğüz. Hiçbir iş bizim için fazla küçük ya da fazla karmaşık değil.",
    button: "Bize ulaşın →",
    emailLabel: "NeaEras'a e-posta gönderin",
    workLabel: "Projelerimizi görün",
  },
  footer: {
    location: "Helsinki, Finlandiya",
    credit: "Tasarım ve geliştirme: NeaEras",
  },
  notFound: {
    text: "Bu sayfa burada değil.",
    back: "Ana sayfaya dönün →",
  },
  workPage: {
    metaTitle: "İşlerimiz — NeaEras",
    metaDescription: "NeaEras stüdyosundan seçilmiş projeler.",
    title: "İşlerimiz",
    label: "Seçilmiş projeler",
    heading: "Gurur duyduğumuz birkaç proje",
    view: "Projeyi inceleyin",
    text: "hayata geçirdiğimiz markalar, uygulamalar ve sistemler. Ayrıntıları okumak için dilediğiniz projeyi açın.",
  },
  project: {
    client: "Müşteri",
    scope: "Kapsam",
    year: "Yıl",
    challenge: "Zorluk",
    solution: "Çözüm",
    impact: "Sonuç",
    next: "Sonraki Proje",
    nextLabel: "Sonraki proje",
    nextCursor: "Sonraki",
    visit: "Yayındaki siteyi ziyaret edin →",
    closing: "Siz de böyle bir şey mi yapmak istiyorsunuz?",
    talk: "Konuşalım.",
    onPhone: "telefonda",
    picture: "görsel",
  },
  about: {
    metaTitle: "Hakkımızda — NeaEras",
    title: "Stüdyo",
    label: "Hakkımızda",
    text: "iddialı işler için Helsinki merkezli küçük bir stüdyo.",
    who: "Biz kimiz",
    whoLead:
      "NeaEras, Helsinki merkezli iki kişilik bir stüdyodur. Web siteleri, mobil uygulamalar, marka kimlikleri ve kurum içi sistemler geliştiriyoruz — tek sayfalık tanıtım sitelerinden 80+ üniversite portalına kadar.",
    whoText:
      "Tasarımın ve mühendisliğin aynı masada konuşulduğu işleri üstleniyoruz. Birimiz kodu yazıyor, diğerimiz işin nasıl görüneceğini ve nasıl hissettireceğini şekillendiriyor. Elden ele devir yok. Aracı katman yok.",
    numbers: "Rakamlarla",
    team: "Ekip",
    tools: "Kullandığımız araçlar",
    // Same order as the tool groups in the About page.
    groups: ["Frontend", "Mobil", "Backend", "Kurumsal ve Yapay Zekâ", "Araçlar"],
  },
  contact: {
    metaTitle: "İletişim — NeaEras",
    metaDescription: "NeaEras ile bir projeye başlayın.",
    title: "Merhaba",
    label: "Bir projeye başlayın",
    text: "ne geliştirdiğinizi ve ne zaman yayında olması gerektiğini bize anlatın.",
    email: "E-posta",
    studio: "Stüdyo",
    location: "Helsinki, Finlandiya",
    remote: "Dünyanın her yeriyle çalışıyoruz — önceliğimiz uzaktan çalışma.",
    takeOn: "Üstlendiğimiz işler",
    takeOnList: [
      "Tanıtım ve marka siteleri",
      "Mobil uygulamalar (iOS / Android)",
      "Görsel kimlik sistemleri",
      "Kurumsal platformlar ve yapay zekâ araçları",
    ],
  },
  form: {
    name: "Ad",
    namePlaceholder: "Adınız",
    email: "E-posta",
    emailPlaceholder: "siz@domain.com",
    scope: "Kapsam",
    scopes: ["Web Sitesi", "Mobil Uygulama", "Marka", "Kurumsal Sistem"],
    budget: "Bütçe",
    message: "Bize projenizi anlatın",
    messagePlaceholder:
      "Ne geliştiriyorsunuz ve ne zaman yayında olması gerekiyor?",
    send: "Talebi gönderin →",
    sending: "Gönderiliyor…",
    opening: "E-posta uygulamanız açılıyor…",
    subject: "NeaEras — yeni talep, gönderen:",
  },
  service: {
    service: "Hizmet",
    get: "Neler alırsınız",
    fit: "Kimler için uygun",
    end: "İşin sonunda",
    how: "Nasıl çalışıyoruz",
    questions: "Sorular",
    next: "Sonraki hizmet",
  },
};

export default tr;
