import type { DataText } from "./types";

const tr: DataText = {
  projects: {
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
    "kello-kellari": {
      category: "Web Tasarım ve Geliştirme",
      description:
        "Kellokoski'deki bir restoran, kafe ve bar için web sitesi. Eksiksiz menü, her gün güncellenen öğle yemeği listesi, teslimat ve mekân kiralama bilgileri, arama motorları için yapılandırılmış veri.",
      caption: "Günün öğle menüsünü en öne koyan bir köy restoranı.",
      headline: "Kello & Kellari için günün öğle menüsü en önde",
      statement: "İyi yemek, daha iyi bir keyif ve her zaman güncel bir menü.",
      challenge:
        "Kello & Kellari, tek binada restoran, kafe ve bar. Misafirler her gün aynı şeyleri soruyor: öğle yemeğinde ne var, menüde ne var, mekân açık mı. Yanıtlar değişiyor, ekibin ise web sitesi düzenlemeye vakti yok.",
      solution:
        "Yemeği merkeze alan sakin, koyu ve krem tonlarında bir site tasarladık ve Next.js ile geliştirdik. Öğle yemeği listesi küçük bir öğle yemeği servisinden geliyor; böylece mutfak listeyi tek bir yerden güncelliyor.",
      solutionPoints: [
        "Her gün kendiliğinden güncellenen haftalık öğle yemeği listesi",
        "Anlaşılır sayfalarda eksiksiz menü, teslimat bölgesi ve mekân kiralama",
        "Arama motorlarının okuyabildiği restoran verileri",
      ],
      impact:
        "Misafirler günün öğle menüsünü, menüyü ve çalışma saatlerini saniyeler içinde görüyor; ekip de tasarıma dokunmadan içeriği değiştiriyor.",
    },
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
    "hilot-by-jembrao": {
      category: "Web Tasarım ve Geliştirme",
      description:
        "Rovaniemi'deki özel bir Hilot masaj stüdyosu için web sitesi. İngilizce ve Fince, bir iletişim formu ve stüdyo sahibinin metinleri ve görselleri kendisinin düzenlediği özel bir yönetim sayfası.",
      caption: "Kadim ritüel, Arktik dinginlik.",
      headline: "Bir Filipin şifa geleneğini Laponya'ya, çevrimiçi dünyaya taşımak",
      statement: "Sakin bir pratik için sakin bir site.",
      challenge:
        "Hilot, Finlandiya'da çok az kişinin bildiği geleneksel bir Filipin şifa masajı. Rovaniemi'deki stüdyonun bunu anlatması, güven kazanması ve ayrıca konaklama ve ağırlama hizmetlerini de İngilizce ve Fince olarak sunması gerekiyordu.",
      solution:
        "Önce hikâyeyi anlatan, satışı sonraya bırakan koyu mavi, editoryal bir site tasarladık. Sayfaları önceden oluşturulan hızlı bir React sitesi; içerik için de kendi küçük yönetim sayfası var.",
      solutionPoints: [
        "Arama motorları için doğru dil bağlantılarına sahip İngilizce ve Fince sayfalar",
        "Özel bir yönetim sayfası: stüdyo sahibi metinleri ve görselleri geliştiriciye ihtiyaç duymadan düzenliyor",
        "Resend üzerinden e-posta gönderen iletişim formu",
      ],
      impact:
        "Stüdyonun artık Hilot'u anlatan, her hizmeti gösteren ve talepleri alan tek bir adresi var; stüdyo sahibi de siteyi kendisi güncel tutuyor.",
    },
    ringlink: {
      category: "Mobil Uygulama",
      description:
        "App Store'da yayınlanan ortak grup alarmı uygulaması. Gerçek zamanlı senkronizasyon, bir widget ve Live Activity, TestFlight beta programı ve bir lansman tanıtım sayfası.",
      caption: "Bütün grup için tek alarm.",
      headline: "Ortak bir alarmı App Store'a taşımak",
      statement: "Herkes için aynı anda çalan bir alarm.",
      challenge:
        "Grup planları, bir kişi uyuyakaldığında bozulur. RingLink'in, telefonlar arasında gerçek zamanlı olarak senkron kalan alarmlara ihtiyacı vardı.",
      solution:
        "Uygulamayı Supabase üzerinde SwiftUI ve AlarmKit ile native olarak geliştirdik, bir TestFlight betası yürüttük ve App Store inceleme sürecinden geçirdik.",
      solutionPoints: [
        "Grup üyeleri arasında gerçek zamanlı senkronizasyon",
        "Lansman öncesinde bir TestFlight beta programı",
        "Lansman için bir tanıtım sayfası ve beta davet e-postaları",
      ],
      impact: "RingLink, App Store'da yayında.",
    },
    snacky: {
      category: "Web Tasarım ve Geliştirme",
      description:
        "Dört restoranı olan Helsinkili bir burger zinciri için yeni web sitesi. Fince ve İngilizce, menüler, çalışma saatlerini içeren şube sayfaları, haberler, iş başvuruları ve çevrimiçi sipariş bağlantısı.",
      caption: "1980'den beri Helsinki'nin efsanesi.",
      headline: "Helsinki'nin burger efsanesine yeni bir yuva",
      statement: "Amerikan diner'ı, Helsinki tavrı.",
      challenge:
        "Snacky 1980'den beri burger servis ediyor ve bugün Helsinki, Espoo, Kerava ve Järvenpää'da restoranları var. Eski site, menüyü ve şubeleri gizleyen blog tarzı bir sayfaydı. Fiyatlar ve ürün çeşitleri restorana göre değişiyor.",
      solution:
        "Markanın sarısı ve mavisiyle gür sesli, diner tarzı bir site tasarladık ve tüm içeriği dosyalarda tutarak Next.js ile geliştirdik. Her restoranın kendi sayfası, menüsü ve sipariş bağlantısı var.",
      solutionPoints: [
        "Her restoran için çalışma saatleri, menü ve sipariş içeren bir sayfa",
        "Tek kod tabanından Fince ve İngilizce",
        "Haberler, iş başvuruları ve e-posta gönderen iletişim formları",
      ],
      impact:
        "Misafirler en yakın Snacky'yi, menüsünü ve sipariş düğmesini birkaç dokunuşta buluyor. Yeni site hazır ve alan adı geçişini bekliyor.",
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
    blackstone: {
      category: "Web Tasarım ve Markalama",
      description:
        "Dubai'deki bir tasarla-yap müteahhitlik şirketi için eksiksiz marka yenileme ve duyarlı web sitesi: logo, renkler, tipografi ve görsel kimlik.",
      caption: "İnşa eden bir şirkete sağlam bir kimlik.",
      headline: "Dubaili bir müteahhidin markasını yeniden inşa etmek",
      statement: "Black Stone gibi bir isim, ağırlığı olan bir kimlik ister.",
      challenge:
        "Black Stone, Dubai'de villalar tasarlıyor ve inşa ediyor. İşleri birinci sınıf görünüyordu, ama markası ve web sitesi binalarının seviyesinde değildi.",
      solution:
        "Eksiksiz bir marka yenileme yaptık ve projeleri öne çıkaran duyarlı bir web sitesi hazırladık.",
      solutionPoints: [
        "Yeni bir logo ve yazılı logo",
        "Bir renk paleti ve tipografi sistemi",
        "Projelerin başı çektiği bir web sitesi ve aynı üslupta bir şirket profili",
      ],
      impact:
        "Şirket artık web sitesinde, şirket profilinde ve şantiye tabelalarında aynı görünüyor.",
    },
    "ansari-group": {
      category: "Web Tasarım ve Markalama",
      description:
        "Bir aile şirketleri grubu için eksiksiz markalama hizmetleriyle birlikte profesyonel bir web sitesi: logo tasarımı, tipografi, renkler ve marka kılavuzu.",
      caption: "Çok sayıda işletmesi olan bir gruba tek bir işaret.",
      headline: "Çok sayıda işletmeden oluşan bir gruba tek bir kimlik",
      statement: "Tek ve net bir işaretle anlatılan uzun bir şirket tarihi.",
      challenge:
        "Ansari grubu yıllar içinde birçok sektöre yayılarak büyüdü. Hepsinde işleyen tek bir kimliğe ve şirket tarihini açıkça anlatan bir web sitesine ihtiyacı vardı.",
      solution:
        "Markayı logodan başlayarak oluşturduk, kılavuzu yazdık ve yeni üslupta bir web sitesi yayına aldık.",
      solutionPoints: [
        "Mavi ve altın renklerinde bir monogram logo",
        "Tipografi, renk kodları ve marka kılavuzu",
        "Şirket tarihini zaman çizelgesi olarak sunan bir web sitesi",
      ],
      impact:
        "Grup, her işletmesini çevrimiçinde ve baskıda tek ve tanınır bir işaret altında sunuyor.",
    },
    wecontrol: {
      category: "Podcast ve Markalama",
      description:
        "Fikirden uygulamaya kadar üretilen bir podcast; ses prodüksiyonu ve görsel kimliğiyle birlikte: yazılı logo, renkler, tipografi ve kapak görseli.",
      caption: "İlk fikirden bitmiş bölüme bir podcast.",
      headline: "Bir podcast'i fikirden yayına kadar üretmek",
      statement: "Bir programın bir sese ve bir yüze ihtiyacı vardır.",
      challenge:
        "WeControl bir podcast fikri olarak başladı. Bir formata, temiz bir sese ve insanların podcast uygulamasında tanıdığı bir görünüme ihtiyacı vardı.",
      solution:
        "Programı fikirden bitmiş ses kaydına kadar ürettik ve kimliğini tasarladık.",
      solutionPoints: [
        "Konsept ve ses prodüksiyonu",
        "Bir yazılı logo, bir renk çemberi ve tipografi",
        "Küçük boyutlarda da rahat okunan kapak görseli",
      ],
      impact:
        "WeControl, tek ve tutarlı bir görünüme sahip bitmiş bir program olarak yayınlandı.",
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
