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
    lines: ["Tasarım ve kodla", "kalıcı dijital", "ürünler üretiyoruz."],
    blurb:
      "Ayrıntılara önem veren ekipler için web, mobil ve kurumsal ürünler geliştiren Helsinki merkezli bir stüdyo.",
    ticker: [
      "Çünkü yavaş bir web sitesi, kapalı bir kapıdır.",
      "Çünkü müşterileriniz üç saniyede karar verir.",
      "Çünkü iyi iş, bulunmayı hak eder.",
    ],
  },
  statement: {
    q1: "Peki bir dijital deneyimi iyi yapan nedir?",
    q2: "Ve biz bunu nasıl inşa ediyoruz?",
    lead: "Markalarını netleştirmek, dijital ürünler tasarlamak ve ölçeklenebilir yazılımlar geliştirmek için iddialı ekiplerle yakından çalışan bir tasarım ve mühendislik stüdyosuyuz.",
    pillars: [
      {
        title: "Web Siteleri ve Platformlar",
        description:
          "Ziyaretçileri etkileyen ve markanızı öne çıkaran hızlı, özgün web deneyimleri kazanırsınız.",
      },
      {
        title: "Daha Güçlü Bir Marka",
        description:
          "İnsanların tanıdığı, güvendiği ve tercih ettiği bir görsel kimlik ve tasarım sistemi elde edersiniz.",
      },
      {
        title: "Kurumsal Sistemler ve Yapay Zekâ",
        description:
          "Zaman kazandıran ve ölçülebilir büyüme sağlayan daha akıllı sistemler ve platformlar kazanırsınız.",
      },
      {
        title: "Dijital Ürünler Geliştirin",
        description:
          "Gerçek sorunları çözen, hızla yayına alınan ve işinizle büyüyen web ve mobil uygulamalar elde edersiniz.",
      },
    ],
  },
  featured: {
    all: "Tüm işler",
    view: "İncele",
    label: "Seçilmiş işler",
  },
  pills: {
    label: "Müşterilerimiz",
    text: "yol kat eden restoranlar, spalar, girişimciler ve kurumlar.",
  },
  servicesSection: {
    small: "Hizmetlerimiz gerçek etki yaratır",
    big: ["Dijital", "her şey."],
    heading: "Hizmetler",
    learnMore: "Daha fazlası",
    projects: "Projeler",
    goToServices: "Hizmetlere göz atın",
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
    title: "Markanızı öne çıkaran bir şey inşa etmeye hazır mısınız?",
    muted: "Birlikte hayata geçirelim.",
    text: "İş birliğine büyük önem veriyoruz; her işle yakından ilgilenecek kadar da küçüğüz. Hiçbir iş bizim için fazla küçük ya da fazla karmaşık değil.",
    button: "İletişim",
    emailLabel: "NeaEras'a e-posta gönderin",
    workLabel: "Projelerimizi görün",
  },
  footer: {
    location: "Helsinki, Finlandiya",
    country: "Finlandiya",
    remote: "Dünyanın her yeriyle — uzaktan çalışıyoruz.",
    credit: "Tasarım ve geliştirme: NeaEras",
    stayTitle: "Güncel kalın",
    stayText:
      "Tamamladığımız işlerden içgörüler ve zaman zaman güncellemeler paylaşıyoruz.",
    emailPlaceholder: "E-posta adresi",
    subscribe: "Abone ol",
    subscribed: "Abone olundu",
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
    heading: "Seçilmiş vaka çalışmalarına ve stüdyo projelerimize genel bir bakış.",
    view: "Projeyi inceleyin",
    text: "hayata geçirdiğimiz markalar, uygulamalar ve sistemler. Ayrıntıları okumak için dilediğiniz projeyi açın.",
    ctaLead: "İşinize yatırım yapıp bir sonraki adımı atmaya hazır mısınız?",
    ctaMuted: "Hadi bir sohbet başlatalım.",
    ctaButton: "İletişim",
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
