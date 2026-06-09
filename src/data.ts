export type Language = 'tr' | 'ar' | 'de' | 'ru';

export interface SectionContent {
  hero: {
    title: string;
    subtitle: string;
    cta: string;
    alertText: string;
  };
  navigation: {
    home: string;
    about: string;
    services: string;
    whyUs: string;
    contact: string;
    path: string;
  };
  about: {
    title: string;
    subtitle: string;
    bio: string;
    experienceTitle: string;
    experienceValue: string;
    operationsTitle: string;
    operationsValue: string;
    satisfactionTitle: string;
    satisfactionValue: string;
    expertisePoints: string[];
  };
  services: {
    title: string;
    subtitle: string;
    items: {
      id: string;
      title: string;
      desc: string;
      details: string[];
    }[];
  };
  whyUs: {
    title: string;
    subtitle: string;
    items: {
      title: string;
      desc: string;
    }[];
  };
  international: {
    title: string;
    subtitle: string;
    desc: string;
    bullet1: string;
    bullet2: string;
    bullet3: string;
    cta: string;
  };
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    emailLabel: string;
    phoneLabel: string;
    serviceLabel: string;
    messageLabel: string;
    submitBtn: string;
    addressTitle: string;
    addressDetails: string;
    phoneNum: string;
    emailAddress: string;
    workingHoursTitle: string;
    workingHoursDetails: string;
    successTitle: string;
    successDesc: string;
    closeBtn: string;
  };
  whatsapp: {
    agentName: string;
    agentStatus: string;
    welcomeMsg: string;
    placeholder: string;
    sendBtn: string;
  };
}

