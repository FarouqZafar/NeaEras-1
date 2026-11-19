import type { DataText } from "./types";

const tr: DataText = {
  projects: {
    "sonia-spa-wellness": {
      category: "Web Tasarım ve Geliştirme",
      description:
        "Helsinki'nin seçkin spası için eksiksiz bir marka web sitesi — rezervasyon entegrasyonu, çok dilli destek, Zoho Mail ve Resend ile iletişim formu sistemi.",
      caption: "Helsinki'deki bir spa için dingin bir giriş kapısı.",
      headline: "Sonia House için dingin, rezervasyona hazır bir yuva",
      statement: "Bakımdan önce o hissi satan tek bir site.",
      challenge:
        "Sonia House; spa, güzellik, kişisel bakım ve etkinlikleri tek çatı altında sunuyor. Misafirlerin bu çeşitliliği saniyeler içinde, Fince ya da İngilizce olarak kavraması ve telefon açmadan rezervasyona ulaşması gerekiyordu.",
      solution:
        "Büyük fotoğrafların ve rezervasyona giden kısa bir yolun etrafında sıcak, editoryal bir site tasarladık; ardından telefonda da hızlı kalması için Next.js ile geliştirdik.",
      solutionPoints: [
        "Misafirlerin düşündüğü gibi gruplanmış hizmet sayfaları: spa, bakım, etkinlikler",
        "Tek kod tabanından Fince ve İngilizce içerik",
        "Zoho Mail ve Resend'e bağlı iletişim ve rezervasyon formları",
      ],
      impact:
        "Spanın artık her misafiri yönlendirebileceği tek bir adresi var. Ekip; kampanyaları, paketleri ve galeriyi kolayca güncel tutuyor, talepler de tek bir gelen kutusuna düşüyor.",
    },
    "cavemans-burger": {
      category: "Web + Mobil Uygulama",
      description:
        "GloriaFood üzerinden komisyonsuz sipariş sistemi entegre edilmiş restoran web sitesi. WebView ödeme adımına sahip, siteye eşlik eden React Native mobil uygulaması.",
      caption: "Komisyonsuz sipariş.",
      headline: "Caveman's Burger için aracısız sipariş",
      statement: "Müşterisi kendisinde kalan bir burger markası.",
      challenge:
        "Teslimat platformları her siparişten pay alıyor ve müşteri ilişkisini de ellerinde tutuyor. Caveman's Burger, bir teknoloji ekibi yönetmek zorunda kalmadan hem webde hem telefonda kendi kanalına sahip olmak istiyordu.",
      solution:
        "GloriaFood üzerinden sipariş alan cesur bir Astro sitesi ve aynı ödeme adımını paylaşan bir React Native uygulaması geliştirdik.",
      solutionPoints: [
        "Restoranın kendi alan adında komisyonsuz sipariş",
        "Site ve uygulama için tek bir menü kaynağı",
        "Her ekrana taşınan gür sesli, ateşte ızgara tadında bir görsel kimlik",
      ],
      impact:
        "Müdavimler her cihazdan doğrudan restorana sipariş verebiliyor; bu siparişlerin kârı da mutfakta kalıyor.",
    },
    pullokiska: {
      category: "Web Tasarım ve Markalama",
      description:
        "Finlandiyalı yerel bir işletme için eksiksiz marka kimliği ve duyarlı web sitesi. Tam görsel kimlik paketi.",
      caption: "Yol kenarının klasiği, yeniden çizildi.",
      headline: "Yol kenarındaki bir klasiğe yeni bir kimlik",
      statement: "1957'den beri aynı kahve demliği. Bugüne yakışan daha net bir yüz.",
      challenge:
        "Pullokiska, onlarca yıllık geçmişi olan ama tutarlı bir marka kimliği neredeyse hiç bulunmayan, simge hâline gelmiş bir büfe. Öğle menüsü her gün değişiyor ve ziyaretçilerin çoğu menüye yoldayken telefondan bakıyor.",
      solution:
        "Eksiksiz bir görsel kimlik çizdik ve insanların asıl aradığı iki şeyin etrafında duyarlı bir site kurduk: bugünün öğle menüsü ve yol tarifi.",
      solutionPoints: [
        "Baskı ve ekran için logo, renk ve tipografi sistemi",
        "Tek bakışta okunan haftalık öğle menüsü",
        "Büfenin kendine has karakterini koruyan fotoğraflar ve üslup",
      ],
      impact:
        "Büfe artık yol kenarındaki tabeladan telefondaki menüye kadar göründüğü her yerde tek ve aynı yer gibi görünüyor.",
    },
    "kellin-kynnet": {
      category: "Web Tasarım ve Geliştirme",
      description:
        "Espoo'da tek başına çalışan bir tırnak uzmanı için lüks, editoryal bir web sitesi. Sıcak bir estetik, kaydırmaya bağlı GSAP hareketleri, Fince/İngilizce dil geçişi.",
      caption: "Tek kişilik bir stüdyoya editoryal bir cila.",
      headline: "Tek kişilik bir tırnak stüdyosuna editoryal bir web sitesi",
      statement: "Dergi gibi görünen tek kişilik bir işletme.",
      challenge:
        "Tek başına çalışan bir tırnak uzmanı, salon zincirleriyle güven ve zevk üzerinden rekabet eder. Sitenin işleri en iyi hâliyle göstermesi ve randevu almayı kişisel bir deneyime dönüştürmesi gerekiyordu.",
      solution:
        "Fotoğrafların başı çektiği, temponun kaydırmaya bağlı hareketlerle belirlendiği sıcak ve tipografi odaklı bir Astro sitesi geliştirdik.",
      solutionPoints: [
        "Büyük editoryal tipografi ve sakin, sıcak bir renk paleti",
        "Okumayı asla engellemeyen GSAP ScrollTrigger hareketleri",
        "Tek bir düğmeyle Fince ve İngilizce",
      ],
      impact:
        "Hizmetler, fiyatlar ve galeri tek bir yerde; stüdyo da kendini, işlerine gösterdiği özenle sunuyor.",
    },
    "yemeni-restaurant": {
      category: "Web Tasarım ve Geliştirme",
      description:
        "Helsinki, Espoo ve Vantaa'daki şubeleri kapsayan çok lokasyonlu restoran web sitesi. Sağdan sola Arapça yerleşimiyle birlikte eksiksiz üç dil desteği.",
      caption: "Üç şehir, üç dil, tek site.",
      headline: "Üç dilde tek bir restoran sitesi",
      statement: "Fince, İngilizce ve Arapça; her biri birinci sınıf.",
      challenge:
        "Restoran üç şehre ve üç dil grubuna hizmet veriyor. Arapça sağdan sola okunduğu için, soldan sağa bir yerleşimin çevrilmiş kopyası yeterli değildi.",
      solution:
        "Arapça için eksiksiz bir sağdan sola yerleşime, Helsinki, Espoo ve Vantaa için de ortak içeriğe sahip bir Astro sitesi geliştirdik.",
      solutionPoints: [
        "Aynalanmış metin değil, gerçek RTL yerleşim",
        "Her şehir için çalışma saatleri ve yol tarifi içeren şube sayfaları",
        "Telefonda hızlıca göz atılabilen bir menü",
      ],
      impact:
        "Her misafir menüyü kendi dilinde okuyor ve en yakın şubeyi kendi dilinde buluyor.",
    },
    sweardictionary: {
      category: "Ürün / SaaS",
      description:
        "31 dil ve 2.600+ kelime içeren çok dilli küfür sözlüğü. Eksiksiz SEO altyapısı — sitemap, hreflang, JSON-LD, 2.000+ dizine eklenmiş sayfa.",
      caption: "Dünyanın küfürleri, hakkıyla belgelendi.",
      headline: "Dünyanın küfürlerini hakkıyla belgelemek",
      statement: "Bulunmak üzere tasarlanmış bir başvuru ürünü.",
      challenge:
        "Bir sözlük, ancak insanlar aradığı kelimeyi bulabiliyorsa işe yarar. 31 dil ve binlerce madde söz konusu olunca, arama motorlarının her sayfayı anlaması gerekiyordu.",
      solution:
        "Eksiksiz bir SEO temeline ve eğlenceli bir konuyu ciddiye alan editoryal bir görünüme sahip, Next.js ve Supabase tabanlı bir ürün geliştirdik.",
      solutionPoints: [
        "Her maddede sitemap, hreflang ve JSON-LD",
        "Her kelime için ağırlık derecesi ve kültürel notlar",
        "İnsanların ne aradığını görmek için PostHog analitiği",
      ],
      impact:
        "31 dilde 2.600'den fazla kelime yayında; 2.000'den fazla sayfa da dizine eklendi.",
    },
    ringlink: {
      category: "Mobil Uygulama",
      description:
        "App Store'da yayınlanan ortak grup alarmı uygulaması. Gerçek zamanlı senkronizasyon, TestFlight beta programı, sosyal medya lansman kampanyası.",
      caption: "Bütün grup için tek alarm.",
      headline: "Ortak bir alarmı App Store'a taşımak",
      statement: "Herkes için aynı anda çalan bir alarm.",
      challenge:
        "Grup planları, bir kişi uyuyakaldığında bozulur. RingLink'in, telefonlar arasında gerçek zamanlı olarak senkron kalan alarmlara ihtiyacı vardı.",
      solution:
        "Uygulamayı Supabase üzerinde React Native ve Expo ile geliştirdik, bir TestFlight betası yürüttük ve App Store inceleme sürecinden geçirdik.",
      solutionPoints: [
        "Grup üyeleri arasında gerçek zamanlı senkronizasyon",
        "Lansman öncesinde bir TestFlight beta programı",
        "Sosyal medya için lansman kampanyası görselleri",
      ],
      impact: "RingLink, App Store'da yayında.",
    },
    "ostim-university-systems": {
      category: "Kurumsal Sistemler",
      description:
        "80+ üniversite web sitesi, öğrenci ödeme sistemi, başvuru portalı ve tamamen yerelde çalışan RAG destekli yapay zekâ sohbet botu (Odoo 16 modülü, LangChain, Nomic Embed, Llama 3.3).",
      caption: "Bir üniversitenin arkasındaki sistemler.",
      headline: "Bir üniversiteyi tek bir sistem ailesiyle yönetmek",
      statement: "Bütün bir kampüsün güvendiği sessiz yazılım.",
      challenge:
        "Bir üniversite onlarca site ve formla ayakta durur. Öğrenciler günün her saatinde başvuruyor, ödeme yapıyor ve soru soruyor; veriler ise kampüsün dışına çıkamaz.",
      solution:
        "Odoo 16 üzerine inşa ettik: web siteleri, bir ödeme sistemi, bir başvuru portalı ve tamamen yerel donanımda çalışan bir yapay zekâ asistanı.",
      solutionPoints: [
        "Tek platformda 80+ üniversite web sitesi",
        "Öğrenci ödemeleri ve başvuruları tek portalda",
        "LangChain, Nomic Embed ve Llama 3.3 ile yerel bir RAG sohbet botu",
      ],
      impact:
        "Personel siteleri, ödemeleri ve başvuruları tek bir sistemden yönetiyor; öğrenciler de verileri üniversitenin dışına çıkmadan yanıt alıyor.",
    },
  },
  services: {
    "web-design-development": {
      title: "Web Tasarım ve Geliştirme",
      tagline:
        "Hızlı açılan ve zamana dayanan tanıtım siteleri, ürün siteleri ve editoryal deneyimler.",
      description:
        "İşletmenizin giriş kapısını tasarlıyor ve geliştiriyoruz — tek kod tabanı, tek elden iş, ölçülebilir sonuçlar.",
      deliverables: [
        "Core Web Vitals için ayarlanmış Next.js ve Astro siteleri",
        "Editoryal içerik modelleri (MDX, Sanity veya headless CMS)",
        "Formlar, bülten ve işlem e-postaları (Resend, Zoho)",
        "SEO altyapısı, sitemap ve analitik",
        "Önizleme URL'leri sunan Vercel yayın hattı",
      ],
      whereItFits: [
        "Ürünün kendisi kadar özenli görünmesi gereken bir tanıtım sitesi",
        "Teslim tarihi kesin olan bir marka yenileme ya da yeniden lansman",
        "Dokümantasyon, blog ve fiyatlandırmayı tek yerde toplaması gereken bir ürün sitesi",
        "Tipografinin ve hareketin ürünün kendisi olduğu editoryal projeler",
      ],
      whatYoullHave: [
        "Bizi aramadan gerçekten düzenleyebildiğiniz bir site",
        "Sizi mahcup etmeyen sayfa hızı skorları",
        "Her git push ile yayına alan bir yayın hattı",
        "Aksi hâlde yalnızca bizim bileceğimiz kısımlar için dokümantasyon",
      ],
      faq: [
        {
          q: "Tipik bir site ne kadar sürer?",
          a: "Tanıtım sitelerinin çoğu 4–8 haftada yayına girer. Yoğun içerik modellemesi gerektiren editoryal siteler ya da ürün siteleri 8–12 hafta sürer.",
        },
        {
          q: "Mevcut tasarım sistemleriyle çalışıyor musunuz?",
          a: "Evet. Hâlihazırda bir markanız ya da Figma kütüphaneniz varsa ona uygun geliştiririz. Yoksa Sajjad, iş kapsamında bir tane oluşturur.",
        },
        {
          q: "Başkasının başladığı bir siteyi devralabilir misiniz?",
          a: "Çoğu zaman evet — önce siteyi inceler, kurtarmanın mı yoksa baştan yapmanın mı daha ucuz olduğunu size dürüstçe söyleriz.",
        },
        {
          q: "Yayına girdikten sonra ne oluyor?",
          a: "Aylık sabit ücretli ya da değişiklik başına destek — karar sizin. Müşterilerimizin çoğu, ufak düzenlemeler ve içerik güncellemeleri için bizimle küçük bir aylık anlaşmayla devam ediyor.",
        },
      ],
      short: "Web Tasarım",
      lead: "Hızlı, özgün ve yönetmesi kolay web siteleri.",
      cards: [
        {
          title: "UX / UI Tasarım",
          text: "Markanızı her sayfaya taşıyan, net ve kullanıcıyı önceleyen tasarım.",
        },
        {
          title: "Next.js ve Astro",
          text: "Core Web Vitals için ayarlanmış altyapı; site telefonda da hızlı kalır.",
        },
        {
          title: "İçerik ve CMS",
          text: "MDX, Sanity ya da headless CMS ile editoryal içerik modelleri.",
        },
        {
          title: "Formlar ve E-posta",
          text: "Resend ve Zoho ile formlar, bülten ve işlem e-postaları.",
        },
        {
          title: "SEO ve Analitik",
          text: "İlk yayından itibaren kurulu sitemap, meta veriler ve analitik.",
        },
      ],
    },
    "mobile-apps": {
      title: "Mobil Uygulamalar",
      tagline:
        "Uçtan uca teslim edilen iOS ve Android uygulamaları — ilk ekrandan App Store incelemesine kadar.",
      description:
        "React Native ve Expo ile geliştirilen, hâlihazırdaki backend'lerinize ya da sizin için kurduklarımıza bağlanan çapraz platform uygulamalar.",
      deliverables: [
        "React Native + Expo uygulaması (tek kod tabanından iOS ve Android)",
        "Supabase, Firebase ya da özel REST backend'leri",
        "Kimlik doğrulama, anlık bildirimler ve derin bağlantılar",
        "TestFlight ve Play Console dahili testleri",
        "App Store başvurusu ve inceleme sürecinin yönetimi",
      ],
      whereItFits: [
        "Mevcut bir web ürününe eşlik edecek bir uygulama",
        "Farkı tasarımın yarattığı, tek başına bir tüketici uygulaması",
        "Masaüstüne sığmayan, saha ekiplerine yönelik kurum içi araçlar",
        "Bir çeyrek içinde mağazalarda olması gereken MVP'ler",
      ],
      whatYoullHave: [
        "Kendi geliştirici hesabınız altında her iki mağazada yayında olan uygulamalar",
        "İki kişinin bakımını yapabileceği tek bir kod tabanı",
        "Küçük düzeltmeler inceleme beklemesin diye Expo ile uzaktan güncellemeler",
        "İlk günden kurulu analitik ve çökme raporlaması",
      ],
      faq: [
        {
          q: "Native mi, çapraz platform mu?",
          a: "Varsayılan tercihimiz React Native + Expo. Ürün uygulamalarının %95'ini karşılar, daha hızlı yayına çıkar ve tek bir kod tabanı yönetilebilir kalır. Ağır native özelliklere ihtiyacınız varsa bunu en baştan söyleriz.",
        },
        {
          q: "Apple ve Google geliştirici hesapları kime ait?",
          a: "Size. Hiçbir şey bize bağımlı kalmasın diye uygulamaları sizin hesaplarınızdan yayınlıyoruz.",
        },
        {
          q: "App Store inceleme sürecini siz mi yürütüyorsunuz?",
          a: "Evet, retler dahil. Uygulamaların çoğu 1–3 başvuruda onay alır; yazışmaları biz yürütürüz.",
        },
        {
          q: "Yalnızca Android ya da yalnızca iOS olursa?",
          a: "Aynı fiyat, aynı kod tabanı — sadece tek mağazada yayınlarız. Müşterilerimizin çoğu bir yıl içinde ikisini de istiyor.",
        },
      ],
      short: "Mobil Uygulama",
      lead: "İlk ekrandan mağaza incelemesine kadar iOS ve Android uygulamaları.",
      cards: [
        {
          title: "React Native",
          text: "Expo ile hem iOS hem Android için tek kod tabanı.",
        },
        {
          title: "Backend'ler",
          text: "Uygulamaya bağlanmış Supabase, Firebase ya da özel bir REST backend'i.",
        },
        {
          title: "Giriş ve Bildirim",
          text: "Sorunsuz çalışan oturum açma, anlık bildirimler ve derin bağlantılar.",
        },
        {
          title: "Beta Testi",
          text: "Lansmandan önce TestFlight ve Play Console dahili testleri.",
        },
        {
          title: "Mağaza İncelemesi",
          text: "Başvuru ve inceleme süreci bizde, retler dahil.",
        },
      ],
    },
    "brand-visual-identity": {
      title: "Marka ve Görsel Kimlik",
      tagline:
        "Ekrandan baskıya geçişte bozulmayan logolar, tipografi sistemleri ve marka kılavuzları.",
      description:
        "Ürününüzün içinde yaşadığı görsel dil — Sajjad tasarlar, Farouq hayata geçirir; her yüzeyde tutarlıdır.",
      deliverables: [
        "Logo sistemi (birincil, ikincil, monogram ve duyarlı işaretler)",
        "Web'e hazır font lisanslarıyla tipografi eşleştirmeleri",
        "Erişilebilir kontrast çiftleri içeren renk sistemi",
        "Marka kılavuzu PDF'i + Figma kütüphanesi",
        "Lansman materyalleri: sosyal medya şablonları, e-posta başlıkları, sunum dosyaları",
      ],
      whereItFits: [
        "Siteden önce bir kimliğe ihtiyaç duyan yeni bir şirket",
        "Eski logonun artık uymadığı bir ürün için marka yenileme",
        "Marka toparlama — görselleriniz her yerde, ama hiçbiri birbirini tutmuyor",
        "Baskıya ve dijitale aynı anda ihtiyaç duyan restoranlar, spalar ve yerel işletmeler",
      ],
      whatYoullHave: [
        "Ekibinizin gerçekten kullanabileceği bir Figma kütüphanesi",
        "Matbaanızın ve basın kitinizin isteyebileceği her dosya formatı",
        "200 sayfalık bir marka kitabı değil, insanlar için yazılmış bir kılavuz",
        "Yeni kimliği şimdiden taşıyan bir site ve/veya uygulama (pakete dahilse)",
      ],
      faq: [
        {
          q: "Web sitesi olmadan yalnızca marka çalışması alabilir miyiz?",
          a: "Evet — yalnızca marka odaklı işler sık yaptığımız şeyler. Figma dosyalarını ve kılavuz PDF'ini teslim ederiz, gerisini siz sürdürürsünüz.",
        },
        {
          q: "İsim bulma işi yapıyor musunuz?",
          a: "Bazen. Tıkandıysanız isimler üzerine birlikte çalışırız, ama bir isimlendirme ajansı değiliz — görsel tarafta daha iyiyiz.",
        },
        {
          q: "Logo için kaç tur hakkımız var?",
          a: "Başta üç yön, ardından tek bir ince ayar turu. Daha fazla tur, brifi ıskaladığımız anlamına gelir; biz brifi düzeltmeyi tercih ederiz.",
        },
        {
          q: "Baskı süreci ne olacak?",
          a: "Dosyaları hazırlar ve güvendiğimiz matbaaları öneririz. Baskıda aracılık yapmıyoruz — matbaayla doğrudan çalışırsınız, bizim payımız sıfır olur.",
        },
      ],
      short: "Marka Kimliği",
      lead: "Ekrandan baskıya geçişte bozulmayan kimlikler.",
      cards: [
        {
          title: "Logo Sistemleri",
          text: "Birincil, ikincil, monogram ve duyarlı işaretler.",
        },
        {
          title: "Tipografi",
          text: "Web'e hazır font lisanslarıyla yazı tipi eşleştirmeleri.",
        },
        {
          title: "Renk",
          text: "Erişilebilir kontrast çiftleri içeren bir renk sistemi.",
        },
        {
          title: "Kılavuz",
          text: "Kısa bir marka kılavuzu ve ekibinizin kullanabileceği bir Figma kütüphanesi.",
        },
        {
          title: "Lansman Kiti",
          text: "Sosyal medya şablonları, e-posta başlıkları ve sunum dosyaları.",
        },
      ],
    },
    "enterprise-systems": {
      title: "Kurumsal Sistemler",
      tagline:
        "Kurum içi araçlar, ERP özelleştirme ve özel yapay zekâ — her şeyi ayakta tutan sıkıcı sistemler.",
      description:
        "Yazılımın gösterişsiz yarısı: Odoo modülleri, ödeme portalları, kendi donanımınızda çalışan RAG sohbet botları.",
      deliverables: [
        "Odoo ERP modülleri, iş akışları ve özel görünümler",
        "Ödeme geçitleri ve başvuru portalları",
        "Çok dilli yönetim panelleri (31 dilde iş teslim ettik)",
        "Önce yerelde çalışan RAG / LLM sohbet botları (Llama, Nomic Embed)",
        "Kurum içi API entegrasyonları ve veri hatları",
      ],
      whereItFits: [
        "10'dan fazla iç sistemi olan üniversiteler, kurumlar ya da şirketler",
        "Resmî iş ortağı ağının kapsamını çıkaramadığı Odoo özelleştirmeleri",
        "Verilerinizi OpenAI'a gönderemeyen yapay zekâ asistanları",
        "Onlarca forma yayılan başvuru ve onay iş akışları",
      ],
      whatYoullHave: [
        "Ekibinizin sürekli ücret ödenen bir danışman olmadan işletebileceği sistemler",
        "Tamamen kendi altyapınızda çalışan, kendi sunucunuzda barınan yapay zekâ",
        "Personelinizin gerçekten konuştuğu dillerde yönetim panelleri",
        "Bizim için değil, bir sonraki geliştirici için yazılmış dokümantasyon",
      ],
      faq: [
        {
          q: "Yapay zekâ modellerini siz mi barındırıyorsunuz?",
          a: "Hayır, siz. Her şey sizin donanımınızda çalışır — biz kurar, ayarlar ve teslim ederiz. Hiçbir veri ağınızın dışına çıkmaz.",
        },
        {
          q: "Odoo iş ortağı mısınız?",
          a: "Hayır. Yıllardır Odoo üzerinde geliştiriyoruz ama bağımsız çalışıyoruz — yani kullanıcı başına ücret de yok, bayi kâr payı da.",
        },
        {
          q: "SAP, Salesforce ya da Microsoft Dynamics ile entegrasyon yapabilir misiniz?",
          a: "Evet, API'leri üzerinden. Entegrasyon katmanı genellikle işin en zor kısmıdır; kapsamını en baştan dikkatle belirleriz.",
        },
        {
          q: "Ne büyüklükte ekiplerle çalışıyorsunuz?",
          a: "2 kişilik girişimler için de, 80+ birimli üniversiteler için de iş teslim ettik. İşin ölçeği büyür; ekip iki kişi kalır.",
        },
      ],
      short: "Kurumsal",
      lead: "Her şeyi ayakta tutan sessiz sistemler.",
      cards: [
        {
          title: "Odoo ERP",
          text: "Odoo üzerine kurulu modüller, iş akışları ve özel görünümler.",
        },
        {
          title: "Portallar",
          text: "Geniş kullanıcı grupları için ödeme geçitleri ve başvuru portalları.",
        },
        {
          title: "Paneller",
          text: "İşleri yürüten kişiler için çok dilli yönetim panelleri.",
        },
        {
          title: "Özel Yapay Zekâ",
          text: "Llama ve Nomic Embed ile önce yerelde çalışan RAG sohbet botları.",
        },
        {
          title: "Entegrasyonlar",
          text: "Sistemleriniz arasında kurum içi API'ler ve veri hatları.",
        },
      ],
    },
  },
  stats: [
    "Teslim edilen proje",
    "Finlandiya'da müşteri",
    "BAE'de müşteri",
    "Türkiye'de müşteri",
  ],
  process: [
    {
      title: "Kapsam",
      description:
        "Gerçekte neyi yayına alacağınızı netleştiririz — hedeflenen sonucu, kitleyi, teslim tarihini. Herkesin onayladığı tek bir ortak brif. 40 sayfalık sunum yok.",
    },
    {
      title: "Tasarım",
      description:
        "Sajjad görsel yönü şekillendirir; Farouq geliştirme planını çıkarır. Erken taslakları ve çalışan bir prototipi görürsünüz — altıncı haftada sürpriz bir sunumu değil.",
    },
    {
      title: "Yayın",
      description:
        "Tek kod tabanı, tek yayın hattı ve her pikseli, her endpoint'i bilen tek kişi. İşlerin çoğu 4–8 haftada yayına girer.",
    },
    {
      title: "Destek",
      description:
        "Yanınızda kalırız. Lansman sonrası ufak düzenlemeler, içerik güncellemeleri ve ara sıra yeni bir özellik — aylık sabit ücretle ya da değişiklik başına fiyatlandırılır, karar sizin.",
    },
  ],
  team: [
    {
      role: "Yazılım Geliştirici",
      bio: "Web uygulamaları, mobil uygulamalar ve backend sistemleri geliştirir. Next.js, React Native ve Python ile çalışır — tanıtım sitelerinden RAG hatlarına ve kurumsal ERP'lere kadar.",
    },
    {
      role: "Grafik Tasarımcı",
      bio: "Marka kimlikleri ve görsel sistemler tasarlar. Ham fikirleri, logodan son kaydırmaya kadar sağlam duran tipografi, renk ve yerleşim kararlarına dönüştürür.",
    },
  ],
};

export default tr;