export const LANGUAGES: { id: Language; name: string; nativeName: string; flag: string; pathPrefix: string; defaultPath: string }[] = [
  { id: 'tr', name: 'Turkish', nativeName: 'Türkçe', flag: '🇹🇷', pathPrefix: 'tr', defaultPath: '/tr/anasayfa' },
  { id: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦', pathPrefix: 'ar', defaultPath: '/ar/home' },
  { id: 'de', name: 'German', nativeName: 'Deutsch', flag: '🇩🇪', pathPrefix: 'de', defaultPath: '/de/startseite' },
  { id: 'ru', name: 'Russian', nativeName: 'Русский', flag: '🇷🇺', pathPrefix: 'ru', defaultPath: '/ru/glavnaya' }
];

export const translations: Record<Language, SectionContent> = {
  tr: {
    hero: {
      title: "Jinekolojik Onkoloji & Kadın Sağlığında Güvenilir Cerrahi Yaklaşım",
      subtitle: "Op. Dr. İbrahim Ethem Canbulut - Kadın Hastalıkları, Doğum ve Jinekolojik Onkoloji (Kadın Kanserleri) Uzmanı. Akademik hassasiyet, ileri cerrahi yetkinlik ve şefkatli hasta bakımı bir arada.",
      cta: "Hemen Randevu Al",
      alertText: "Sağlığınızı ertelemeyin. Kadın kanserlerinde erken teşhis ve nitelikli cerrahi operasyon hayat kurtarır."
    },
    navigation: {
      home: "Ana Sayfa",
      about: "Hakkımda",
      services: "Uzmanlık Alanları",
      whyUs: "Neden Dr. Canbulut?",
      contact: "İletişim & Randevu",
      path: "/tr/anasayfa"
    },
    about: {
      title: "Op. Dr. İbrahim Ethem Canbulut Hakkında",
      subtitle: "Kanser Cerrahisi ve Jinekolojik Onkolojide Üstün Deneyim",
      bio: "Op. Dr. İbrahim Ethem Canbulut, kadın sağlığı ve özellikle kadın kanserleri cerrahisi (jinekolojik onkoloji) alanında uzun yıllara dayanan cerrahi deneyime sahip, uluslararası düzeyde tanınan bir uzmandır. Akademik bir titizlik ve en güncel robotik/laparoskopik cerrahi tekniklerle, hastalarına şefkatli, bireyselleştirilmiş ve yüksek başarı oranlı tedavi süreçleri sunmaktadır. Jinekolojik kanserler, riskli gebelik takipleri ve kapalı ameliyatlarda uzmanlaşmıştır.",
      experienceTitle: "Cerrahi Deneyim",
      experienceValue: "18+ Yıl",
      operationsTitle: "Başarılı Ameliyat",
      operationsValue: "4500+",
      satisfactionTitle: "Hasta Memnuniyeti",
      satisfactionValue: "%99",
      expertisePoints: [
        "Avrupa Jinekolojik Onkoloji Derneği (ESGO) Akredite Üyesi",
        "Türk Jinekoloji ve Obstetrik Derneği (TJOD) Aktif Komite Üyesi",
        "İleri Düzey Robotik ve Laparoskopik Ameliyat Sertifikasyonu",
        "Jinekolojik Kanser Cerrahisinde Uluslararası Yayın ve Sunumlar"
      ]
    },
    services: {
      title: "Uzmanlık Alanları & Tedaviler",
      subtitle: "Gelişmiş Tıbbi Teknolojilerle Yapılan Cerrahi ve Tıbbi Çözümler",
      items: [
        {
          id: "oncology",
          title: "Jinekolojik Onkoloji",
          desc: "Rahim (endometrium), rahim ağzı (serviks) ve yumurtalık (over) kanserlerinin erken teşhisi, evreleme ameliyatları ve kapsamlı onkolojik cerrahi müdahaleleri.",
          details: ["Rahim Kanseri Cerrahisi", "Yumurtalık Kanseri (Debulking) Ameliyatları", "Rahim Ağzı Koruyucu Kanser Ameliyatları", "Lenf Nodu Haritalaması"]
        },
        {
          id: "laparoscopy",
          title: "Laparoskopik ve Robotik Cerrahi",
          desc: "Küçük kesilerden girilerek yapılan ve hastanın en az ağrıyla, çok hızlı bir şekilde ayağa kalkmasını sağlayan modern kapalı kanser ve tümör ameliyatları.",
          details: ["Kapalı Rahim Alma Ameliyatı (Histerektomi)", "Laparoskopik Jinekolojik Kanseri Tedavisi", "Robotik Cerrahi Destekli Tedaviler", "Derin Çikolata Kisti Ameliyatları"]
        },
        {
          id: "pregnancy",
          title: "Riskli Gebelik ve Doğum Takibi",
          desc: "Yüksek tansiyon, diyabet veya plasenta anomalileri gibi anne ve bebek hayatını tehlikeye atabilecek durumların yüksek hassasiyetle yönetimi ve takibi.",
          details: ["Yüksek Riskli Gebelik Takibi (Perinatoloji Danışmanlığı)", "Ayrıntılı Ultrason Değerlendirmeleri", "Konforlu ve Güvenli Doğum Süreci", "Sistemik Hastalığı Olan Gebelerin Takibi"]
        },
        {
          id: "hpv",
          title: "HPV Tedavisi ve Kolposkopi",
          desc: "Rahim ağzı kanserinin en büyük nedeni olan HPV virüsü tespiti, siğil tedavileri ve rahim ağzının mikroskop altında incelendiği kolposkopi işlemleri.",
          details: ["Detaylı Kolposkopik İnceleme", "HPV DNA Testi ve Tiplemesi", "LEEP / Konizasyon Operasyonları", "HPV Aşılama Programları"]
        },
        {
          id: "myoma",
          title: "Miyom ve Kist Ameliyatları",
          desc: "Rahim yapısına ve doğurganlığa zarar vermeden, büyük ve derin yerleşimli miyomların ve yumurtalık kistlerinin mikro-cerrahi yöntemlerle temizlenmesi.",
          details: ["Miyomektomi (Miyom Çıkarılması Ameliyatı)", "Yumurtalık Kisti Koruyucu Cerrahiler", "Kapalı Çikolata Kisti Cerrahisi", "Kanser Şüpheli Kist Değerlendirmesi"]
        }
      ]
    },
    whyUs: {
      title: "Neden Dr. İbrahim Ethem Canbulut?",
      subtitle: "Kanser Cerrahisinde Üstün Odaklanma ve İnsani Dokunuş",
      items: [
        {
          title: "Onkolojik Cerrahide Üstün Hassasiyet",
          desc: "Kanser cerrahisinde her hücrenin ve milimetrenin önemini bilerek maksimum tümör temizliği ve organ korumayı hedefler. Ameliyatlarında nüks oranını en aza indirecek onkolojik prensipleri titizlikle uygular."
        },
        {
          title: "İleri Laparoskopik ve Robotik Teknikler",
          desc: "Ağrıyı, hastanede kalış süresini ve enfeksiyon riskini en aza indiren, hasta konforunu maksimize eden kapalı ameliyat yöntemlerini en üst düzeyde başarıyla uygular."
        },
        {
          title: "Bireysel Şefkat ve Kesintisiz Destek",
          desc: "Her hastanın öyküsünü kendine özel kabul eder. Tedavi sürecinin her adımında tıbbi otorite ile insani şefkati harmanlayarak hastalarına ve ailelerine güçlü bir güven aşılar."
        }
      ]
    },
    international: {
      title: "Uluslararası Hastalar İçin Sağlık Turizmi",
      subtitle: "Güvenli ve Konforlu Tedavi Süreci",
      desc: "Ülkemizin tıp alanındaki öncü konumunu, jinekolojik onkoloji alanındaki yüksek cerrahi uzmanlığımızla birleştiriyoruz. Dünyanın farklı ülkelerinden gelen hastalarımıza kendi dillerinde kesintisiz ve dünya standartlarında destek sunuyoruz.",
      bullet1: "Ana Dilde Tıbbi Danışmanlık ve Raporlama (Arapça, Almanca, Rusça, Türkçe)",
      bullet2: "Havalimanı VIP Transfer ve Otel Konaklama Organizasyonu",
      bullet3: "Tedavi Sürecinde Kişisel Tercüman ve 7/24 Kesintisiz İletişim Hattı",
      cta: "WhatsApp Üzerinden Ön Değerlendirme Alın"
    },
    contact: {
      title: "Randevu & İletişim",
      subtitle: "Tedaviniz ve Takibiniz İçin Adım Atın",
      nameLabel: "Ad Soyadı",
      emailLabel: "E-Posta Adresi",
      phoneLabel: "Telefon Numarası",
      serviceLabel: "İlgilenilen Tedavi & Uzmanlık",
      messageLabel: "Kısa Mesajınız & Şikayetiniz",
      submitBtn: "Randevu Talebi Gönder",
      addressTitle: "Klinik Adresi",
      addressDetails: "Valona Towers Rezidans, Kat: 12, Daire: 84, Nişantaşı, Şişli / İstanbul",
      phoneNum: "+90 (532) 123 45 67",
      emailAddress: "info@dribrahem.com",
      workingHoursTitle: "Çalışma Saatleri",
      workingHoursDetails: "Pazartesi - Cumartesi: 09:00 - 18:00 (Pazar: Kapalı)",
      successTitle: "Randevu Talebiniz Alındı!",
      successDesc: "Sayın müşterimiz, talebiniz Dr. Canbulut'un uluslararası hasta koordinasyon ekibine başarıyla iletildi. En geç birkaç saat içerisinde sizinle tercih ettiğiniz dilde iletişime geçeceğiz.",
      closeBtn: "Kapat"
    },
    whatsapp: {
      agentName: "Dr. Canbulut Uluslararası Destek",
      agentStatus: "Çevrim içi • Genellikle anında yanıt verir",
      welcomeMsg: "Merhaba! Op. Dr. İbrahim Ethem Canbulut web sitesine hoş geldiniz. Tedavi, kolposkopi, kanser taraması veya sağlık turizmi paketleri hakkında size nasıl yardımcı olabilirim?",
      placeholder: "Lütfen sorunuzu yazın...",
      sendBtn: "Gönder"
    }
  },
  ar: {
    hero: {
      title: "الجراحة الدقيقة والرعاية الشاملة لأورام وأمراض النساء",
      subtitle: "الأخصائي المتميز د. إبراهيم أدهم جان بولوت - أخصائي أمراض النساء والتوليد وجراحة أورام النساء (سرطانات الجهاز التناسلي الأنثوي). نجمع بين الدقة الأكاديمية والمهارة الجراحية الفائقة لتوفير أفضل رعاية رحيمة.",
      cta: "احجز موعدًا الآن",
      alertText: "لا تؤجلي صحتكِ. التشخيص المبكر والتدخل الجراحي الخبير ينقذ الأرواح في الأورام النسائية."
    },
    navigation: {
      home: "الرئيسية",
      about: "من أنا",
      services: "مجالات التخصص",
      whyUs: "لماذا الدكتور جان بولوت؟",
      contact: "الاتصال وحجز المواعيد",
      path: "/ar/home"
    },
    about: {
      title: "حول الأخصائي د. إبراهيم أدهم جان بولوت",
      subtitle: "خبرة متميزة في جراحة الأورام وصحة المرأة والعمليات المعقدة",
      bio: "الدكتور إبراهيم أدهم جان بولوت هو جراح رائد ذو خبرة واسعة تزيد عن 18 عامًا في جراحة الأورام النسائية والعمليات الدقيقة. يلتزم بتقديم أعلى المعايير الأكاديمية والطبية العالمية باستخدام أحدث التقنيات مثل الجراحة الروبوتية والمنظارية المتقدمة (عبر فتحات صغيرة)، مدموجة برعاية إنسانية دافئة تلبي الاحتياجات الخاصة والسرية لكل مريضة.",
      experienceTitle: "الخبرة الجراحية",
      experienceValue: "18+ عامًا",
      operationsTitle: "عمليات ناجحة",
      operationsValue: "4500+",
      satisfactionTitle: "نسبة رضا المرضى",
      satisfactionValue: "99%",
      expertisePoints: [
        "عضو معتمد لدى الجمعية الأوروبية لأورام النساء (ESGO)",
        "عضو فعال لدى الجمعية التركية لأمراض النساء والتوليد (TJOD)",
        "أعلى الشهادات الرسمية لجراحة الروبوت والمنظار المتطور",
        "مؤلف ومنشورات بحثية في مؤتمرات جراحات الأورام النسائية"
      ]
    },
    services: {
      title: "مجالات التخصص والعلاجات المتاحة",
      subtitle: "حلول طبية متطورة باستخدام أحدث التكنولوجيا الجراحية والعلمية",
      items: [
        {
          id: "oncology",
          title: "جراحة أورام النساء",
          desc: "التشخيص الدقيق والمبكر، عمليات الاستئصال وتصنيف مراحل سرطانات الرحم، عنق الرحم، والمبيض تحت إشراف جراحي عالمي المستوى.",
          details: ["استئصال أورام الرحم المعقدة", "تنظيف أورام المبيض المكثف (Debulking)", "جراحات الحفاظ على عنق الرحم والخصوبة", "جراحة تحديد خلايا الغدد الليمفاوية"]
        },
        {
          id: "laparoscopy",
          title: "الجراحة بالمنظار والروبوتية",
          desc: "عمليات جراحية دقيقة من خلال فتحات صغيرة تضمن تقليل الألم والنزيف وفترة الاستشفاء بشكل ملحوظ مقارنة بالجراحة المفتوحة التقليدية.",
          details: ["استئصال الرحم بالمنظار (Hysterectomy)", "استئصال أورام المبايض بالمنظار المغلق", "الجراحات بمساعدة الروبوت الإلكتروني دافنشي", "استئصال بطانة الرحم الهاجرة العميقة"]
        },
        {
          id: "pregnancy",
          title: "متابعة الحمل عالي الخطورة والولادة",
          desc: "المتابعة والتدخل الطبي السريع في حالات الحمل الصعبة والمعقدة مثل تسمم الحمل، والسكري، والمشيمة المنزاحة بهدف حماية الأم والطفل.",
          details: ["مراقبة الحمل الحرجة والدقيقة والتوائم", "دراسة الجنين بالموجات فوق الصوتية التفصيلية", "إجراء وتأمين ولادة طبيعية وقيصرية آمنة", "تقديم الرعاية لأمهات يعانين من أمراض مزمنة"]
        },
        {
          id: "hpv",
          title: "علاج فيروس الورم الحليمي وعنق الرحم",
          desc: "الفحوصات الوقائية لفيروس HPV المسبب الرئيسي لسرطان عنق الرحم، وعلاج الثآليل التناسلية وإجراء تنظير المهبل المكبر.",
          details: ["فحص تنظير المهبل المكبر (Kolposkopi)", "تحليل وفلترة فيروس HPV لتحديد الخطورة", "عمليات لقص النسيج التالف بالكهرباء (LEEP)", "برامج تحصين اللقاحات المضادة لفيروس HPV"]
        },
        {
          id: "myoma",
          title: "استئصال الألياف والأكياس المبيضية",
          desc: "إزالة الألياف الكبيرة والعميقة وأكياس المبايض بدقة فائقة مع الحفاظ الكامل على نسيج الرحم وقدرة المرأة الإنجابية والخصوبة المستقبلية.",
          details: ["استئصال الأورام الليفية الصعبة (Myomectomy)", "عمليات كيس المبيض مع الحفاظ على التبويض", "إزالة بطانة الرحم المهاجرة بالمنظار", "تقييم الأكياس المشتبه في تحولها الخبيث"]
        }
      ]
    },
    whyUs: {
      title: "لماذا الدكتور إبراهيم أدهم جان بولوت؟",
      subtitle: "نركز على التميز الجراحي والشعور كعائلة واحدة",
      items: [
        {
          title: "دقة استثنائية في جراحة الأورام",
          desc: "إدراكًا منا بأن كل مليمتر يفرق في جراحة السرطان، نسعى لإزالة الأورام والأنسجة الخبيثة بالكامل مع المحافظة والأولوية لتأمين حيوية الأعضاء."
        },
        {
          title: "تقنيات الحد الأدنى من التدخل الجراحي",
          desc: "خبرة متطورة في تقليل فترات الإقامة بالمستشفى وتجنب الندبات الكبيرة عبر توفير أعلى بروتوكولات المنظار والروبوت حداثةً وأمانًا."
        },
        {
          title: "رعاية إنسانية تعزز الثقة والاطمئنان",
          desc: "نعتبر قصة كل مريضة فريدة ولا تشبه غيرها. ندعم عائلات المريضات بالحب، الشفافية المطلقة والشرح العلمي المبسط في هذا الطريق الاستشفائي."
        }
      ]
    },
    international: {
      title: "السياحة العلاجية للمرضى الدوليين",
      subtitle: "رحلة علاجية خالية من المتاعب في إسطنبول",
      desc: "نجمع بين تميز تركيا في القطاع الطبي والخبرة الجراحية النادرة للدكتور جان بولوت في أورام النساء. نوفر رعاية شاملة متكاملة وبلغتكم للمرضى الوافدين من خارج تركيا.",
      bullet1: "استشارات طبية، ومترجمين متصلين بلغتكم بكل خطوة (العربية والروسية)",
      bullet2: "ترتيبات الاستقبال VIP من المطار وحجوزات الفنادق الفاخرة",
      bullet3: "مرافقة طبية وتواصل دائم 24/7 طوال فترة العلاج وما بعد السفر",
      cta: "احصل على استشارة أولية عبر WhatsApp الآن"
    },
    contact: {
      title: "الاتصال والمواعيد",
      subtitle: "ابدئي خطوتك الأولى نحو العافية والسلامة اليوم",
      nameLabel: "الاسم الكامل",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "رقم الهاتف",
      serviceLabel: "نوع الاستشارة أو التخصص",
      messageLabel: "ملخص الحالة أو الشكوى الطبية",
      submitBtn: "إرسال طلب الحجز",
      addressTitle: "عنوان العيادة الإسطنبولية",
      addressDetails: "أبراج فالونا السكنية، الطابق: 12، مكتب: 84، نيشانتاشي، شيشلي / إسطنبول",
      phoneNum: "+90 (532) 123 45 67",
      emailAddress: "info@dribrahem.com",
      workingHoursTitle: "ساعات العمل الرسمية",
      workingHoursDetails: "الاثنين - السبت: 09:00 صباحًا - 06:00 مساءً (الأحد: مغلق)",
      successTitle: "لقد تم استلام طلب موعدكِ بنجاح!",
      successDesc: "عزيزتي المريضة، تم إيصال معلوماتك إلى قسم التنسيق الدولي والمواعيد لدى الدكتور جان بولوت بنجاح. سيتواصل معك أحد منسقينا بلغتكِ المفضلة خلال ساعات قليلة لوضع الخطة الطبية.",
      closeBtn: "إغلاق"
    },
    whatsapp: {
      agentName: "فريق الدعم الدولي للدكتور جان بولوت",
      agentStatus: "متصل حالياً • رد فوري ومباشر",
      welcomeMsg: "مرحباً بكِ! في موقع الدكتور إبراهيم أدهم جان بولوت. كيف يمكننا مساعدتكِ بخصوص جراحات الأورام، الفحص المبكر لعنق الرحم، تنظير المهبل أو باقات العلاج الدولي؟",
      placeholder: "اكتبِ استفساركِ هنا...",
      sendBtn: "إرسال"
    }
  },
  de: {
    hero: {
      title: "Präzise Onkologische Chirurgie & Ganzheitliche Gynäkologie",
      subtitle: "Op. Dr. İbrahim Ethem Canbulut - Spezialist für Gynäkologie, Geburtshilfe und Gynäkologische Onkologie (Krebschirurgie bei Frauen). Akademische Präzision, chirurgische Exzellenz und ein hohes Maß an Empathie.",
      cta: "Jetzt Termin Vereinbaren",
      alertText: "Zögern Sie Ihre Gesundheit nicht hinaus. Eine frühzeitige Diagnose und hochqualifizierte onkologische Chirurgie retten Leben."
    },
    navigation: {
      home: "Startseite",
      about: "Über mich",
      services: "Leistungen",
      whyUs: "Warum Dr. Canbulut?",
      contact: "Kontakt & Termin",
      path: "/de/startseite"
    },
    about: {
      title: "Über Op. Dr. İbrahim Ethem Canbulut",
      subtitle: "Herausragende Erfahrung in der gynäkologischen Krebschirurgie",
      bio: "Op. Dr. İbrahim Ethem Canbulut ist ein klinisch erfahrener und wissenschaftlich engagierter Spezialist auf dem Gebiet der gynäkologischen Onkologie und komplexen weiblichen Beckenchirurgie. Mit über 18 Jahren praktischer Erfahrung verbindet er erstklassiges akademisches Wissen mit fortschrittlichen laparoskopischen und robotischen Verfahren, um betroffenen Frauen eine sichere, leitliniengerechte und zutiefst mitfühlende Behandlung anzubieten.",
      experienceTitle: "Chirurgische Praxis",
      experienceValue: "18+ Jahre",
      operationsTitle: "Erfolgreiche OPs",
      operationsValue: "4500+",
      satisfactionTitle: "Zufriedenheit",
      satisfactionValue: "99%",
      expertisePoints: [
        "Akkreditiertes Mitglied der Europäischen Gesellschaft für Gynäkologische Onkologie (ESGO)",
        "Aktives Mitglied der Türkischen Gesellschaft für Gynäkologie und Geburtshilfe (TJOD)",
        "Zertifizierter Experte für minimal-invasive, roboterassistierte Chirurgie (daVinci System)",
        "Zahlreiche Fachpublikationen und Vorträge auf internationalen Krebskongressen"
      ]
    },
    services: {
      title: "Spezialgebiete & Behandlungsschwerpunkte",
      subtitle: "Fortschrittliche minimal-invasive Verfahren und onkologische Präzision",
      items: [
        {
          id: "oncology",
          title: "Gynäkologische Onkologie",
          desc: "Frühdiagnose, stadiengerechte Resektionen und interdisziplinäre chirurgische Behandlung von Krebserkrankungen der Gebärmutter (Endometrium), des Gebärmutterhalses (Zervix) und der Eierstöcke (Ovarien).",
          details: ["Umfassende Zervixkarzinom-Eingriffe", "Erweiterte Tumorentfernung (Debulking) bei Ovarialkarzinom", "Fertilitätserhaltende laparoskopische Tumorresektionen", "Wächterlymphknoten-Verfahren (Sentinel-Node-Biopsie)"]
        },
        {
          id: "laparoscopy",
          title: "Laparoskopische und Robotische Chirurgie",
          desc: "Schonende Operationen durch kleinste Zugänge. Diese minimal-invasiven Verfahren sorgen für deutlich geringere Schmerzen, weniger Blutverlust und eine sehr schnelle Mobilisation.",
          details: ["Laparoskopische Gebärmutterentfernung (Hysterektomie)", "Schonende robotergestützte Krebseingriffe", "Chirurgische Sanierung tief infiltrierender Endometriose", "Mikro-laparoskopische Diagnostik"]
        },
        {
          id: "pregnancy",
          title: "Risikoschwangerschaft & Geburtshilfe",
          desc: "Medizinische engmaschige Begleitung von werdenden Müttern mit Vorerkrankungen, Gestationsdiabetes oder Plazenta-Anomalien zum maximalen Schutz von Mutter und Kind.",
          details: ["Überwachung bei Hochrisikoschwangerschaften", "Feindiagnostik und Doppler-Sonographie", "Sichere Durchführung natürlicher und operativer Entbindungen", "Management präpartaler Komplikationen"]
        },
        {
          id: "hpv",
          title: "HPV-Therapie und Kolposkopie",
          desc: "Kompetente Diagnostik bei Infektionen mit humanen Papillomviren (HPV). Die Kolposkopie dient der vergrößerten visuellen Abklärung von auffälligen Abstrichen (Dysplasiesprechstunde).",
          details: ["Präzise mikrokolposkopische Beurteilung", "HPV-DNA-Abstriche & Risikogruppen-Typisierung", "Gewebeschonende Schlingenentfernungen (LEEP/Konisation)", "HPV-Impfberatung für nachhaltigen Schutz"]
        },
        {
          id: "myoma",
          title: "Myom- und Zystenoperationen",
          desc: "Fachgerechte und oft absolut reproduktionserhaltende Schälung von komplexen oder großen gutartigen Tumoren (Myomen) sowie die Behandlung von Ovarialzysten.",
          details: ["Uterus- und fertilitätsschonende Myomektomie", "Enukleation von komplexen Eierstockzysten", "Laparoskopische Zystenentfernungen", "Präzise Abklärung suspekter Ovarialtumoren"]
        }
      ]
    },
    whyUs: {
      title: "Warum Dr. İbrahim Ethem Canbulut?",
      subtitle: "Maximale onkologische Gründlichkeit und empathische Begleitung",
      items: [
        {
          title: "Onkologisch operative Präzision",
          desc: "Jeder Millimeter zählt in der Tumoronkologie. Dr. Canbulut strebt nach einer radikalen Tumorentfernung, während er gesunde Strukturen und die Fruchtbarkeit bestmöglich schont."
        },
        {
          title: "Fortschrittlichste minimal-invasive Verfahren",
          desc: "Überlegene Expertise in robotergestützter und laparoskopischer Chirurgie sorgt für ein Minimum an postoperativen Beschwerden und ästhetisch makellose Resultate."
        },
        {
          title: "Globale State-of-the-Art Medizin & Empathie",
          desc: "Er begegnet seinen Patientinnen auf Augenhöhe und kombiniert führende internationale Leitlinien (S3, ESGO) mit einer ehrlichen, schützenden Fürsorge."
        }
      ]
    },
    international: {
      title: "Gesundheitstourismus für internationale Patientinnen",
      subtitle: "Premium-Betreuung in Istanbul ohne Sprachbarrieren",
      desc: "Wir verbinden das weltbekannte medizintechnische Niveau Istanbuls mit der international anerkannten onkologischen Chirurgie-Expertise von Dr. Canbulut. Ein engagiertes deutschsprachiges Team begleitet Sie.",
      bullet1: "Komplette medizinische Beratung, Übersetzung von Berichten & Befunden",
      bullet2: "VIP-Flughafentransfer sowie Buchung von Premium-Unterkünften",
      bullet3: "Persönliche mehrsprachige Begieitung 24/7 während Ihres gesamten Aufenthalts",
      cta: "Unverbindliche Ersteinschätzung via WhatsApp anfordern"
    },
    contact: {
      title: "Kontakt & Terminvereinbarung",
      subtitle: "Nehmen Sie Kontakt auf für eine sichere und exzellente Behandlung",
      nameLabel: "Vollständiger Name",
      emailLabel: "E-Mail-Adresse",
      phoneLabel: "Telefonnummer",
      serviceLabel: "Gewünschte Behandlung / Fachbereich",
      messageLabel: "Ihre Nachricht oder medizinische Beschwerde",
      submitBtn: "Terminanfrage absenden",
      addressTitle: "Klinikadresse",
      addressDetails: "Valona Towers Rezidans, Stock: 12, App. 84, Nişantaşı, Şişli / Istanbul",
      phoneNum: "+90 (532) 123 45 67",
      emailAddress: "info@dribrahem.com",
      workingHoursTitle: "Sprechzeiten",
      workingHoursDetails: "Montag - Samstag: 09:00 - 18:00 Uhr (Sonntag: Geschlossen)",
      successTitle: "Ihre Anfrage wurde erfolgreich übermittelt!",
      successDesc: "Sehr geehrte Patientin, Ihre Nachricht wurde an das internationale Koordinierungsteam von Dr. Canbulut weitergeleitet. Ein Spezialist wird sich in Kürze auf Deutsch bei Ihnen melden, um das weitere Vorgehen zu besprechen.",
      closeBtn: "Schließen"
    },
    whatsapp: {
      agentName: "Dr. Canbulut - International Support",
      agentStatus: "Online • Antwortet in der Regel sofort",
      welcomeMsg: "Guten Tag! Herzlich willkommen auf der Infoseite von Op. Dr. İbrahim Ethem Canbulut. Wie können wir Ihnen bezüglich gynäkologischer Onkologie, minimal-invasiver Chirurgie oder unseren Patientenservices in Istanbul helfen?",
      placeholder: "Nachricht schreiben...",
      sendBtn: "Senden"
    }
  },
  ru: {
    hero: {
      title: "Высокоточная онкохирургия и забота о женском здоровье",
      subtitle: "Оп. Др. Ибрагим Этхем Джанбулут — специалист по акушерству, гинекологии и онкогинекологии (лечение женских онкозаболеваний). Академическая точность, передовые хирургические навыки и чуткое ведение на пути к выздоровлению.",
      cta: "Записаться на прием",
      alertText: "Не откладывайте заботу о здоровье. Ранняя диагностика онкогинекологических заболеваний и своевременная операция спасают жизнь."
    },
    navigation: {
      home: "Главная",
      about: "О докторе",
      services: "Услуги",
      whyUs: "Почему мы?",
      contact: "Контакты & Запись",
      path: "/ru/glavnaya"
    },
    about: {
      title: "Об Оп. Др. Ибрагиме Этхеме Джанбулуте",
      subtitle: "Академический подход и выдающийся опыт в лечении женского рака",
      bio: "Оп. Др. Ибрагим Этхем Джанбулут — гинеколог, хирург-онколог международного уровня, посвятивший более 18 лет спасению женских жизней при онкологических патологиях репродуктивной системы. Доктор мастерски владеет передовыми методами лапароскопической и роботизированной хирургии с сохранением фертильности. Он сочетает хирургическую точность, строгую приверженность доказательной медицине и чуткое, доброжелательное отношение к каждой пациентке.",
      experienceTitle: "Хирургический опыт",
      experienceValue: "18+ лет",
      operationsTitle: "Успешных операций",
      operationsValue: "4500+",
      satisfactionTitle: "Уровень доверия",
      satisfactionValue: "99%",
      expertisePoints: [
        "Сертифицированный член Европейского общества гинекологической онкологии (ESGO)",
        "Активный член Турецкой ассоциации гинекологии и акушерства (TJOD)",
        "Официальный сертификат на проведение роботизированных операций (daVinci)",
        "Международные исследовательские публикации и выступления на онкоконференциях"
      ]
    },
    services: {
      title: "Специализация и медицинские услуги",
      subtitle: "Инновационные технологии и деликатные хирургические решения",
      items: [
        {
          id: "oncology",
          title: "Гинекологическая онкология",
          desc: "Ранняя диагностика, стадирование и прецизионное удаление злокачественных новообразований матки (эндометрия), шейки матки и яичников по мировым стандартам.",
          details: ["Операции при раке тела матки", "Циторедуктивные операции при раке яичников (Debulking)", "Органосберегающее лечение начального рака шейки матки", "Биопсия сигнальных лимфоузлов (Sentinel Node)"]
        },
        {
          id: "laparoscopy",
          title: "Лапароскопическая и роботизированная хирургия",
          desc: "Микрохирургические щадящие операции через проколы, обеспечивающие отсутствие больших шрамов, минимальный болевой синдром и быстрое возвращение к жизни.",
          details: ["Закрытое удаление матки (лапароскопическая гистерэктомия)", "Робот-ассистированные операции при опухолях органов малого таза", "Удаление тяжелых инфильтративных форм эндометриоза", "Органосохраняющая малоинвазивная хирургия"]
        },
        {
          id: "pregnancy",
          title: "Ведение беременностей высокого риска",
          desc: "Экспертное наблюдение беременностей, сопровождающихся системной патологией матери, преэклампсией, пренатальным диабетом или аномалиями плаценты.",
          details: ["Контроль беременностей с сопутствующими заболеваниями", "Экспертное УЗИ плода и допплерография", "Безопасное и психологически комфортное родоразрешение", "Ведение многоплодной беременности"]
        },
        {
          id: "hpv",
          title: "Лечение ВПЧ и кольпоскопия",
          desc: "Диагностика типов вируса папилломы человека (ВПЧ) высокого риска, лазерное удаление кондилом, расширенное исследование шейки матки под микроскопом.",
          details: ["Кольпоскопия экспертного класса", "ВПЧ-DNA тесты, определение онкогенных генотипов", "Органосберегающая петлевая эксцизия (LEEP/конизация)", "Научно обоснованная вакцинация против ВПЧ"]
        },
        {
          id: "myoma",
          title: "Удаление миом и кист яичников",
          desc: "Деликатное удаление крупных и глубоко залегающих миоматозных узлов и доброкачественных кист с сохранением здоровой ткани яичника и матки для будущей беременности.",
          details: ["Миомэктомия любой сложности с сохранением матки", "Цистэктомия (удаление кист яичника с защитой овариального резерва)", "Лечение эндометриоидных кист яичников", "Онкологическая онкоскрининг-оценка сложных кист"]
        }
      ]
    },
    whyUs: {
      title: "Почему Оп. Др. Ибрагим Этхем Джанбулут?",
      subtitle: "Высочайшая онкологическая чистота и чуткое отношение к людям",
      items: [
        {
          title: "Исключительная онкохирургическая точность",
          desc: "В онкологии важен каждый миллиметр. Доктор стремится к максимальной радикальности удаления опухолей, при этом бережно защищая деликатные нервы и сосудистые сплетения."
        },
        {
          title: "Инновационная минимально инвазивная хирургия",
          desc: "Высокая квалификация в области роботизированной хирургии позволяет сводить к минимуму физический стресс для организма, боль и эстетические дефекты."
        },
        {
          title: "Доказательная медицина и теплая поддержка",
          desc: "Мы не оставляем пациента один на один со страхом. Лечение строится строго по международным клиническим рекомендациям в атмосфере поддержки и уюта."
        }
      ]
    },
    international: {
      title: "Медицинский туризм для иностранных граждан",
      subtitle: "Лечение в Стамбуле без языкового барьера",
      desc: "Мы объединяем первоклассное технологическое оснащение госпиталя с уникальным онкологическим опытом д-ра Джанбулута, предлагая скоординированное лечение для пациентов со всего мира.",
      bullet1: "Медицинский переводчик, владеющий русским языком, сопровождающий вас",
      bullet2: "Помощь в размещении в отелях 4/5* и организация VIP-трансфера из аэропорта",
      bullet3: "Онлайн-консультации перед поездкой и круглосуточная поддержка 24/7",
      cta: "Получить бесплатную предварительную онлайн-консультацию"
    },
    contact: {
      title: "Запись на прием & Контакты",
      subtitle: "Сделайте уверенный шаг к вашему выздоровлению",
      nameLabel: "Ваше имя и фамилия",
      emailLabel: "Адрес эл. почты",
      phoneLabel: "Номер телефона (с кодом)",
      serviceLabel: "Интересующее направление лечения",
      messageLabel: "Ваши симптомы, диагноз или вопрос",
      submitBtn: "Отправить запрос на запись",
      addressTitle: "Адрес клиники",
      addressDetails: "Valona Towers Rezidans, Этаж: 12, Офис: 84, Нишанташи, Шишли / Стамбул",
      phoneNum: "+90 (532) 123 45 67",
      emailAddress: "info@dribrahem.com",
      workingHoursTitle: "Часы работы",
      workingHoursDetails: "Понедельник - Суббота: 09:00 - 18:00 (Воскресенье: Выходной)",
      successTitle: "Ваш запрос успешно отправлен!",
      successDesc: "Уважаемая пациентка, ваши данные приняты в международный отдел доктора Джанбулута. Наш русскоговорящий координатор свяжется с вами по указанному телефону или мессенджеру в течение ближайших часов.",
      closeBtn: "Закрыть"
    },
    whatsapp: {
      agentName: "Русскоязычная помощь Д-ра Джанбулута",
      agentStatus: "В сети • Отвечает практически мгновенно",
      welcomeMsg: "Здравствуйте! Приветствуем вас на официальной странице Оп. Др. Ибрагима Этхема Джанбулута. Как мы можем помочь вам в вопросах лечения онкогинекологии, лапароскопии или организации приезда в Стамбул?",
      placeholder: "Введите ваше сообщение...",
      sendBtn: "Отправить"
    }
  }
};
