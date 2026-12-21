(() => {
  "use strict";

  /* -------------------------------------------------------------
     1. CHAPTER CATALOG & CONTENT (OPTION B ORDER · ZERO NDA LEAKS)
     ------------------------------------------------------------- */
  const ALL_CHAPTERS = [
    { id: "chapter-0", key: "overview", cats: ["all"], hue: 214, label: { tr: "Genel", en: "Overview" } },
    { id: "chapter-aura", key: "aura", cats: ["product"], hue: 202, label: { tr: "Aura New Tab", en: "Aura New Tab" } },
    { id: "chapter-exslm", key: "exslm", cats: ["ai"], hue: 216, label: { tr: "ExSLM", en: "ExSLM" } },
    { id: "chapter-flowreid", key: "flowreid", cats: ["cv"], hue: 38, label: { tr: "FlowReID", en: "FlowReID" } },
    { id: "chapter-kargo", key: "kargo", cats: ["cv"], hue: 152, label: { tr: "KargoVision", en: "KargoVision" } },
    { id: "chapter-yeelight", key: "yeelight", cats: ["product"], hue: 24, label: { tr: "Yeelight Studio", en: "Yeelight Studio" } },
    { id: "chapter-more", key: "more", cats: ["product", "ai"], hue: 268, label: { tr: "Baykuş & Diğerleri", en: "Baykuş & More" } },
    { id: "chapter-vault", key: "vault", cats: ["all"], hue: 46, secret: true, label: { tr: "After Hours", en: "After Hours" } }
  ];

  const I18N = {
    tr: {
      pageTitle: "Kerem Ataç — Yapay Zekâ, Görüntü İşleme ve Yazılım Portfolyosu",
      brandSub: "Bilgisayar Mühendisliği · AI & Ürün",
      navWork: "İşler",
      navInfo: "Hakkımda",
      depthShowcase: "Vitrin",
      depthTech: "Teknik",
      dialHint: "Kaydır · ↑↓",
      heroEyebrow: "İstanbul · Bahar 2027 Tam Zamanlı Müsait",
      heroTitle: 'Net gören sistemler ve <span class="serif-glow">sakin arayüzler</span> kuruyorum.',
      heroLead: "<strong>MEF Üniversitesi</strong> Bilgisayar Mühendisliği 4. sınıf öğrencisiyim (Veri Bilimi &amp; Yapay Zekâ yan dalı tamamlandı). <strong>Türkiye İş Bankası MasterClass</strong> ve <strong>Microsoft Türkiye</strong> deneyimlerimin yanında; gerçek problemler çözen yapay zekâ, görüntü işleme sistemleri ve her gün bizzat kullandığım ürünler geliştiriyorum.",
      heroStart: "Projeleri Keşfet ↓",
      copyEmail: "E-postayı Kopyala",
      switchToTech: "Teknik Görünüm ↗",
      catFilterLabel: "Kategori",
      catAll: "Tümü",
      catAi: "Yapay Zekâ & Veri",
      catCv: "Görüntü İşleme",
      catProduct: "Ürün & Arayüz",
      kpi1: "ExSLM Recall@5 · 0/39 yetki sızıntısı",
      kpi2: "FlowReID MOT17 · −%8.5 kimlik kaybı",
      kpi3: "KargoVision YOLO11s-OBB mAP@50",
      kpi4Val: "Yayında",
      kpi4: "Baykuş AI Chrome Web Store · 210K ETL",
      expandBtn: "Büyüt ⤢",
      loopAuto: "⏸ Oto",
      loopPaused: "▶ Oynat",
      openAblationInline: "Ablasyon & Mimari ↗",
      openBatchInline: "GPU Benchmark'ı aç ↗",
      auraEyebrow: "Chrome Eklentisi · Liquid Expressive UI",
      auraDescShort: "Chrome'un standart yeni sekme ekranını beğenmediğim için kendi günlük çalışma alanımı sıfırdan tasarladım. Canlı medya kontrolü, odak zamanlayıcısı, hızlı arama ve seçilen duvara göre tüm cam tonlarını otomatik ayarlayan dinamik tema motoruyla çalışıyor. Aşağıdan temaları canlı deneyebilirsin.",
      auraDescTech: "Sıfır framework ile yazılmış Chrome Manifest V3 eklentisi (v3.2.1): 4 katmanlı Apple Liquid Glass, OKLCH --seed-h dinamik renk motoru, native Popover &amp; View Transitions API, Zero-CLS Frame-1 hidrasyonu ve ~%0 boşta CPU.",
      auraBadge1: "5 Dinamik Tema",
      auraBadge2: "Aktif Günlük Kullanım",
      auraTip1: "<strong>4 KATMANLI OPTİK CAM</strong>Buzlu arka plan, kenar ışık yansıması ve imleci takip eden parlama; okuma alanını bulandırmadan derinlik verir.",
      auraTip2: "<strong>CANLI MEDYA &amp; ODAK DOCK'U</strong>Açık sekmelerdeki müziği kontrol eder, notlar ve Pomodoro zamanlayıcıyı tek cam çubukta toplar.",
      exslmEyebrow: "Kurum İçi Türkçe RAG · Bitirme Projesi · Ara 2026",
      exslmTitle: 'ExSLM — <span class="serif-glow">verisi dışarı çıkmayan yapay zekâ.</span>',
      exslmDescShort: "Hassas kurumsal belgelerin tek bir yerel sunucudan dışarı çıkmadan aranıp cevaplanmasını sağlayan Türkçe RAG platformu. Yazım hatalı sorularda bile doğru belgeyi bulur, yanıtın yanına kaynak PDF'i açıp ilgili satırları sarı vurgular ve rol yetkisi olmayan belgeleri tamamen gizler.",
      exslmDescTech: "Tek bir 24 GB NVIDIA L4 GPU üzerinde çalışan on-premise Türkçe RAG: Docling + MinerU 2.5 OCR, BGE-M3 + Türkçe BM25 + cross-encoder reranker, Qdrant exact int8 RBAC (0/39 sızıntı), çoklu yerel model yönlendirme ve 654 soruluk çift hakem değerlendirme paketi.",
      exslmBadge1: "PDF Satır Vurgulama",
      exslmBadge2: "0/39 Yetki Sızıntısı",
      exslmTip1: "<strong>SİNYAL 01 · CANLI KAYNAK VURGULAMA</strong>Yanıt her zaman [1] belge referansına bağlanır ve sağdaki PDF görünümünde ilgili satırlar otomatik işaretlenir.",
      exslmTip2: "<strong>YAZIM HATASI TOLERANSI</strong>\"hangi harcaamalar srket tarafinddan gerri odenmez\" gibi bozuk sorgularda bile doğru maddeyi hatasız yakalar.",
      exslmTabChat: "PDF Sohbet",
      exslmTabDocs: "Belgeler & RBAC",
      exslmTabModels: "Model Seçimi",
      exslmTabLogin: "Güvenli Giriş",
      exslmTabArch: "Sistem Mimarisi",
      exslmTabChart: "Recall Grafiği",
      ablationTitle: "İnteraktif Ablasyon Laboratuvarı (440 Rol Filtreli Sorgu · Recall@5)",
      flowEyebrow: "Çoklu Kamera Görüntü İşleme · Ara 2026",
      flowTitle: 'FlowReID — <span class="serif-glow">kalabalıkta kesintisiz takip.</span>',
      flowDescShort: "Kalabalık kameralarda kişileri gerçek zamanlı tespit edip takip eden, sanal kapıdan geçenleri sayan ve kameraya çarpma/kayma olduğunda otomatik fark eden görüntü işleme sistemi. Farklı kameralar arasında geçiş yaparak canlı çıktıları inceleyebilirsin.",
      flowDescTech: "RF-DETR@768 + BoT-SORT + OSNet-x1.0 tracklet birleştirme hattı (44.1 FPS, −%8.5 IDSW, 0.813 Gate F1), ORB+RANSAC kamera kayma koruması (0.09 px MAE) ve Market-1501 üzerinde 3-seed ViT-B/16 vs. OSNet gecikme tersine dönüşü (B=1 vs B=64) çalışması.",
      flowBadge1: "44.1 FPS Gerçek Zamanlı",
      flowBadge2: "Kamera Kayma Koruması",
      flowTip1: "<strong>SİNYAL 02 · SANAL KAPI &amp; AYAK ÇAPASI</strong>Kişilerin ayak noktası izlenerek kalabalık örtüşmelerinde çift sayım önlenir.",
      flowTip2: "<strong>KAMERA KAYMA KORUMASI</strong>Kamera açısı milimetrik bile oynasa (0.09 px) sistem bunu fark edip hatalı sayımı durdurur.",
      invTitle: "Batch=1 vs Batch=64 Hız Tersine Dönüşü (Market-1501 · L4 bf16)",
      batchB1: "Batch = 1 (Tekli)",
      batchB64: "Batch = 64 (Kalabalık)",
      kargoEyebrow: "Gerçek Hayat Görüntü İşleme & Adres Otomasyonu",
      kargoTitle: 'KargoVision — <span class="serif-glow">yığın içindeki her paketi görmek.</span>',
      kargoDescShort: "E-ticaret kargo çıkışlarında onlarca paketi tek fotoğraftan sayan, yamuk etiketleri okuyup aynı alıcıya giden paketleri otomatik birleştiren özel eğitilmiş görme aracı. Yanındaki Adres Normalizasyon Stüdyosu ise dağınık WhatsApp mesajlarını temizleyip termal barkod etiketi basıyor.",
      kargoDescTech: "Kendi topladığım kargo veri setiyle fine-tune edilmiş YOLO11s-OBB (1024 px + SAHI, %99.37 mAP@50, %98.15 Recall), 4-köşe perspektif düzeltme + yerel OCR + 4-sinyalli alıcı eşleştirme ve sıfır kişisel veri çıkışlı (971/972 maskeleme) Zebra ZPL / MyDHL+ stüdyosu.",
      kargoBadge1: "%99.4 Etiket Tespiti",
      kargoBadge2: "%100 Yerel Gizlilik",
      kargoTip1: "<strong>SİNYAL 03 · AÇILI ETİKET OKUMA</strong>Farklı açılardaki kargo etiketlerini döndürerek düzeltir ve yerel olarak okur (%99.37 mAP@50).",
      kargoTip2: "<strong>AYNI ALICI BİRLEŞTİRME (GRP-01)</strong>Aynı kişiye ait birden fazla paketi otomatik gruplayıp karışık gönderimleri engeller.",
      kargoTabDet: "Tespit Stüdyosu",
      kargoTabDup: "Tekrar & Eşleştirme",
      kargoTabZpl: "Adres & Zebra ZPL",
      yeeEyebrow: "Masaüstü Uygulaması · Akıllı Aydınlatma & Ses",
      yeeTitle: 'Yeelight Studio — <span class="serif-glow">odadaki ışığı kodlamak.</span>',
      yeeDescShort: "Evimdeki akıllı lambayı Windows üzerinden telefon açmadan yönetmek için geliştirdiğim masaüstü stüdyosu. Bilgisayarda çalan müziğin ritmine göre canlı ışık tepkisi veriyor, ekrandaki baskın renklere göre Ambilight oluşturuyor ve gün döngüsüne göre ışık tonunu ayarlıyor.",
      yeeDescTech: "Electron + Node.js ile çift protokol LAN kontrolü (SSDP/TCP + şifreli MiIO yedeği), mikrofon gerektirmeyen Windows WASAPI loopback FFT ses işleme (AGC + 18 FPS akış) ve 21:9 sinema şeridi algılayan algısal Ekran Ambilight motoru.",
      yeeBadge1: "Canlı Müzik Tepkisi",
      yeeBadge2: "Ekran Ambilight",
      yeeTip1: "<strong>MİKROFONSUZ SES SENKRONU</strong>Oda gürültüsünden etkilenmeden doğrudan Windows sistem sesini dinleyip lambaya yumuşak ışık geçişi gönderir.",
      yeeTabFft: "Ses Işığı",
      yeeTabCtrl: "Işık Kontrolü",
      yeeTabScene: "Sahneler",
      moreEyebrow: "Chrome Web Store · AR Vizyon · Veri Platformları",
      moreTitle: 'Yayında olanlar ve <span class="serif-glow">diğer projeler.</span>',
      moreTabBaykus: "Baykuş · Chrome Store",
      moreTabTraffic: "İstanbul Trafik Analizi",
      baykusLink: "Chrome Web Store ↗",
      mini1: "Ders içi yapay zekâ asistanlı öğrenme platformu (FastAPI + PostgreSQL/Supabase, 5 kişilik Scrum ekibi).",
      mini2: "WhatsApp, Instagram ve TikTok mesajlarından otomatik sipariş yöneten Cloudflare Workers + D1 ajanı.",
      mini3: "Tetikleyiciler, paketler ve veri bütünlüğü kurallarıyla tasarlanmış 3NF Oracle PL/SQL bordro sistemi.",
      privateBuild: "Özel Ticari Proje",
      vaultEyebrow: "?? — Kadran Sonu · Keşif Kasası",
      vaultTitle: 'Şartnamenin <span class="serif-glow">ötesinde.</span>',
      vaultUnlockBtn: "Kasayı Aç",
      vaultLockedCopy: "Detayları fark edenler için küçük bir sürpriz: <strong>ExSLM</strong>, <strong>FlowReID</strong> ve <strong>KargoVision</strong> görsellerindeki 3 parlayan sinyal noktasını yakala — ya da <strong>⌘K</strong>'ya <em>Person of Interest</em>, <em>Doctor Who</em>, <em>One Piece</em>, <em>Dexter</em> veya <em>Rick &amp; Morty</em>'den gizli bir kelime yaz; OKLCH Atmosfer Kilidi ve Mühendislik Kuralları açılsın.",
      vaultUnlockedCopy: "<strong>Erişim Açıldı.</strong> Aşağıdan sevdiğim dizilerden ilham alan OKLCH atmosfer tonlarından birini tüm siteye kilitleyebilir veya kod yazarken sadık kaldığım 5 temel kurala göz atabilirsin.",
      dimTitle: "OKLCH Atmosfer Kilidi (Seçtiğin Ton Tüm Siteye Uygulanır)",
      dimAuto: "Otomatik (Kadranı İzle)",
      rulesTitle: "The Code — 5 Mühendislik Kuralım",
      footerLeft: "© 2026 Kerem Ataç · İstanbul'da el yapımı",
      footerRight: "Sıfır framework · Liquid Expressive UI · Sonraki rota: Bahar 2027",
      infoAboutEyebrow: "Hakkımda",
      infoTitle: 'Yapay zekâ sistemlerini <span class="serif-glow">sakin bir hassasiyetle</span> tasarlıyorum.',
      infoProse: "<p>Ben <strong>Kerem Ataç</strong>; İstanbul'da <strong>MEF Üniversitesi</strong> Bilgisayar Mühendisliği 4. sınıf öğrencisiyim ve Veri Bilimi &amp; Yapay Zekâ yan dalımı tamamladım.</p><p>En çok keyif aldığım yer, <strong>ölçülebilir yapay zekâ / sistem mühendisliği</strong> ile <strong>özenli ürün ve arayüz zanaatinin</strong> kesiştiği nokta. Tek bir GPU'da 440 sorguluk RAG deneyi koşarken duyduğum merakla, kendi Chrome yeni sekme eklentimde 4 katmanlı cam yansıması ve sıfır kayma (Zero-CLS) peşinde koşarken duyduğum merak aynı.</p><p><strong>Bahar 2027</strong> döneminde hiç dersim kalmadığı için <strong>haftada 5 tam gün</strong> zorunlu staj (COMP-399) ve Haziran 2027 mezuniyeti sonrası tam zamanlı AI / Computer Vision / Yazılım Mühendisliği rolleri için müsaitim.</p>",
      infoExpEyebrow: "Deneyim & Eğitim",
      infoStackEyebrow: "Çekirdek Teknoloji Yığını",
      infoContactEyebrow: "İletişim",
      copyEmailFull: "atack@mef.edu.tr Kopyala",
      openMail: "Mail Uygulamasını Aç ↗",
      backToWork: "← Orbital Kadrana Dön",
      cmdkPlaceholder: "Bölüme atla, Vitrin/Teknik değiştir, dil seç veya gizli şifre gir…",
      cmdkNav: "↑↓ Gezin · ↵ Seç",
      cmdkHint: 'İpucu: "finch", "tardis" veya "logpose" dene',
      closeEsc: "Kapat (ESC)"
    },
    en: {
      pageTitle: "Kerem Ataç — AI, Computer Vision & Software Portfolio",
      brandSub: "Computer Engineering · AI & Products",
      navWork: "Work",
      navInfo: "Info",
      depthShowcase: "Showcase",
      depthTech: "Deep Tech",
      dialHint: "Scroll · ↑↓",
      heroEyebrow: "Istanbul · Full-Time Available Spring 2027",
      heroTitle: 'Building systems that <span class="serif-glow">see clearly.</span>',
      heroLead: "Final-year Computer Engineering student at <strong>MEF University</strong> (Minor in Data Science &amp; AI completed). Previously <strong>Türkiye İş Bankası MasterClass</strong> &amp; <strong>Microsoft Türkiye AI Intern</strong>—engineering practical AI/Vision systems and calm, optical-grade software I use daily.",
      heroStart: "Explore Work ↓",
      copyEmail: "Copy Email",
      switchToTech: "Deep Tech Mode ↗",
      catFilterLabel: "Track",
      catAll: "All",
      catAi: "AI & Data",
      catCv: "Computer Vision",
      catProduct: "Products & UI",
      kpi1: "ExSLM Recall@5 · 0/39 RBAC leaks",
      kpi2: "FlowReID MOT17 · −8.5% ID switches",
      kpi3: "KargoVision YOLO11s-OBB mAP@50",
      kpi4Val: "Live",
      kpi4: "Baykuş AI Chrome Web Store · 210K ETL",
      expandBtn: "Expand ⤢",
      loopAuto: "⏸ Auto",
      loopPaused: "▶ Play",
      openAblationInline: "Ablations & Blueprint ↗",
      openBatchInline: "Open GPU benchmark ↗",
      auraEyebrow: "Chrome Extension · Liquid Expressive UI",
      auraDescShort: "I disliked Chrome's cluttered default new tab, so I designed my own calm daily workspace—combining live media controls, focus timer, quick search, and dynamic glass themes that adapt automatically to the wallpaper. Try switching themes live below.",
      auraDescTech: "Zero-framework Chrome Manifest V3 extension (v3.2.1): 4-layer Apple Liquid Glass, OKLCH --seed-h dynamic palette engine, native Popover &amp; View Transitions API, Zero-CLS Frame-1 hydration, and ~0% idle CPU.",
      auraBadge1: "5 Dynamic Themes",
      auraBadge2: "Daily Driver",
      auraTip1: "<strong>4-LAYER OPTICAL GLASS</strong>Frosted backdrop, specular edge rim, and pointer glint—depth without muddying legibility.",
      auraTip2: "<strong>LIVE MEDIA &amp; FOCUS DOCK</strong>Bridges active-tab playback, quick notes, and Pomodoro focus inside one translucent bar.",
      exslmEyebrow: "On-Prem Turkish RAG · Capstone · Dec 2026",
      exslmTitle: 'ExSLM — <span class="serif-glow">private enterprise intelligence.</span>',
      exslmDescShort: "A single-server Turkish enterprise RAG platform where sensitive internal documents never leave the on-premise boundary. Handles noisy typo queries cleanly, opens the source PDF side-by-side with yellow highlighted evidence, and strictly hides unauthorized documents by role.",
      exslmDescTech: "Single-24 GB NVIDIA L4 on-prem RAG: Docling + MinerU 2.5 OCR, BGE-M3 + Turkish BM25 + cross-encoder reranker, Qdrant exact int8 RBAC (0/39 leaks), multi-model local routing, and 654-question dual-judge evaluation suite.",
      exslmBadge1: "Live PDF Highlighting",
      exslmBadge2: "0/39 RBAC Leaks",
      exslmTip1: "<strong>SIGNAL 01 · SIDE-BY-SIDE CITATION</strong>Every answer links to [1] source chunks and highlights the exact matching lines inside the embedded PDF viewer.",
      exslmTip2: "<strong>TYPO-RESILIENT RETRIEVAL</strong>Retrieves the right clause cleanly even from heavily misspelled natural Turkish queries.",
      exslmTabChat: "PDF Chat",
      exslmTabDocs: "Docs & RBAC",
      exslmTabModels: "Model Picker",
      exslmTabLogin: "Secure Login",
      exslmTabArch: "System Blueprint",
      exslmTabChart: "Recall Chart",
      ablationTitle: "Interactive Ablation Lab (440 Role-Filtered Queries · Recall@5)",
      flowEyebrow: "Multi-Camera Computer Vision · Dec 2026",
      flowTitle: 'FlowReID — <span class="serif-glow">tracking across cameras.</span>',
      flowDescShort: "Real-time crowd detection, multi-camera identity tracking, and virtual gate counting with automatic camera-bump protection. Switch between live MOT17 camera feeds below.",
      flowDescTech: "RF-DETR@768 + BoT-SORT + OSNet-x1.0 tracklet stitcher (44.1 FPS, −8.5% IDSW, 0.813 Gate F1), ORB+RANSAC camera-shift guard (0.09 px MAE), and 3-seed ViT-B/16 vs. OSNet batch-size inversion study on L4.",
      flowBadge1: "44.1 FPS Real-Time",
      flowBadge2: "Camera-Shift Guard",
      flowTip1: "<strong>SIGNAL 02 · VIRTUAL GATE &amp; FOOT ANCHORS</strong>Foot-point hysteresis prevents double counts during dense crowd occlusion.",
      flowTip2: "<strong>CAMERA-SHIFT GUARD</strong>Detects camera bumps down to 0.09 px MAE and pauses counting before false triggers.",
      invTitle: "Batch=1 vs Batch=64 Latency Inversion (Market-1501 · L4 bf16)",
      batchB1: "Batch = 1 (Single)",
      batchB64: "Batch = 64 (Crowd)",
      kargoEyebrow: "Edge Computer Vision & Privacy-First Ops",
      kargoTitle: 'KargoVision — <span class="serif-glow">seeing every parcel.</span>',
      kargoDescShort: "Built for real e-commerce shipping workflows: detects dozens of angled parcel labels in a single photo, reads them locally, and automatically groups multi-box orders for the same recipient—paired with a Zebra ZPL address normalizer.",
      kargoDescTech: "Custom fine-tuned YOLO11s-OBB (1024 px + SAHI, 99.37% mAP@50, 98.15% Recall), 4-corner warp + local OCR + 4-signal consolidation, plus a zero-PII-egress (971/972 sentinel) Turkish address parser &amp; ZPL studio.",
      kargoBadge1: "99.4% Label mAP",
      kargoBadge2: "100% Local Privacy",
      kargoTip1: "<strong>SIGNAL 03 · ORIENTED LABEL VISION</strong>Detects rotated shipping labels, rectifies perspective, and runs OCR locally (99.37% peak mAP@50).",
      kargoTip2: "<strong>MULTI-BOX GROUPING (GRP-01)</strong>Flags packages belonging to the same recipient automatically before dispatch.",
      kargoTabDet: "Detection Studio",
      kargoTabDup: "4-Signal Matcher",
      kargoTabZpl: "Address & Zebra ZPL",
      yeeEyebrow: "Desktop App · Smart Lighting & Audio DSP",
      yeeTitle: 'Yeelight Studio — <span class="serif-glow">room light meets DSP.</span>',
      yeeDescShort: "A native Windows Electron controller I built for my own smart lamp: live system-audio beat sync without a microphone, perceptual screen Ambilight for movies and games, and circadian room schedules.",
      yeeDescTech: "Electron + Node.js dual-protocol LAN control (SSDP/TCP + encrypted MiIO), Windows WASAPI loopback FFT with AGC (18 FPS), and perceptual Screen Ambilight with automatic 21:9 letterbox detection.",
      yeeBadge1: "Live Audio Sync",
      yeeBadge2: "Screen Ambilight",
      yeeTip1: "<strong>ZERO-MICROPHONE AUDIO SYNC</strong>Captures clean Windows WASAPI system audio directly for smooth, lag-free lighting transitions.",
      yeeTabFft: "Audio FFT",
      yeeTabCtrl: "Light Control",
      yeeTabScene: "Color Flow",
      moreEyebrow: "Chrome Web Store · AR Vision · Data Platforms",
      moreTitle: 'Live launches &amp; <span class="serif-glow">more builds.</span>',
      moreTabBaykus: "Baykuş · Chrome Store",
      moreTabTraffic: "Istanbul Traffic ETL",
      baykusLink: "Chrome Web Store ↗",
      mini1: "Full-stack AI-assisted learning platform (FastAPI + PostgreSQL/Supabase, 5-person Scrum team).",
      mini2: "Serverless WhatsApp, Instagram & TikTok order automation agent on Cloudflare Workers + D1 SQL.",
      mini3: "3NF Oracle PL/SQL payroll system with triggers, packages, and strict transactional integrity.",
      privateBuild: "Private Commercial Build",
      vaultEyebrow: "?? — Orbital Endstop · Discovery Vault",
      vaultTitle: 'Beyond the <span class="serif-glow">specification.</span>',
      vaultUnlockBtn: "Unlock Vault",
      vaultLockedCopy: "A subtle reward for curious visitors: capture 3 glowing signals across <strong>ExSLM</strong>, <strong>FlowReID</strong>, and <strong>KargoVision</strong>—or open <strong>⌘K</strong> and type a passphrase from <em>Person of Interest</em>, <em>Doctor Who</em>, <em>One Piece</em>, <em>Dexter</em>, or <em>Rick &amp; Morty</em>—to unlock the OKLCH Atmosphere Tuner &amp; Engineering Code.",
      vaultUnlockedCopy: "<strong>Access Granted.</strong> Lock any OKLCH atmosphere inspired by my favorite series across the whole portfolio, or read the five engineering principles I build by.",
      dimTitle: "OKLCH Atmosphere Tuner (Locks Hue Across Portfolio)",
      dimAuto: "Auto (Follow Dial)",
      rulesTitle: "The Code — 5 Engineering Rules",
      footerLeft: "© 2026 Kerem Ataç · Hand-crafted in Istanbul",
      footerRight: "Zero frameworks · Liquid Expressive UI · Next coordinate: Spring 2027",
      infoAboutEyebrow: "About Me",
      infoTitle: 'Engineering AI systems with <span class="serif-glow">calm precision.</span>',
      infoProse: "<p>I’m <strong>Kerem Ataç</strong>, a final-year Computer Engineering student at <strong>MEF University</strong> in Istanbul, with a completed Minor in Data Science &amp; Artificial Intelligence.</p><p>I love working where <strong>measurable AI/systems engineering</strong> meets <strong>tactile product craft</strong>—the same curiosity that drives 440-query RAG ablations on a single GPU also makes me obsess over 4-layer optical glass and zero layout shift in my daily tools.</p><p>With zero coursework remaining in <strong>Spring 2027</strong>, I’m available <strong>full-time (5 days/week)</strong> for COMP-399 mandatory internships and June 2027 new-grad AI/CV/Software roles.</p>",
      infoExpEyebrow: "Experience & Education",
      infoStackEyebrow: "Core Engineering Stack",
      infoContactEyebrow: "Connect",
      copyEmailFull: "Copy atack@mef.edu.tr",
      openMail: "Open Mail App ↗",
      backToWork: "← Back to Orbital Work",
      cmdkPlaceholder: "Jump to chapter, toggle Showcase/Tech, switch language, or enter passphrase…",
      cmdkNav: "↑↓ Navigate · ↵ Select",
      cmdkHint: 'Hint: try "finch", "tardis", or "logpose"',
      closeEsc: "Close (ESC)"
    }
  };

  const AURA_THEMES = {
    volcanic: { src: "./assets/aura-volcanic.webp", caption: "AURA v3.2.1 // VOLKANİK KIYI — OKYANUS CAMI", hue: 202, containFit: false, lightPlate: false },
    runway: { src: "./assets/aura-runway.webp", caption: "AURA v3.2.1 // YAĞMURLU PİST — SICAK MERCAN", hue: 14, containFit: false, lightPlate: false },
    noir: { src: "./assets/aura-noir.webp", caption: "AURA v3.2.1 // NOİR BULUTLAR — GECE MAVİSİ", hue: 224, containFit: false, lightPlate: false },
    studio: { src: "./assets/aura-studio.webp", caption: "AURA v3.2.1 // DESIGN STUDIO — CANLI OKLCH & CAM AYARI", hue: 262, containFit: false, lightPlate: false },
    focus: { src: "./assets/aura-focus.webp", caption: "AURA v3.2.1 // ODAK MODU — POMODORO & SESSİZ ALAN", hue: 162, containFit: false, lightPlate: false }
  };

  const EXSLM_VIEWS = {
    chat: {
      src: "./assets/exslm-chat.webp",
      caption: { tr: "EXSLM // PDF KAYNAK VURGULAMALI SOHBET · YEREL RAG YANITI", en: "EXSLM // SIDE-BY-SIDE PDF CITATION & EVIDENCE HIGHLIGHTING" },
      lightPlate: false,
      containFit: false
    },
    promptlab: {
      src: "./assets/exslm-promptlab.webp",
      caption: { tr: "EXSLM // PROMPT LAB — ROL BAZLI KPI, .ICS TAKVİM VE ZİHİN HARİTASI KARTLARI", en: "EXSLM // PROMPT LAB — ROLE-AWARE STRUCTURED OUTPUT CARDS" },
      lightPlate: false,
      containFit: false
    },
    docs: {
      src: "./assets/exslm-docs.webp",
      caption: { tr: "EXSLM // BELGE YÖNETİMİ · PII MASKELEME VE ROL YETKİ FİLTRESİ", en: "EXSLM // DOCUMENT GOVERNANCE · PII MASKING & ROLE ACCESS FILTER" },
      lightPlate: false,
      containFit: false
    },
    models: {
      src: "./assets/exslm-models.webp",
      caption: { tr: "EXSLM // ÇOKLU YEREL MODEL SEÇİMİ (QWEN3.5-9B / 27B / MUSE 30B / GEMMA 4)", en: "EXSLM // MULTI-MODEL LOCAL ROUTING (QWEN3.5-9B / 27B / MUSE 30B / GEMMA 4)" },
      lightPlate: false,
      containFit: false
    },
    login: {
      src: "./assets/exslm-login.webp",
      caption: { tr: "EXSLM // GÜVENLİ KURUMSAL OTURUM · QDRANT YEREL DİSK + PII MASKELEME", en: "EXSLM // SECURE ON-PREM LOGIN · LOCAL QDRANT + ACTIVE PII REDACTION" },
      lightPlate: false,
      containFit: false
    },
    arch: {
      src: "./assets/exslm-arch.webp",
      caption: { tr: "EXSLM // KURUM İÇİ GÜVEN SINIRI MİMARİSİ (TEK 24 GB L4 GPU)", en: "EXSLM // ON-PREMISE TRUST BOUNDARY ARCHITECTURE (24 GB L4)" },
      lightPlate: true,
      containFit: true
    },
    chart: {
      src: "./assets/exslm-ablations.webp",
      caption: { tr: "EXSLM // RECALL@5 ABLASYON KARŞILAŞTIRMA GRAFİĞİ", en: "EXSLM // MEASURED RECALL@5 ABLATION STUDY" },
      lightPlate: true,
      containFit: true
    }
  };

  const EXSLM_ABLATIONS = [
    {
      key: "hybrid",
      label: { tr: "Hibrit (BGE-M3 + TR BM25 + RRF + Reranker + Qdrant int8)", en: "Hybrid (BGE-M3 + TR BM25 + RRF + Reranker + Qdrant int8)" },
      val: 92.2,
      tag: { tr: "Seçildi", en: "Kept" },
      tagClass: "kept",
      color: "#5eead4",
      note: {
        tr: "<strong>Kazanan (%92.2 Recall@5, 1.56s p95 TTFT):</strong> Exact int8 sıkıştırma + RBAC ön-filtreleme (0/39 sızıntı) ve 0 ms G4++ çekinme kapısı, tek bir 24 GB L4 üzerinde 18 GB 9B hakem modelini geride bıraktı.",
        en: "<strong>Winner (92.2% Recall@5, 1.56s p95 TTFT):</strong> Exact int8 + RBAC pre-filtering (0/39 leaks) plus a 0-ms G4++ abstention gate beat an 18 GB 9B judge on a single 24 GB L4."
      }
    },
    {
      key: "hippo",
      label: { tr: "HippoRAG 2 Graf Arama", en: "HippoRAG 2 Graph Retrieval" },
      val: 86.1,
      tag: { tr: "İptal · 1.5s", en: "Killed · 1.5s" },
      tagClass: "killed",
      color: "#fbbf24",
      note: {
        tr: "<strong>İptal edildi (−6.1 pp, 1.513 ms):</strong> Çok adımlı graf taraması ciddi gecikme ekledi ve ayarlı Türkçe hibrit aramayı geçemedi.",
        en: "<strong>Killed (−6.1 pp, 1,513 ms):</strong> Multi-hop graph traversal added heavy latency without beating tuned Turkish lexical + dense fusion."
      }
    },
    {
      key: "dense",
      label: { tr: "Sadece Dense (BGE-M3 Baz Çizgi)", en: "Dense-Only BGE-M3 Baseline" },
      val: 82.5,
      tag: { tr: "Baz", en: "Baseline" },
      tagClass: "base",
      color: "#60a5fa",
      note: {
        tr: "<strong>Baz çizgi (%82.5 Recall@5):</strong> Semantik olarak güçlü ama Türkçe BM25/lemma olmadan kesin mevzuat ve form kodlarını kaçırdı.",
        en: "<strong>Baseline (82.5% Recall@5):</strong> Strong semantics, but missed exact Turkish legal codes and form IDs without BM25 + lemma fields."
      }
    },
    {
      key: "mmr",
      label: { tr: "MMR Çeşitlendirme", en: "MMR Diversification" },
      val: 78.7,
      tag: { tr: "İptal · −13.5pp", en: "Killed · −13.5pp" },
      tagClass: "killed",
      color: "#f87171",
      note: {
        tr: "<strong>İptal edildi (%78.7):</strong> Çeşitlendirme adına birbirini tamamlayan ilgili yönetmelik maddelerini ilk 5 dışına itti.",
        en: "<strong>Killed (78.7%):</strong> Maximal Marginal Relevance pushed adjacent relevant policy clauses out of top-5."
      }
    },
    {
      key: "hyde",
      label: { tr: "HyDE Hipotetik Sorgu Genişletme", en: "HyDE Query Expansion" },
      val: 76.7,
      tag: { tr: "İptal · −15.5pp", en: "Killed · −15.5pp" },
      tagClass: "killed",
      color: "#f87171",
      note: {
        tr: "<strong>İptal edildi (%76.7 — Sinyal 01!):</strong> Modelin uydurduğu Türkçe teknik jargon gömmeleri gerçek maddelerden uzaklaştırdı ve fazladan LLM çağrısı ekledi.",
        en: "<strong>Killed (76.7% — Signal 01!):</strong> Hallucinated Turkish domain jargon drifted embeddings away from real internal clauses and added an extra LLM call."
      }
    }
  ];

  const FLOW_CAMS = {
    cam2: { src: "./assets/flowreid-cam2.webp", caption: "CAM-02 // MOT17-04 · 20 TAKİP · SANAL KAPI SAYIMI", badge: "CAM-02 // MOT17-04 · 20", lightPlate: false, containFit: false },
    cam1: { src: "./assets/flowreid-cam1.webp", caption: "CAM-01 // MOT17-02 · 16 TAKİP · RF-DETR@768 + BOT-SORT", badge: "CAM-01 // MOT17-02 · 16", lightPlate: false, containFit: false },
    cam3: { src: "./assets/flowreid-cam3.webp", caption: "CAM-03 // MOT17-09 · 10 TAKİP · ÖRTÜŞME SONRASI KURTARMA", badge: "CAM-03 // MOT17-09 · 10", lightPlate: false, containFit: false },
    pareto: { src: "./assets/flowreid-pareto.webp", caption: "MARKET-1501 // DOĞRULUK–KARMAŞIKLIK PARETO ANALİZİ", badge: "3-SEED L4", lightPlate: true, containFit: true }
  };

  const FLOW_BATCH = {
    b1: {
      note: {
        tr: "<strong>B=1</strong>'de küçük 2.48M OSNet parçalı derinlik katmanları yüzünden çekirdek başlatma darboğazına girer (23.08 ms); 35× büyük ViT-B/16 ise Tensor Core'ları doyurarak <strong>2.8× daha hızlı</strong> (8.30 ms) çalışır. <strong>Batch = 64</strong>'e geçirip tersine dönüşü izle.",
        en: "At <strong>B=1</strong>, tiny 2.48M OSNet is kernel-launch bound (23.08 ms), making 35× larger ViT-B/16 <strong>2.8× faster</strong> (8.30 ms) via Tensor Cores. Flip to <strong>Batch = 64</strong> to watch them invert."
      },
      cards: [
        { model: "ViT-B/16", params: "86.21M", val: "8.30 ms", sub: { tr: "Rank-1 %93.78 · B=1 Lideri", en: "Rank-1 93.78% · Fastest at B=1" }, leader: true },
        { model: "ResNet-50", params: "24.74M", val: "10.07 ms", sub: { tr: "Rank-1 %80.67 · Dengeli CNN", en: "Rank-1 80.67% · Balanced CNN" }, leader: false },
        { model: "OSNet-x1.0", params: "2.48M", val: "23.08 ms", sub: { tr: "Rank-1 %88.38 · Launch-bound", en: "Rank-1 88.38% · Launch-bound" }, leader: false }
      ]
    },
    b64: {
      note: {
        tr: "<strong>B=64</strong> toplu kalabalık kırpımlarında başlatma yükü erir — küçük <strong>OSNet-x1.0</strong> saniyede <strong>2.007,9 kırpım</strong> ile zirveye otururken ViT-B/16 hesaplama sınırına takılır.",
        en: "At <strong>B=64</strong> batched crowd crops, launch overhead amortizes—tiny <strong>OSNet-x1.0</strong> rockets to <strong>2,007.9 crops/s</strong> while ViT-B/16 becomes compute-bound."
      },
      cards: [
        { model: "OSNet-x1.0", params: "2.48M", val: "2,007.9/s", sub: { tr: "Verimlilik Lideri · 1.68× ViT", en: "Throughput Crown · 1.68× ViT" }, leader: true },
        { model: "ResNet-50", params: "24.74M", val: "1,838.4/s", sub: { tr: "Güçlü toplu verimlilik", en: "Strong batched throughput" }, leader: false },
        { model: "ViT-B/16", params: "86.21M", val: "1,192.7/s", sub: { tr: "Hesaplama sınırlı · En yüksek R1", en: "Compute-bound · Highest R1" }, leader: false }
      ]
    }
  };

  const KARGO_VIEWS = {
    detect: { src: "./assets/kargovision-ui.webp", caption: "KARGOVISION AI // TOPLU ETİKET TESPİTİ & OTOMATİK BİRLEŞTİRME", lightPlate: false, containFit: false },
    dup: { src: "./assets/kargovision-dup.webp", caption: "KARGOVISION AI // 4-SİNYALLİ ALICI EŞLEŞTİRME & TEKRAR KONTROLÜ", lightPlate: false, containFit: false },
    zpl: { src: "./assets/address-label.webp", caption: "TR ADDRESS NORM v5.4 // AKILLI ADRES AYRIŞTIRMA & ZEBRA ZPL", lightPlate: false, containFit: false }
  };

  const YEE_MODES = {
    fft: { src: "./assets/yeelight-fft.webp", caption: "YEELIGHT STUDIO // CANLI SES ORTAM IŞIĞI · WASAPI FFT", grad: "linear-gradient(90deg, #ff6b4a, #ffb347, #f97316, #fb7185)", glow: "0 0 18px rgba(255, 138, 76, 0.58)", lightPlate: false, containFit: false },
    ambilight: { src: "./assets/yeelight-ambilight.webp", caption: "YEELIGHT STUDIO // EKRAN AMBILIGHT EŞLEME · 21:9 ALGILAMA", grad: "linear-gradient(90deg, #0284c7, #38bdf8, #6366f1, #0ea5e9)", glow: "0 0 18px rgba(56, 189, 248, 0.58)", lightPlate: false, containFit: false },
    control: { src: "./assets/yeelight-control.webp", caption: "YEELIGHT STUDIO // ÇİFT PROTOKOL LAN KONTROLÜ (SSDP + MIIO)", grad: "linear-gradient(90deg, #fbbf24, #fde68a, #f59e0b, #fffbeb)", glow: "0 0 18px rgba(251, 191, 36, 0.52)", lightPlate: false, containFit: false },
    scenes: { src: "./assets/yeelight-scenes.webp", caption: "YEELIGHT STUDIO // RENK AKIŞI SAHNELERİ & GÜNLÜK RİTİM", grad: "linear-gradient(90deg, #a855f7, #ec4899, #38bdf8, #34d399)", glow: "0 0 18px rgba(168, 85, 247, 0.52)", lightPlate: false, containFit: false }
  };

  const SHIPPED_TABS = {
    baykus: {
      src: "./assets/baykus-panel.webp",
      caption: { tr: "BAYKUŞ AI // CHROME WEB STORE'DA YAYINDA · YEREL KVKK MASKELEME", en: "BAYKUŞ AI // LIVE ON CHROME WEB STORE · LOCAL KVKK REDACTION" },
      desc: {
        tr: "<strong>Chrome Web Store'da yayında:</strong> Okuduğun web sayfasını, seçili metni veya PDF'i tek tıkla Gemini'ye taşıyan tarayıcı yan panel asistanı. Kişisel verileri (TCKN, IBAN, kart, API anahtarı) tarayıcıdan çıkmadan önce yerel olarak maskeler.",
        en: "<strong>Published live on Chrome Web Store:</strong> a Manifest V3 Gemini side-panel assistant with client-side Turkish KVKK PII redaction (TCKN checksum, IBAN, card numbers, API keys), PDF parsing, OCR bounding boxes, and scheduled briefings."
      },
      link: "https://chromewebstore.google.com/detail/bayku%C5%9F-%E2%80%93-smart-browser-as/hgehlmlofnodpmjnhdgngefpljfcagpp",
      linkText: { tr: "Chrome Web Store ↗", en: "Chrome Web Store ↗" },
      lightPlate: false,
      containFit: false
    },
    sudoku: {
      src: "./assets/sudoku-ar.webp",
      caption: { tr: "SUDOKUSCAN AR // AÇILI KAMERA ÇÖZÜCÜ & ARTIRILMIŞ GERÇEKLİK YANSITMASI", en: "SUDOKUSCAN AR // OBLIQUE HOMOGRAPHY + DIGIT CNN + AR OVERLAY" },
      desc: {
        tr: "Eğik açıdan çekilen kâğıt Sudoku bulmacalarını otomatik doğrultup rakamları tanıyan, çözen ve çözümü ters homografiyle doğrudan gerçek kâğıdın üstüne AR olarak yansıtan bilgisayarlı görü uygulaması.",
        en: "Oblique-angle paper Sudoku scanner built for COMP 482 Vision: corner detection, perspective warp, lightweight digit CNN, solver, and inverse-homography AR solution projected directly back onto paper."
      },
      link: "https://github.com/Kremelim/sudokuscan",
      linkText: { tr: "GitHub Repo ↗", en: "GitHub Repo ↗" },
      lightPlate: false,
      containFit: true
    },
    traffic: {
      src: "./assets/traffic-corridor.webp",
      caption: { tr: "İSTANBUL TRAFİK // 210.432 SATIRLIK İBB + ERA5 ETL · 11/11 KGM ÖNCELİKLENDİRME", en: "ISTANBUL TRAFFIC // 210,432-ROW İBB + ERA5 ETL · 11/11 KGM PRIORITIZATION" },
      desc: {
        tr: "36 aylık İBB trafik sensörü, ERA5 hava durumu ve Türk bayram/okul takvimlerini birleştiren sızıntısız 210 bin satırlık veri hattı; 1s/24s hız tahmini ve 11/11 KGM proje önceliklendirmesi üretir.",
        en: "Leakage-free 36-month hourly ETL fusing İBB traffic sensors, Open-Meteo ERA5 weather, and 9-regime Turkish Bayram/school calendars (93.97% valid coverage) for forecasting and 11/11 KGM prioritization."
      },
      link: "https://github.com/Kremelim/istanbul-traffic-forecasting",
      linkText: { tr: "GitHub Repo ↗", en: "GitHub Repo ↗" },
      lightPlate: true,
      containFit: true
    }
  };

  const CODE_RULES = {
    tr: [
      { num: "KURAL 01", title: "Ölçümden geçmeyeni sil", desc: "Popüler bir makalede geçse bile gerçek Türkçe sorguda Recall düşüren HyDE veya MMR sistemde kalmaz." },
      { num: "KURAL 02", title: "Gerçek donanımda ölç", desc: "Parametre sayısı yanıltıcıdır; model seçmeden önce hedef GPU'da tekli ve toplu gecikme mutlaka ölçülür." },
      { num: "KURAL 03", title: "Gizlilik önce yerelde kalır", desc: "TCKN, IBAN, belgeler ve kargo etiketleri yerel kurallar varken asla dış buluta gönderilmez." },
      { num: "KURAL 04", title: "Kendin kullandığın aracı yap", desc: "Aura her sekmede açılıyor, Yeelight odamı aydınlatıyor, Baykuş Chrome Store'da yayında." },
      { num: "KURAL 05", title: "Gereksiz yük sıfır", desc: "Bu portfolyonun tamamı framework olmadan, katmanlı CSS, WebP ve düşük enerji bütçesiyle çalışır." }
    ],
    en: [
      { num: "RULE 01", title: "Kill what fails ablations", desc: "If HyDE or MMR drops Recall@5 on real Turkish queries, delete it—no matter how popular the paper is." },
      { num: "RULE 02", title: "Measure on real hardware", desc: "Parameter counts lie. Always benchmark B=1 vs B=64 on target GPUs before picking a backbone." },
      { num: "RULE 03", title: "Privacy stays local first", desc: "TCKN, IBAN, internal documents, and parcel labels never leave local boundaries when local rules work." },
      { num: "RULE 04", title: "Build tools you actually use", desc: "Aura opens on every Chrome tab; Yeelight runs my room lights; Baykuş ships live on Chrome Store." },
      { num: "RULE 05", title: "Zero-bloat craft", desc: "This entire portfolio runs on vanilla HTML, layered CSS, and WebP assets with tight GPU discipline." }
    ]
  };

  /* 100% NDA-safe Info Dossier */
  const INFO_DATA = {
    tr: {
      snapshot: [
        ["Durum", '<span style="color: var(--ok);">Bahar 2027 Tam Zamanlı Müsait</span>'],
        ["Üniversite", "MEF Üniversitesi · Bilgisayar Müh."],
        ["Yan Dal", "Veri Bilimi & Yapay Zekâ (Tamamlandı)"],
        ["Konum", "İstanbul, Türkiye (UTC+3)"],
        ["Diller", "Türkçe · İngilizce (C1) · Almanca (B1)"],
        ["E-posta", '<a href="mailto:atack@mef.edu.tr" style="color: var(--accent);">atack@mef.edu.tr</a>']
      ],
      exp: [
        { org: "Türkiye İş Bankası", role: "MasterClass Dijital Gelişim Programı", date: "Ağu – Eyl 2026", desc: "Veri Analitiği ve Yapay Zekâ odağında kurumsal veri ambarı, SQL analizi ve yapay zekâ yaklaşımları üzerine sektörel eğitim ve gelişim programını tamamladım." },
        { org: "Microsoft Türkiye", role: "Yapay Zekâ Stajyeri — Customer Success Unit", date: "Tem – Ağu 2025", desc: "LSTM ve GRU mimarilerini RMSE, MAE ve R² üzerinden kıyaslayan uçtan uca PyTorch finansal zaman serisi tahmin sistemi <strong>Vistock</strong>'u geliştirdim." },
        { org: "MEF Üniversitesi", role: "Bilgisayar Müh. Lisans + DSAI Yan Dal · Java/OOP Lab Asistanı", date: "2022 – Haz 2027", desc: "Veri Bilimi & Yapay Zekâ yan dalı tamamlandı (Haz 2026). 100+ öğrenciye Java/OOP laboratuvarlarında kod inceleme ve hata ayıklama desteği verdim. Bahar 2027'de dersim kalmadı." }
      ],
      stack: [
        ["Yapay Zekâ, LLM & RAG", "Python, PyTorch, vLLM, Qdrant, Hibrit Dense/BM25 + Reranking, RAG Değerlendirme Paketleri, LangGraph, Docling, MinerU, Pydantic, KVKK PII Maskeleme."],
        ["Görüntü İşleme (CV)", "YOLO11-OBB, RF-DETR, BoT-SORT, OSNet, ViT-B/16, SAHI Tiled Inference, OpenCV Homografi & ORB+RANSAC, OCR Hatları, GPU Gecikme Profilleme."],
        ["Backend, Veri & Test", "FastAPI, PostgreSQL, Oracle PL/SQL, SQLite, Pandas/Parquet ETL, Docker, Cloudflare Workers & D1, pytest, Vitest."],
        ["Ürün & Arayüz Zanaati", "JavaScript, TypeScript, Electron (WASAPI FFT & IoT), Chrome Manifest V3 Eklentileri, Modern Native CSS (@layer, OKLCH, Liquid Glass, View Transitions)."]
      ]
    },
    en: {
      snapshot: [
        ["Status", '<span style="color: var(--ok);">Available Full-Time (Spring 2027)</span>'],
        ["University", "MEF University · BSc Comp. Eng."],
        ["Minor", "Data Science & AI (Completed)"],
        ["Location", "Istanbul, Türkiye (UTC+3)"],
        ["Languages", "Turkish · English (C1) · German (B1)"],
        ["Email", '<a href="mailto:atack@mef.edu.tr" style="color: var(--accent);">atack@mef.edu.tr</a>']
      ],
      exp: [
        { org: "Türkiye İş Bankası", role: "MasterClass Digital Development Program", date: "Aug – Sep 2026", desc: "Completed the Data Analytics &amp; AI track covering enterprise data warehousing, SQL analytics, and applied AI concepts." },
        { org: "Microsoft Türkiye", role: "AI Intern — Customer Success Unit", date: "Jul – Aug 2025", desc: "Built <strong>Vistock</strong>, an end-to-end PyTorch financial time-series forecasting pipeline benchmarking LSTM vs. GRU across RMSE, MAE, and R²." },
        { org: "MEF University", role: "BSc Computer Engineering + Minor in DSAI · Former Java/OOP Lab TA", date: "2022 – Jun 2027", desc: "Minor in Data Science & AI completed (Jun 2026). Mentored 100+ students in Java/OOP labs via weekly code reviews. Zero coursework remaining in Spring 2027." }
      ],
      stack: [
        ["AI, LLM & Retrieval", "Python, PyTorch, vLLM, Qdrant, Hybrid Dense/BM25 + Reranking, RAG Eval Harnesses, LangGraph, Docling, MinerU, Pydantic, KVKK PII Redaction."],
        ["Computer Vision", "YOLO11-OBB, RF-DETR, BoT-SORT, OSNet, ViT-B/16, SAHI Tiled Inference, OpenCV Homography & ORB+RANSAC, OCR Pipelines, Tensor Core Profiling."],
        ["Backend, Data & Testing", "FastAPI, PostgreSQL, Oracle PL/SQL, SQLite, Pandas/Parquet ETL, Docker, Cloudflare Workers & D1, pytest, Vitest."],
        ["Product & Interface Craft", "JavaScript, TypeScript, Electron (WASAPI FFT & IoT), Chrome Manifest V3 Extensions, Modern Native CSS (@layer, OKLCH, Liquid Glass, View Transitions)."]
      ]
    }
  };

  const SECRET_PASSPHRASES = new Set([
    "admin", "finch", "machine", "samaritan", "reese", "root",
    "tardis", "doctor", "gallifrey",
    "logpose", "laughtale", "onepiece", "luffy",
    "c137", "portal", "rick",
    "dexter", "code", "slide",
    "valhalla", "vikings",
    "afterhours", "unlock", "kerem"
  ]);

  const prefersReducedMotion = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = () => window.matchMedia?.("(pointer: fine)").matches;

  /* -------------------------------------------------------------
     2. STATE & DEFAULT-ON WEB AUDIO TACTILE CLICK
     ------------------------------------------------------------- */
  let lang = "tr";
  let depth = "showcase";
  let activeCategory = "all";
  let currentView = "work";
  let visibleChapters = [...ALL_CHAPTERS];
  let activeChapter = 0;
  let dialTargetDeg = 0;
  let dialCurrentDeg = 0;
  let dialRafId = null;
  let soundEnabled = true;
  let particlesEnabled = true;
  let audioCtx = null;
  let lockedHue = null;
  let currentHue = 214;
  let capturedSignals = new Set();
  let vaultUnlocked = false;
  let toastTimer = null;

  let currentAuraTheme = "volcanic";
  let currentExslmKey = "hybrid";
  let currentExslmView = "chat";
  let currentFlowCam = "cam2";
  let currentBatchMode = "b1";
  let currentKargoView = "detect";
  let currentYeeMode = "fft";
  let currentShippedTab = "baykus";

  try {
    const savedLang = localStorage.getItem("ka_lang");
    if (savedLang === "en" || savedLang === "tr") lang = savedLang;
    const savedDepth = localStorage.getItem("ka_depth");
    if (savedDepth === "tech" || savedDepth === "showcase") depth = savedDepth;
    const savedSound = localStorage.getItem("ka_sound");
    if (savedSound === "0") soundEnabled = false;
    const savedParticles = localStorage.getItem("ka_particles");
    if (savedParticles === "0") particlesEnabled = false;
    const savedHue = localStorage.getItem("ka_locked_hue");
    if (savedHue) lockedHue = Number(savedHue);
    const savedSignals = JSON.parse(localStorage.getItem("ka_signals") || "[]");
    if (Array.isArray(savedSignals)) savedSignals.forEach(s => capturedSignals.add(Number(s)));
    if (localStorage.getItem("ka_vault") === "1" || capturedSignals.size >= 3) vaultUnlocked = true;
  } catch (e) {}

  function unlockAudioOnce() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
    } catch (e) {}
  }
  ["pointerdown", "keydown", "wheel"].forEach(evt => {
    window.addEventListener(evt, unlockAudioOnce, { once: true, passive: true });
  });

  function playTick(pitch = 680, dur = 0.018, gainVal = 0.032) {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(pitch, audioCtx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(pitch * 0.42, audioCtx.currentTime + dur);
      gain.gain.setValueAtTime(gainVal, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + dur);
    } catch (e) {}
  }

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function applyHue(hue) {
    currentHue = lockedHue !== null ? lockedHue : hue;
    document.documentElement.style.setProperty("--seed-h", String(currentHue));
  }

  /* -------------------------------------------------------------
     3. POINTER-TRACKED LIQUID GLASS GLINT + SUBTLE 3D CARD TILT
     ------------------------------------------------------------- */
  let pointerNormX = 0;
  let pointerNormY = 0;

  document.addEventListener("pointermove", (e) => {
    pointerNormX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
    pointerNormY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;

    const glass = e.target.closest?.(".liquid-glass, .glass-card");
    if (glass) {
      const r = glass.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        glass.style.setProperty("--lg-local-x", `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        glass.style.setProperty("--lg-local-y", `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      }
    }
  }, { passive: true });

  // Smooth 3D perspective tilt on sculpted Media Stages (desktop fine pointer only)
  document.querySelectorAll(".stage-tilt-wrap").forEach(wrap => {
    const stage = wrap.querySelector(".media-stage");
    if (!stage) return;

    wrap.addEventListener("pointermove", (e) => {
      if (!hasFinePointer() || prefersReducedMotion()) return;
      const r = wrap.getBoundingClientRect();
      if (r.width <= 0 || r.height <= 0) return;
      const nx = (e.clientX - r.left) / r.width - 0.5;
      const ny = (e.clientY - r.top) / r.height - 0.5;
      const rx = (-ny * 2.8).toFixed(2);
      const ry = (nx * 3.2).toFixed(2);
      stage.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) translateZ(0)`;
    }, { passive: true });

    wrap.addEventListener("pointerleave", () => {
      stage.style.transform = "";
    }, { passive: true });
  });

  /* -------------------------------------------------------------
     4. AMBIENT LIVING BOKEH / STARDUST PARTICLE ENGINE
     ------------------------------------------------------------- */
  const particleCanvas = document.getElementById("particle-canvas");
  let pCtx = null;
  let particles = [];
  let pRafId = null;
  let pWidth = 0;
  let pHeight = 0;

  function initParticles() {
    if (!particleCanvas) return;
    pCtx = particleCanvas.getContext("2d", { alpha: true });
    if (!pCtx) return;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pWidth = window.innerWidth;
      pHeight = window.innerHeight;
      particleCanvas.width = Math.floor(pWidth * dpr);
      particleCanvas.height = Math.floor(pHeight * dpr);
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize, { passive: true });

    const count = pWidth < 768 ? 20 : 38;
    particles = Array.from({ length: count }, (_, i) => {
      const depthLayer = (i % 3) + 1; // 1 = far, 2 = mid, 3 = near bokeh
      return {
        x: Math.random() * pWidth,
        y: Math.random() * pHeight,
        r: depthLayer === 3 ? 2.4 + Math.random() * 2.6 : depthLayer === 2 ? 1.3 + Math.random() * 1.4 : 0.8 + Math.random() * 0.9,
        vy: -(0.10 + depthLayer * 0.11 + Math.random() * 0.10),
        vx: (Math.random() - 0.5) * 0.16,
        phase: Math.random() * Math.PI * 2,
        phaseSpeed: 0.006 + Math.random() * 0.012,
        alpha: depthLayer === 3 ? 0.24 + Math.random() * 0.22 : 0.14 + Math.random() * 0.22,
        depth: depthLayer,
        hueOffset: (Math.random() - 0.5) * 34
      };
    });

    syncParticleLoop();
  }

  function renderParticles() {
    if (!pCtx || !particlesEnabled || document.hidden || prefersReducedMotion()) {
      pRafId = null;
      return;
    }

    pCtx.clearRect(0, 0, pWidth, pHeight);
    const isLight = document.documentElement.getAttribute("data-polarity") === "light";

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.phase += p.phaseSpeed;
      p.x += p.vx + Math.sin(p.phase) * 0.14;
      p.y += p.vy;

      if (p.y < -14) { p.y = pHeight + 14; p.x = Math.random() * pWidth; }
      if (p.x < -14) p.x = pWidth + 14;
      if (p.x > pWidth + 14) p.x = -14;

      const px = p.x + pointerNormX * p.depth * 7;
      const py = p.y + pointerNormY * p.depth * 5;
      const twinkle = 0.72 + 0.28 * Math.sin(p.phase * 1.6);
      const a = p.alpha * twinkle * (isLight ? 0.65 : 1);
      const h = (currentHue + p.hueOffset + 360) % 360;

      if (p.depth === 3) {
        const grad = pCtx.createRadialGradient(px, py, 0, px, py, p.r * 4.2);
        if (isLight) {
          grad.addColorStop(0, `hsla(${h}, 68%, 46%, ${(a * 0.85).toFixed(3)})`);
          grad.addColorStop(1, `hsla(${h}, 68%, 46%, 0)`);
        } else {
          grad.addColorStop(0, `hsla(${h}, 85%, 82%, ${a.toFixed(3)})`);
          grad.addColorStop(0.45, `hsla(${h}, 75%, 68%, ${(a * 0.35).toFixed(3)})`);
          grad.addColorStop(1, `hsla(${h}, 75%, 68%, 0)`);
        }
        pCtx.fillStyle = grad;
        pCtx.beginPath();
        pCtx.arc(px, py, p.r * 4.2, 0, Math.PI * 2);
        pCtx.fill();
      } else {
        pCtx.fillStyle = isLight
          ? `hsla(${h}, 55%, 42%, ${a.toFixed(3)})`
          : `hsla(${h}, 82%, 86%, ${a.toFixed(3)})`;
        pCtx.beginPath();
        pCtx.arc(px, py, p.r, 0, Math.PI * 2);
        pCtx.fill();
      }
    }

    pRafId = requestAnimationFrame(renderParticles);
  }

  function syncParticleLoop() {
    if (!particleCanvas || !pCtx) return;
    particleCanvas.hidden = !particlesEnabled;
    if (particlesEnabled && !document.hidden && !prefersReducedMotion()) {
      if (!pRafId) pRafId = requestAnimationFrame(renderParticles);
    } else if (pRafId) {
      cancelAnimationFrame(pRafId);
      pRafId = null;
      pCtx.clearRect(0, 0, pWidth, pHeight);
    }
  }

  function toggleParticles() {
    particlesEnabled = !particlesEnabled;
    try { localStorage.setItem("ka_particles", particlesEnabled ? "1" : "0"); } catch (e) {}
    syncParticleLoop();
    playTick(particlesEnabled ? 780 : 540, 0.018);
    showToast(lang === "tr"
      ? (particlesEnabled ? "Atmosfer partikülleri açıldı" : "Atmosfer partikülleri kapatıldı")
      : (particlesEnabled ? "Ambient particles enabled" : "Ambient particles disabled"));
  }

  /* -------------------------------------------------------------
     5. DUAL-BUFFER SMOOTH CROSSFADE & AUTO-LOOP SLIDESHOW ENGINE
     ------------------------------------------------------------- */
  const LOOP_MS = 4800;
  const stageStates = {};

  function getStageViewport(stageKey) {
    return document.getElementById(`${stageKey}-viewport`);
  }

  function getStageActiveImg(stageKey) {
    const vp = getStageViewport(stageKey);
    return vp?.querySelector(".stage-img.active") || vp?.querySelector(".stage-img") || null;
  }

  function triggerSheen(vp) {
    if (!vp || prefersReducedMotion()) return;
    const sheen = vp.querySelector(".stage-sheen");
    if (!sheen) return;
    sheen.classList.remove("sweep");
    void sheen.offsetWidth;
    sheen.classList.add("sweep");
  }

  function swapStageImage(stageKey, { src, alt, lightPlate = false, containFit = false }, animate = true) {
    const vp = getStageViewport(stageKey);
    if (!vp) return;
    vp.classList.toggle("light-plate", Boolean(lightPlate));

    const imgA = vp.querySelector('.stage-img[data-slot="a"]');
    const imgB = vp.querySelector('.stage-img[data-slot="b"]');
    if (!imgA || !imgB) return;

    const currentActive = imgA.classList.contains("active") ? imgA : imgB;
    const incoming = currentActive === imgA ? imgB : imgA;

    const currentSrcAttr = currentActive.getAttribute("src") || "";
    if (currentSrcAttr === src) {
      currentActive.alt = alt;
      currentActive.classList.toggle("contain-fit", Boolean(containFit));
      return;
    }

    const commitSwap = () => {
      incoming.alt = alt;
      incoming.classList.toggle("contain-fit", Boolean(containFit));
      incoming.removeAttribute("aria-hidden");
      incoming.classList.add("active");
      currentActive.classList.remove("active");
      currentActive.setAttribute("aria-hidden", "true");
      if (animate) triggerSheen(vp);
    };

    if (!animate) {
      currentActive.src = src;
      currentActive.alt = alt;
      currentActive.classList.toggle("contain-fit", Boolean(containFit));
      return;
    }

    const token = `${Date.now()}-${Math.random()}`;
    vp.dataset.swapToken = token;
    incoming.src = src;

    const finishIfCurrent = () => {
      if (vp.dataset.swapToken !== token) return;
      commitSwap();
    };

    if (incoming.complete && incoming.naturalWidth > 0) {
      requestAnimationFrame(finishIfCurrent);
    } else if (typeof incoming.decode === "function") {
      incoming.decode().then(finishIfCurrent).catch(finishIfCurrent);
    } else {
      incoming.onload = finishIfCurrent;
      incoming.onerror = finishIfCurrent;
    }
  }

  function registerStageLoop(stageKey, getOrderedKeys, applyKeyFn) {
    const stageEl = document.querySelector(`.media-stage[data-stage="${stageKey}"]`);
    const vp = getStageViewport(stageKey);
    const barFill = vp?.querySelector(".loop-bar-fill");
    const btn = stageEl?.querySelector(`[data-loop-toggle="${stageKey}"]`);

    const state = {
      key: stageKey,
      stageEl,
      vp,
      barFill,
      btn,
      getOrderedKeys,
      applyKeyFn,
      playing: !prefersReducedMotion(),
      visible: false,
      hoverPaused: false,
      timerId: null
    };
    stageStates[stageKey] = state;

    function syncBtnLabel() {
      if (!state.btn) return;
      state.btn.setAttribute("aria-pressed", String(state.playing));
      state.btn.textContent = state.playing ? I18N[lang].loopAuto : I18N[lang].loopPaused;
    }

    function resetProgressBar(animateFill) {
      if (!state.barFill) return;
      state.barFill.style.transition = "none";
      state.barFill.style.transform = "scaleX(0)";
      if (animateFill && !prefersReducedMotion()) {
        void state.barFill.offsetWidth;
        state.barFill.style.transition = `transform ${LOOP_MS}ms linear`;
        state.barFill.style.transform = "scaleX(1)";
      }
    }

    function stopTimer() {
      if (state.timerId) {
        clearTimeout(state.timerId);
        state.timerId = null;
      }
      resetProgressBar(false);
    }

    function shouldTick() {
      return (
        state.playing &&
        state.visible &&
        !state.hoverPaused &&
        !document.hidden &&
        currentView === "work" &&
        !lbDialog?.open &&
        !cmdkDialog?.open &&
        !prefersReducedMotion()
      );
    }

    function scheduleNext() {
      stopTimer();
      if (!shouldTick()) return;
      resetProgressBar(true);
      state.timerId = setTimeout(() => {
        if (!shouldTick()) {
          stopTimer();
          return;
        }
        const keys = state.getOrderedKeys();
        if (keys.length > 1) {
          const curIdx = keys.indexOf(state.currentKey);
          const nextKey = keys[(curIdx + 1) % keys.length];
          state.applyKeyFn(nextKey, { withTick: false, isAuto: true });
        }
        scheduleNext();
      }, LOOP_MS);
    }

    state.syncBtnLabel = syncBtnLabel;
    state.scheduleNext = scheduleNext;
    state.stopTimer = stopTimer;
    state.currentKey = getOrderedKeys()[0];

    btn?.addEventListener("click", () => {
      state.playing = !state.playing;
      syncBtnLabel();
      playTick(state.playing ? 760 : 540, 0.016);
      if (state.playing) scheduleNext();
      else stopTimer();
      showToast(lang === "tr"
        ? (state.playing ? "Otomatik slayt devam ediyor" : "Otomatik slayt duraklatıldı")
        : (state.playing ? "Auto-loop resumed" : "Auto-loop paused"));
    });

    // Pause while hovering a hotspot tooltip so reader can read comfortably
    vp?.querySelectorAll("[data-hotspot]").forEach(hs => {
      hs.addEventListener("pointerenter", () => {
        state.hoverPaused = true;
        stopTimer();
      });
      hs.addEventListener("pointerleave", () => {
        state.hoverPaused = false;
        scheduleNext();
      });
    });

    syncBtnLabel();
    return state;
  }

  function refreshAllLoops() {
    Object.values(stageStates).forEach(st => {
      st.syncBtnLabel();
      st.scheduleNext();
    });
  }

  const stageObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      const key = entry.target.dataset.stage;
      const st = stageStates[key];
      if (!st) return;
      const nowVis = entry.isIntersecting && entry.intersectionRatio >= 0.25;
      if (st.visible !== nowVis) {
        st.visible = nowVis;
        if (nowVis) st.scheduleNext();
        else st.stopTimer();
      }
    });
  }, { threshold: [0, 0.25, 0.6] });

  /* -------------------------------------------------------------
     6. BILINGUAL (TR / EN) & DEPTH (VİTRİN / TEKNİK) ENGINE
     ------------------------------------------------------------- */
  function renderInfoDossier() {
    const d = INFO_DATA[lang];
    document.getElementById("info-snapshot").innerHTML = d.snapshot
      .map(([k, v]) => `<div class="snap-row"><span class="snap-k">${k}</span><span class="snap-v">${v}</span></div>`).join("");
    document.getElementById("exp-list").innerHTML = d.exp.map(e => `
      <div class="exp-row">
        <div><div class="exp-org">${e.org}</div><div class="exp-role">${e.role}</div></div>
        <p class="exp-desc">${e.desc}</p>
        <div class="exp-date">${e.date}</div>
      </div>`).join("");
    document.getElementById("stack-table").innerHTML = d.stack
      .map(([t, p]) => `<div class="stack-group glass-card"><h3>${t}</h3><p>${p}</p></div>`).join("");
  }

  function renderCodeRules() {
    document.getElementById("code-rules").innerHTML = CODE_RULES[lang].map(r => `
      <div class="code-rule glass-card">
        <div class="code-rule-num">${r.num}</div>
        <h4>${r.title}</h4>
        <p>${r.desc}</p>
      </div>`).join("");
  }

  function applyLanguage() {
    const dict = I18N[lang];
    document.documentElement.lang = lang;
    document.title = dict.pageTitle;
    document.getElementById("lang-toggle").textContent = lang.toUpperCase();
    document.getElementById("cmdk-input").placeholder = dict.cmdkPlaceholder;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll("[data-i18n-html]").forEach(el => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = dict[k];
    });

    renderInfoDossier();
    renderCodeRules();
    renderExslmAblations(currentExslmKey);
    applyExslmView(currentExslmView, { withTick: false, animate: false });
    renderFlowBatch(currentBatchMode);
    applyShippedTab(currentShippedTab, { withTick: false, animate: false });
    rebuildDialLabels();
    updateVaultUI();
    Object.values(stageStates).forEach(st => st.syncBtnLabel());
    requestAnimationFrame(() => positionNavIndicator(currentView));
  }

  function setDepth(nextDepth, silent = false) {
    depth = nextDepth === "tech" ? "tech" : "showcase";
    document.body.setAttribute("data-depth", depth);
    try { localStorage.setItem("ka_depth", depth); } catch (e) {}
    document.querySelectorAll(".depth-btn").forEach(b => {
      b.setAttribute("aria-pressed", String(b.dataset.depthTarget === depth));
    });
    if (depth === "showcase") {
      if (currentExslmView === "arch" || currentExslmView === "chart") {
        applyExslmView("chat", { withTick: false, animate: true });
      }
      if (currentFlowCam === "pareto") {
        applyFlowCam("cam2", { withTick: false, animate: true });
      }
    }
    if (!silent) {
      playTick(depth === "tech" ? 780 : 620, 0.02);
      showToast(lang === "tr"
        ? (depth === "tech" ? "Teknik görünüm açıldı (benchmark & ablasyonlar)" : "Vitrin görünümü (sade görsel akış)")
        : (depth === "tech" ? "Deep Tech mode enabled (benchmarks & ablations)" : "Showcase mode (clean visual story)"));
    }
    requestAnimationFrame(updateScrollFromPage);
  }

  document.querySelectorAll("[data-depth-target]").forEach(btn => {
    btn.addEventListener("click", () => setDepth(btn.dataset.depthTarget));
  });

  document.getElementById("lang-toggle")?.addEventListener("click", () => {
    lang = lang === "tr" ? "en" : "tr";
    try { localStorage.setItem("ka_lang", lang); } catch (e) {}
    applyLanguage();
    playTick(740, 0.018);
    showToast(lang === "tr" ? "Dil: Türkçe" : "Language: English");
  });

  /* -------------------------------------------------------------
     7. PERRY WANG CENTERED GLASS NAV SEGMENT
     ------------------------------------------------------------- */
  const navSegment = document.getElementById("nav-segment");
  const navPill = document.getElementById("nav-pill");
  const navTopglow = document.getElementById("nav-topglow");
  const navButtons = Array.from(document.querySelectorAll(".nav-seg-btn"));

  function positionNavIndicator(viewName) {
    const btn = navButtons.find(b => b.dataset.viewTarget === viewName) || navButtons[0];
    if (!btn || !navSegment) return;
    const x = btn.offsetLeft - 4;
    const w = btn.offsetWidth;
    navPill.style.width = `${w}px`;
    navPill.style.transform = `translateX(${x}px)`;
    const glowW = Math.max(26, w * 0.56);
    const glowX = btn.offsetLeft + (w - glowW) / 2;
    navTopglow.style.width = `${glowW}px`;
    navTopglow.style.transform = `translateX(${glowX}px)`;
  }

  function setView(viewName, scrollTop = true) {
    if (currentView === viewName) return;
    currentView = viewName;
    document.body.setAttribute("data-view", viewName);
    document.getElementById("work-view").hidden = viewName !== "work";
    document.getElementById("info-view").hidden = viewName !== "info";
    navButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.viewTarget === viewName)));
    positionNavIndicator(viewName);
    playTick(viewName === "info" ? 760 : 620, 0.02);
    if (scrollTop) window.scrollTo({ top: 0, behavior: "instant" });
    refreshAllLoops();
    if (viewName === "work") requestAnimationFrame(updateScrollFromPage);
  }

  document.querySelectorAll("[data-view-target]").forEach(btn => {
    btn.addEventListener("click", () => setView(btn.dataset.viewTarget));
  });

  document.getElementById("brand-home")?.addEventListener("click", (e) => {
    e.preventDefault();
    if (currentView !== "work") setView("work", true);
    else scrollToChapter(0);
  });

  document.getElementById("hero-start-btn")?.addEventListener("click", () => scrollToChapter(1));
  window.addEventListener("resize", () => positionNavIndicator(currentView), { passive: true });

  /* -------------------------------------------------------------
     8. 3D SCULPTED ORBITAL DIAL — 0.0px DEAD-CENTER NEEDLE
     ------------------------------------------------------------- */
  const dialTicksSvg = document.getElementById("dial-ticks-svg");
  const dialLabelsEl = document.getElementById("dial-labels");
  const dialWheelEl = document.getElementById("dial-wheel");
  const mobileDockScroll = document.getElementById("mobile-dock-scroll");

  const STEP_DEG = 18;
  const RADIUS = 250;

  function buildDialTicks() {
    const ns = "http://www.w3.org/2000/svg";
    const g = document.createElementNS(ns, "g");
    const cx = 232, cy = 232;

    // 120 precision watch-bezel degree ticks (major every 18 deg, mid every 9 deg, minor every 3 deg)
    for (let i = 0; i < 120; i++) {
      const deg = i * 3;
      const rad = (deg * Math.PI) / 180;
      const isMajor = i % 6 === 0;
      const isMid = !isMajor && i % 3 === 0;
      const rOuter = 224;
      const rInner = isMajor ? 198 : (isMid ? 209 : 215);
      const line = document.createElementNS(ns, "line");
      line.setAttribute("x1", (cx + rInner * Math.cos(rad)).toFixed(2));
      line.setAttribute("y1", (cy + rInner * Math.sin(rad)).toFixed(2));
      line.setAttribute("x2", (cx + rOuter * Math.cos(rad)).toFixed(2));
      line.setAttribute("y2", (cy + rOuter * Math.sin(rad)).toFixed(2));
      line.setAttribute("stroke", isMajor ? "var(--tick-major)" : "var(--tick-minor)");
      line.setAttribute("stroke-width", isMajor ? "1.65" : (isMid ? "1.1" : "0.85"));
      line.setAttribute("stroke-linecap", "round");
      g.appendChild(line);

      // Subtle diamond micro-dot inside every major 18-deg chapter index
      if (isMajor) {
        const dot = document.createElementNS(ns, "circle");
        dot.setAttribute("cx", (cx + 189 * Math.cos(rad)).toFixed(2));
        dot.setAttribute("cy", (cy + 189 * Math.sin(rad)).toFixed(2));
        dot.setAttribute("r", "1.6");
        dot.setAttribute("fill", "var(--tick-major)");
        dot.setAttribute("opacity", "0.62");
        g.appendChild(dot);
      }
    }

    // Concentric machined optical guide rings
    [181, 152].forEach((r, idx) => {
      const ring = document.createElementNS(ns, "circle");
      ring.setAttribute("cx", String(cx));
      ring.setAttribute("cy", String(cy));
      ring.setAttribute("r", String(r));
      ring.setAttribute("fill", "none");
      ring.setAttribute("stroke", "var(--tick-ring)");
      ring.setAttribute("stroke-width", idx === 0 ? "1.1" : "0.8");
      if (idx === 1) ring.setAttribute("stroke-dasharray", "3 7");
      g.appendChild(ring);
    });

    dialTicksSvg.appendChild(g);
  }

  function chapterDisplayNum(ch, idx) {
    return ch.secret ? "??" : String(idx).padStart(2, "0");
  }

  function rebuildDialLabels() {
    dialLabelsEl.innerHTML = "";
    mobileDockScroll.innerHTML = "";
    dialWheelEl.setAttribute("aria-valuemax", String(visibleChapters.length - 1));

    visibleChapters.forEach((ch, idx) => {
      const numStr = chapterDisplayNum(ch, idx);
      const lbl = ch.label[lang];

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "dial-item" + (ch.secret ? " secret-notch" : "") + (ch.secret && vaultUnlocked ? " unlocked" : "") + (idx === activeChapter ? " active" : "");
      btn.dataset.idx = String(idx);
      btn.innerHTML = `<span class="dial-item-num">${numStr}</span><span>${lbl}</span>`;
      btn.addEventListener("click", () => scrollToChapter(idx));
      dialLabelsEl.appendChild(btn);

      const mBtn = document.createElement("button");
      mBtn.type = "button";
      mBtn.className = "mob-chip" + (idx === activeChapter ? " active" : "");
      mBtn.dataset.idx = String(idx);
      mBtn.textContent = `${numStr} ${lbl}`;
      mBtn.addEventListener("click", () => scrollToChapter(idx));
      mobileDockScroll.appendChild(mBtn);
    });

    renderDialAngle(dialCurrentDeg);
  }

  function renderDialAngle(deg) {
    dialTicksSvg.style.transform = `rotate(${(-deg).toFixed(2)}deg)`;
    const items = dialLabelsEl.children;
    for (let i = 0; i < items.length; i++) {
      const relDeg = i * STEP_DEG - deg;
      const rad = (relDeg * Math.PI) / 180;
      const x = Math.cos(rad) * RADIUS;
      const y = Math.sin(rad) * RADIUS;
      const dist = Math.abs(relDeg);
      const opacity = Math.max(0, 1 - dist / 86);
      const scale = Math.max(0.88, 1 - dist / 260);
      const el = items[i];
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translateY(-50%) scale(${scale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.pointerEvents = opacity > 0.12 ? "auto" : "none";
    }
  }

  function animateDial() {
    const diff = dialTargetDeg - dialCurrentDeg;
    if (Math.abs(diff) < 0.03) {
      dialCurrentDeg = dialTargetDeg;
      renderDialAngle(dialCurrentDeg);
      dialRafId = null;
      return;
    }
    dialCurrentDeg += diff * 0.18;
    renderDialAngle(dialCurrentDeg);
    dialRafId = requestAnimationFrame(animateDial);
  }

  function setDialTarget(deg) {
    const maxDeg = Math.max(0, (visibleChapters.length - 1) * STEP_DEG);
    dialTargetDeg = Math.max(0, Math.min(maxDeg, deg));
    if (!dialRafId) dialRafId = requestAnimationFrame(animateDial);
  }

  function setActiveChapter(idx, fromScroll = true) {
    const clamped = Math.max(0, Math.min(visibleChapters.length - 1, idx));
    if (clamped === activeChapter && fromScroll) return;
    const prev = activeChapter;
    activeChapter = clamped;
    dialWheelEl.setAttribute("aria-valuenow", String(clamped));

    Array.from(dialLabelsEl.children).forEach((el, i) => el.classList.toggle("active", i === clamped));
    Array.from(mobileDockScroll.children).forEach((el, i) => {
      const isAct = i === clamped;
      el.classList.toggle("active", isAct);
      if (isAct) el.scrollIntoView({ inline: "center", block: "nearest", behavior: "smooth" });
    });

    const ch = visibleChapters[clamped];
    applyHue(ch.key === "aura" ? (AURA_THEMES[currentAuraTheme]?.hue ?? ch.hue) : ch.hue);
    if (prev !== clamped) playTick(540 + clamped * 34, 0.015, 0.026);
  }

  function getChapterScrollAnchor(el, idx) {
    if (idx === 0) return 0;
    return Math.max(0, el.offsetTop - 72);
  }

  function scrollToChapter(idx) {
    const clamped = Math.max(0, Math.min(visibleChapters.length - 1, idx));
    if (currentView !== "work") setView("work", false);
    const el = document.getElementById(visibleChapters[clamped].id);
    if (el) {
      window.scrollTo({ top: getChapterScrollAnchor(el, clamped), behavior: "smooth" });
      setActiveChapter(clamped, false);
      setDialTarget(clamped * STEP_DEG);
    }
  }

  function updateScrollFromPage() {
    if (currentView !== "work") return;
    const anchors = visibleChapters.map((ch, idx) => {
      const el = document.getElementById(ch.id);
      return el ? getChapterScrollAnchor(el, idx) : 0;
    });
    const y = window.scrollY;
    let progressIdx = 0;

    if (y <= anchors[0] + 4) {
      progressIdx = 0;
    } else if (y >= anchors[anchors.length - 1] - 4) {
      progressIdx = anchors.length - 1;
    } else {
      for (let i = 0; i < anchors.length - 1; i++) {
        if (y >= anchors[i] && y <= anchors[i + 1]) {
          const span = Math.max(1, anchors[i + 1] - anchors[i]);
          const rawFrac = (y - anchors[i]) / span;
          const snapped = rawFrac < 0.04 ? 0 : (rawFrac > 0.96 ? 1 : rawFrac);
          progressIdx = i + snapped;
          break;
        }
      }
    }

    setDialTarget(progressIdx * STEP_DEG);
    const nearest = Math.round(progressIdx);
    if (nearest !== activeChapter) setActiveChapter(nearest, true);
  }

  window.addEventListener("scroll", updateScrollFromPage, { passive: true });

  function setCategory(cat) {
    activeCategory = cat;
    document.querySelectorAll("[data-cat-filter]").forEach(btn => {
      btn.setAttribute("aria-pressed", String(btn.dataset.catFilter === cat));
    });

    ALL_CHAPTERS.forEach(ch => {
      const el = document.getElementById(ch.id);
      if (!el) return;
      const show = cat === "all" || ch.cats.includes("all") || ch.cats.includes(cat);
      el.hidden = !show;
    });

    visibleChapters = ALL_CHAPTERS.filter(ch => cat === "all" || ch.cats.includes("all") || ch.cats.includes(cat));
    activeChapter = 0;
    dialCurrentDeg = 0;
    dialTargetDeg = 0;
    rebuildDialLabels();
    setActiveChapter(0, false);
    playTick(720, 0.018);

    if (cat !== "all") requestAnimationFrame(() => scrollToChapter(1));
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.querySelectorAll("[data-cat-filter]").forEach(btn => {
    btn.addEventListener("click", () => setCategory(btn.dataset.catFilter));
  });

  document.getElementById("dial-prev")?.addEventListener("click", () => scrollToChapter(activeChapter - 1));
  document.getElementById("dial-next")?.addEventListener("click", () => scrollToChapter(activeChapter + 1));

  let wheelCooldown = 0;
  dialWheelEl.addEventListener("wheel", (e) => {
    e.preventDefault();
    const now = performance.now();
    if (now - wheelCooldown < 240) return;
    wheelCooldown = now;
    scrollToChapter(activeChapter + (e.deltaY > 0 ? 1 : -1));
  }, { passive: false });

  let dragStartY = null;
  let dragStartIdx = 0;
  dialWheelEl.addEventListener("pointerdown", (e) => {
    dragStartY = e.clientY;
    dragStartIdx = activeChapter;
    dialWheelEl.setPointerCapture(e.pointerId);
  });
  dialWheelEl.addEventListener("pointermove", (e) => {
    if (dragStartY === null) return;
    const delta = (dragStartY - e.clientY) / 54;
    const nextIdx = Math.max(0, Math.min(visibleChapters.length - 1, Math.round(dragStartIdx + delta)));
    if (nextIdx !== activeChapter) scrollToChapter(nextIdx);
  });
  dialWheelEl.addEventListener("pointerup", () => { dragStartY = null; });
  dialWheelEl.addEventListener("pointercancel", () => { dragStartY = null; });

  /* -------------------------------------------------------------
     9. INTERACTIVE CHAPTER SWITCHERS (CROSSFADE + LOOP SYNCED)
     ------------------------------------------------------------- */
  // Chapter 01: Aura Live Themes
  function applyAuraTheme(key, { withTick = true, animate = true, isAuto = false } = {}) {
    const cfg = AURA_THEMES[key] || AURA_THEMES.volcanic;
    currentAuraTheme = key;
    if (stageStates.aura) stageStates.aura.currentKey = key;
    document.querySelectorAll("[data-aura-theme]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.auraTheme === key)));
    swapStageImage("aura", { src: cfg.src, alt: cfg.caption, lightPlate: cfg.lightPlate, containFit: cfg.containFit }, animate);
    document.getElementById("aura-caption").textContent = cfg.caption;
    if (!isAuto || visibleChapters[activeChapter]?.key === "aura") applyHue(cfg.hue);
    if (withTick) playTick(700, 0.016);
    if (!isAuto) stageStates.aura?.scheduleNext();
  }
  document.querySelectorAll("[data-aura-theme]").forEach(btn => {
    btn.addEventListener("click", () => applyAuraTheme(btn.dataset.auraTheme, { withTick: true, animate: true, isAuto: false }));
  });

  // Chapter 02: ExSLM Views & Ablations
  function applyExslmView(key, { withTick = true, animate = true, isAuto = false } = {}) {
    const cfg = EXSLM_VIEWS[key] || EXSLM_VIEWS.chat;
    currentExslmView = key;
    if (stageStates.exslm) stageStates.exslm.currentKey = key;
    document.querySelectorAll("[data-exslm-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.exslmView === key)));
    const cap = cfg.caption[lang];
    swapStageImage("exslm", { src: cfg.src, alt: cap, lightPlate: cfg.lightPlate, containFit: cfg.containFit }, animate);
    document.getElementById("exslm-stage-caption").textContent = cap;
    const vp = document.getElementById("exslm-viewport");
    vp?.querySelectorAll(".hotspot").forEach(h => { h.hidden = key !== "chat"; });
    if (withTick) playTick(680, 0.016);
    if (!isAuto) stageStates.exslm?.scheduleNext();
  }
  document.querySelectorAll("[data-exslm-view]").forEach(btn => {
    btn.addEventListener("click", () => applyExslmView(btn.dataset.exslmView, { withTick: true, animate: true, isAuto: false }));
  });

  function renderExslmAblations(selectedKey = "hybrid") {
    currentExslmKey = selectedKey;
    const list = document.getElementById("exslm-ablation-list");
    const note = document.getElementById("exslm-ablation-note");
    list.innerHTML = EXSLM_ABLATIONS.map(item => `
      <button type="button" class="ablation-row" data-ablation="${item.key}" aria-pressed="${item.key === selectedKey}">
        <span class="ablation-label">
          <span>${item.label[lang]}</span>
          <span class="ablation-tag ${item.tagClass}">${item.tag[lang]}</span>
        </span>
        <span class="ablation-val tabular">${item.val.toFixed(1)}%</span>
        <span class="ablation-bar-track">
          <span class="ablation-bar-fill" style="width: ${item.val}%; background: ${item.color};"></span>
        </span>
      </button>`).join("");
    const cur = EXSLM_ABLATIONS.find(x => x.key === selectedKey) || EXSLM_ABLATIONS[0];
    note.innerHTML = cur.note[lang];
    list.querySelectorAll("[data-ablation]").forEach(btn => {
      btn.addEventListener("click", () => {
        const k = btn.dataset.ablation;
        renderExslmAblations(k);
        playTick(k === "hyde" ? 420 : 720, 0.018);
        if (k === "hyde") captureSignal(1);
      });
    });
  }

  // Chapter 03: FlowReID Cameras & Batch Inversion
  function applyFlowCam(key, { withTick = true, animate = true, isAuto = false } = {}) {
    const cfg = FLOW_CAMS[key] || FLOW_CAMS.cam2;
    currentFlowCam = key;
    if (stageStates.flow) stageStates.flow.currentKey = key;
    document.querySelectorAll("[data-flow-cam]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.flowCam === key)));
    swapStageImage("flow", { src: cfg.src, alt: cfg.caption, lightPlate: cfg.lightPlate, containFit: cfg.containFit }, animate);
    document.getElementById("flow-cam-caption").textContent = cfg.caption;
    document.getElementById("flow-poi-badge").textContent = cfg.badge;
    const vp = document.getElementById("flow-viewport");
    const ret = vp?.querySelector(".poi-reticle");
    if (ret) ret.hidden = Boolean(cfg.lightPlate);
    vp?.querySelectorAll(".hotspot").forEach(h => { h.hidden = key !== "cam2"; });
    if (withTick) playTick(660, 0.016);
    if (!isAuto) stageStates.flow?.scheduleNext();
  }
  document.querySelectorAll("[data-flow-cam]").forEach(btn => {
    btn.addEventListener("click", () => applyFlowCam(btn.dataset.flowCam, { withTick: true, animate: true, isAuto: false }));
  });

  function renderFlowBatch(mode = "b1") {
    currentBatchMode = mode;
    const cfg = FLOW_BATCH[mode];
    document.getElementById("flow-inversion-bars").innerHTML = cfg.cards.map(c => `
      <div class="inv-card ${c.leader ? "leader" : ""}">
        <div class="inv-model">
          <span>${c.model}</span>
          <span style="font-family: var(--font-mono); font-size: 0.69rem; color: var(--ink-muted);">${c.params}</span>
        </div>
        <div class="inv-num tabular">${c.val}</div>
        <div class="inv-sub">${c.sub[lang]}</div>
      </div>`).join("");
    document.getElementById("flow-inversion-note").innerHTML = cfg.note[lang];
  }
  document.querySelectorAll("[data-batch-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
      const m = btn.dataset.batchMode;
      document.querySelectorAll("[data-batch-mode]").forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
      renderFlowBatch(m);
      playTick(m === "b64" ? 820 : 600, 0.018);
      if (m === "b64") captureSignal(2);
    });
  });

  // Chapter 04: KargoVision & AddressNorm
  function applyKargoView(key, { withTick = true, animate = true, isAuto = false } = {}) {
    const cfg = KARGO_VIEWS[key] || KARGO_VIEWS.detect;
    currentKargoView = key;
    if (stageStates.kargo) stageStates.kargo.currentKey = key;
    document.querySelectorAll("[data-kargo-view]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.kargoView === key)));
    swapStageImage("kargo", { src: cfg.src, alt: cfg.caption, lightPlate: cfg.lightPlate, containFit: cfg.containFit }, animate);
    document.getElementById("kargo-caption").textContent = cfg.caption;
    const vp = document.getElementById("kargo-viewport");
    vp?.querySelectorAll(".hotspot").forEach(h => { h.hidden = key !== "detect"; });
    if (withTick) playTick(680, 0.016);
    if (!isAuto) stageStates.kargo?.scheduleNext();
  }
  document.querySelectorAll("[data-kargo-view]").forEach(btn => {
    btn.addEventListener("click", () => applyKargoView(btn.dataset.kargoView, { withTick: true, animate: true, isAuto: false }));
  });

  // Chapter 05: Yeelight Studio Modes
  function applyYeeMode(key, { withTick = true, animate = true, isAuto = false } = {}) {
    const cfg = YEE_MODES[key] || YEE_MODES.fft;
    currentYeeMode = key;
    if (stageStates.yee) stageStates.yee.currentKey = key;
    document.querySelectorAll("[data-yee-mode]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.yeeMode === key)));
    swapStageImage("yee", { src: cfg.src, alt: cfg.caption, lightPlate: cfg.lightPlate, containFit: cfg.containFit }, animate);
    document.getElementById("yee-caption").textContent = cfg.caption;
    const bar = document.getElementById("yee-ambilight-bar");
    if (bar) {
      bar.style.background = cfg.grad;
      bar.style.boxShadow = cfg.glow;
    }
    const vp = document.getElementById("yee-viewport");
    vp?.querySelectorAll(".hotspot").forEach(h => { h.hidden = key !== "fft"; });
    if (withTick) playTick(680, 0.016);
    if (!isAuto) stageStates.yee?.scheduleNext();
  }
  document.querySelectorAll("[data-yee-mode]").forEach(btn => {
    btn.addEventListener("click", () => applyYeeMode(btn.dataset.yeeMode, { withTick: true, animate: true, isAuto: false }));
  });

  // Chapter 06: Baykuş, SudokuScan AR, Istanbul Traffic
  function applyShippedTab(key, { withTick = true, animate = true, isAuto = false } = {}) {
    const cfg = SHIPPED_TABS[key] || SHIPPED_TABS.baykus;
    currentShippedTab = key;
    if (stageStates.shipped) stageStates.shipped.currentKey = key;
    document.querySelectorAll("[data-shipped-tab]").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.shippedTab === key)));
    const cap = cfg.caption[lang];
    swapStageImage("shipped", { src: cfg.src, alt: cap, lightPlate: cfg.lightPlate, containFit: cfg.containFit }, animate);
    document.getElementById("shipped-caption").textContent = cap;
    document.getElementById("shipped-desc").innerHTML = cfg.desc[lang];
    const link = document.getElementById("shipped-link");
    link.href = cfg.link;
    link.textContent = cfg.linkText[lang];
    if (withTick) playTick(690, 0.016);
    if (!isAuto) stageStates.shipped?.scheduleNext();
  }
  document.querySelectorAll("[data-shipped-tab]").forEach(btn => {
    btn.addEventListener("click", () => applyShippedTab(btn.dataset.shippedTab, { withTick: true, animate: true, isAuto: false }));
  });

  /* -------------------------------------------------------------
     10. HOTSPOTS, SIGNALS & AFTER HOURS VAULT
     ------------------------------------------------------------- */
  function updateVaultUI() {
    const count = capturedSignals.size;
    document.querySelectorAll("#signal-dots .signal-dot").forEach(dot => {
      dot.classList.toggle("lit", vaultUnlocked || capturedSignals.has(Number(dot.dataset.dot)));
    });
    const statusText = document.getElementById("vault-status-text");
    const lockedBody = document.getElementById("vault-locked-body");
    const unlockedBody = document.getElementById("vault-unlocked-body");
    const quickBtn = document.getElementById("vault-quick-unlock");
    const secretDialItem = dialLabelsEl.querySelector(".secret-notch");

    if (vaultUnlocked) {
      statusText.textContent = lang === "tr" ? "YÖNETİCİ ERİŞİMİ // KASA AÇIK" : "ADMIN ACCESS // VAULT UNLOCKED";
      lockedBody.hidden = true;
      unlockedBody.hidden = false;
      quickBtn.hidden = true;
      secretDialItem?.classList.add("unlocked");
    } else {
      statusText.textContent = lang === "tr" ? `${count} / 3 SİNYAL YAKALANDI` : `${count} / 3 SIGNALS CAPTURED`;
      lockedBody.hidden = false;
      unlockedBody.hidden = true;
      quickBtn.hidden = false;
    }

    document.querySelectorAll("[data-signal]").forEach(el => {
      if (capturedSignals.has(Number(el.dataset.signal))) el.classList.add("captured");
    });
  }

  function unlockVault(reasonMsg) {
    vaultUnlocked = true;
    [1, 2, 3].forEach(n => capturedSignals.add(n));
    try {
      localStorage.setItem("ka_vault", "1");
      localStorage.setItem("ka_signals", JSON.stringify([1, 2, 3]));
    } catch (e) {}
    updateVaultUI();
    playTick(880, 0.04, 0.045);
    showToast(reasonMsg || (lang === "tr" ? "After Hours Kasası açıldı — OKLCH Atmosfer Kilidi aktif!" : "After Hours Vault unlocked — OKLCH Tuner active!"));
  }

  function captureSignal(num) {
    if (capturedSignals.has(num)) return;
    capturedSignals.add(num);
    try { localStorage.setItem("ka_signals", JSON.stringify(Array.from(capturedSignals))); } catch (e) {}
    updateVaultUI();
    if (capturedSignals.size >= 3 && !vaultUnlocked) {
      unlockVault(lang === "tr" ? "3/3 Sinyal yakalandı — After Hours Kasası açıldı!" : "3/3 Signals captured — After Hours Vault unlocked!");
    } else {
      showToast(lang === "tr" ? `Sinyal 0${num} yakalandı (${capturedSignals.size}/3)` : `Signal 0${num} captured (${capturedSignals.size}/3)`);
    }
  }

  document.querySelectorAll("[data-hotspot]").forEach(hs => {
    const btn = hs.querySelector(".hotspot-dot");
    btn?.addEventListener("click", (e) => {
      e.stopPropagation();
      const wasOpen = hs.classList.contains("open");
      document.querySelectorAll("[data-hotspot].open").forEach(o => o.classList.remove("open"));
      if (!wasOpen) hs.classList.add("open");
      playTick(740, 0.016);
      if (hs.dataset.signal) captureSignal(Number(hs.dataset.signal));
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("[data-hotspot]")) {
      document.querySelectorAll("[data-hotspot].open").forEach(o => o.classList.remove("open"));
    }
  });

  document.getElementById("vault-quick-unlock")?.addEventListener("click", () => unlockVault());

  document.querySelectorAll("[data-dim-hue]").forEach(pill => {
    const hVal = pill.dataset.dimHue;
    pill.setAttribute("aria-pressed", String((lockedHue === null && hVal === "auto") || (lockedHue !== null && String(lockedHue) === hVal)));
    pill.addEventListener("click", () => {
      document.querySelectorAll("[data-dim-hue]").forEach(p => p.setAttribute("aria-pressed", String(p === pill)));
      if (hVal === "auto") {
        lockedHue = null;
        try { localStorage.removeItem("ka_locked_hue"); } catch (e) {}
        applyHue(visibleChapters[activeChapter].hue);
        showToast(lang === "tr" ? "Atmosfer kadrana bağlandı" : "Atmosphere synced to Orbital Dial");
      } else {
        lockedHue = Number(hVal);
        try { localStorage.setItem("ka_locked_hue", hVal); } catch (e) {}
        applyHue(lockedHue);
        showToast((lang === "tr" ? "Atmosfer kilitlendi: " : "Dimension locked: ") + pill.textContent.trim());
      }
      playTick(760, 0.018);
    });
  });

  /* -------------------------------------------------------------
     11. POLARITY, SOUND, LIVE CLOCK, COPY EMAIL & LIGHTBOX
     ------------------------------------------------------------- */
  document.getElementById("polarity-toggle")?.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-polarity") === "light" ? "light" : "dark";
    const next = cur === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-polarity", next);
    try { localStorage.setItem("ka_polarity", next); } catch (e) {}
    playTick(next === "light" ? 820 : 520, 0.02);
    showToast(lang === "tr"
      ? (next === "light" ? "Açık kağıt teması" : "Karanlık obsidian teması")
      : (next === "light" ? "Paper Light theme" : "Obsidian Dark theme"));
  });

  const soundBtn = document.getElementById("sound-toggle");
  const soundWaves = document.getElementById("sound-waves");
  function syncSoundUI() {
    soundBtn?.setAttribute("aria-pressed", String(soundEnabled));
    soundWaves?.setAttribute("opacity", soundEnabled ? "1" : "0.32");
  }
  syncSoundUI();

  soundBtn?.addEventListener("click", () => {
    soundEnabled = !soundEnabled;
    try { localStorage.setItem("ka_sound", soundEnabled ? "1" : "0"); } catch (e) {}
    syncSoundUI();
    if (soundEnabled) {
      playTick(760, 0.024, 0.04);
      showToast(lang === "tr" ? "Kadran sesi açık" : "Dial sound enabled");
    } else {
      showToast(lang === "tr" ? "Ses kapatıldı" : "Sound muted");
    }
  });

  function copyEmail() {
    navigator.clipboard?.writeText("atack@mef.edu.tr").then(() => {
      playTick(840, 0.02);
      showToast(lang === "tr" ? "Kopyalandı: atack@mef.edu.tr" : "Copied atack@mef.edu.tr");
    }).catch(() => showToast("atack@mef.edu.tr"));
  }
  document.getElementById("copy-email-hero")?.addEventListener("click", copyEmail);
  document.getElementById("copy-email-info")?.addEventListener("click", copyEmail);

  const clockEl = document.getElementById("ist-clock");
  function updateClock() {
    if (!clockEl || document.hidden) return;
    try {
      const fmt = new Intl.DateTimeFormat("tr-TR", {
        timeZone: "Europe/Istanbul",
        hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
      });
      clockEl.textContent = `IST ${fmt.format(new Date())}`;
    } catch (e) { clockEl.textContent = "IST UTC+3"; }
  }
  updateClock();
  setInterval(updateClock, 1000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateClock();
    syncParticleLoop();
    refreshAllLoops();
  });

  const lbDialog = document.getElementById("lightbox-dialog");
  const lbImg = document.getElementById("lightbox-img");
  const lbCap = document.getElementById("lightbox-caption");

  function openLightbox(imgEl) {
    if (!imgEl || !lbDialog || !imgEl.getAttribute("src")) return;
    lbImg.src = imgEl.src;
    lbImg.alt = imgEl.alt || "";
    lbCap.textContent = imgEl.alt || "Önizleme";
    lbDialog.showModal();
    refreshAllLoops();
    playTick(720, 0.016);
  }
  document.querySelectorAll("img[data-lightbox]").forEach(img => {
    img.addEventListener("click", () => {
      if (img.classList.contains("active")) openLightbox(img);
    });
  });
  document.querySelectorAll("[data-zoom-stage]").forEach(btn => {
    btn.addEventListener("click", () => openLightbox(getStageActiveImg(btn.dataset.zoomStage)));
  });
  document.getElementById("lightbox-close")?.addEventListener("click", () => lbDialog.close());
  lbDialog?.addEventListener("click", (e) => { if (e.target === lbDialog) lbDialog.close(); });
  lbDialog?.addEventListener("close", refreshAllLoops);

  /* -------------------------------------------------------------
     12. COMMAND PALETTE (⌘K) + 1-CHAPTER ↑/↓ GLOBAL SNAP KEYS
     ------------------------------------------------------------- */
  const cmdkDialog = document.getElementById("cmdk-dialog");
  const cmdkInput = document.getElementById("cmdk-input");
  const cmdkList = document.getElementById("cmdk-list");
  let cmdkSelection = 0;
  let currentMatches = [];

  function buildCommands() {
    const isTr = lang === "tr";
    return [
      ...visibleChapters.map((ch, idx) => ({
        title: `${chapterDisplayNum(ch, idx)} · ${ch.label[lang]}`,
        hint: ch.secret ? (isTr ? "Gizli Kasa" : "Vault") : (isTr ? "Bölüme Atla" : "Chapter"),
        run: () => scrollToChapter(idx)
      })),
      {
        title: isTr ? (depth === "showcase" ? "Teknik Görünüme Geç (Benchmark & Ablasyon)" : "Vitrin Görünümüne Geç (Sade Akış)") : (depth === "showcase" ? "Switch to Deep Tech Mode" : "Switch to Showcase Mode"),
        hint: isTr ? "Detay" : "Depth",
        run: () => setDepth(depth === "showcase" ? "tech" : "showcase")
      },
      {
        title: isTr ? "Dili İngilizce Yap (EN)" : "Switch Language to Turkish (TR)",
        hint: "TR / EN",
        run: () => document.getElementById("lang-toggle").click()
      },
      {
        title: isTr ? (particlesEnabled ? "Atmosfer Partiküllerini Kapat" : "Atmosfer Partiküllerini Aç") : (particlesEnabled ? "Disable Ambient Particles" : "Enable Ambient Particles"),
        hint: isTr ? "Efekt" : "FX",
        run: toggleParticles
      },
      { title: isTr ? "Hakkımda & Deneyim Sekmesi" : "Open Info & Experience", hint: isTr ? "Görünüm" : "View", run: () => setView("info") },
      { title: isTr ? "Karanlık / Açık Tema Değiştir" : "Toggle Dark / Paper Light", hint: isTr ? "Tema" : "Theme", run: () => document.getElementById("polarity-toggle").click() },
      { title: isTr ? "Kadran Sesini Aç / Kapat" : "Toggle Dial Sound", hint: isTr ? "Ses" : "Audio", run: () => document.getElementById("sound-toggle").click() },
      { title: isTr ? "E-postayı Kopyala (atack@mef.edu.tr)" : "Copy Email (atack@mef.edu.tr)", hint: isTr ? "İletişim" : "Contact", run: copyEmail },
      { title: "GitHub (@Kremelim)", hint: "↗", run: () => window.open("https://github.com/Kremelim", "_blank", "noopener") },
      { title: "LinkedIn", hint: "↗", run: () => window.open("https://linkedin.com/in/kerematac", "_blank", "noopener") }
    ];
  }

  function renderCmdk(query = "") {
    const q = query.trim().toLowerCase();
    const isSecret = SECRET_PASSPHRASES.has(q);
    let matches = buildCommands().filter(c => !q || c.title.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    if (isSecret) {
      matches = [{
        title: (lang === "tr" ? `Şifre kabul edildi: "${q.toUpperCase()}" → Kasayı Aç` : `Passphrase accepted: "${q.toUpperCase()}" → Unlock Vault`),
        hint: "ADMIN ↵",
        run: () => {
          unlockVault(lang === "tr" ? `"${q}" şifresi doğrulandı — After Hours Kasası açıldı!` : `Passphrase "${q}" accepted — Vault unlocked!`);
          scrollToChapter(visibleChapters.length - 1);
        }
      }, ...matches];
    }
    cmdkSelection = Math.min(cmdkSelection, Math.max(0, matches.length - 1));
    cmdkList.innerHTML = matches.map((m, i) => `
      <button type="button" class="cmdk-item ${i === cmdkSelection ? "selected" : ""}" data-cmd-idx="${i}">
        <span>${m.title}</span>
        <span class="cmdk-item-k">${m.hint}</span>
      </button>`).join("") || `<div style="padding: 14px; font-size: 0.82rem; color: var(--ink-muted);">${lang === "tr" ? "Eşleşen komut yok…" : "No matching commands…"}</div>`;
    cmdkList.querySelectorAll("[data-cmd-idx]").forEach(btn => {
      btn.addEventListener("click", () => {
        const fn = matches[Number(btn.dataset.cmdIdx)]?.run;
        cmdkDialog.close();
        if (fn) fn();
      });
    });
    return matches;
  }

  function openCmdk() {
    cmdkInput.value = "";
    cmdkSelection = 0;
    currentMatches = renderCmdk("");
    cmdkDialog.showModal();
    refreshAllLoops();
    cmdkInput.focus();
    playTick(720, 0.016);
  }

  document.getElementById("cmdk-trigger")?.addEventListener("click", openCmdk);
  document.getElementById("cmdk-close")?.addEventListener("click", () => cmdkDialog.close());
  cmdkDialog?.addEventListener("click", (e) => { if (e.target === cmdkDialog) cmdkDialog.close(); });
  cmdkDialog?.addEventListener("close", refreshAllLoops);

  cmdkInput?.addEventListener("input", () => {
    cmdkSelection = 0;
    currentMatches = renderCmdk(cmdkInput.value);
  });
  cmdkInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      cmdkSelection = Math.min(currentMatches.length - 1, cmdkSelection + 1);
      currentMatches = renderCmdk(cmdkInput.value);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      cmdkSelection = Math.max(0, cmdkSelection - 1);
      currentMatches = renderCmdk(cmdkInput.value);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const target = currentMatches[cmdkSelection];
      if (target) { cmdkDialog.close(); target.run(); }
    }
  });

  let keyNavCooldown = 0;
  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdkDialog.open) cmdkDialog.close();
      else openCmdk();
      return;
    }
    if (cmdkDialog.open || lbDialog.open) return;
    if (document.activeElement && ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;
    if (currentView !== "work") return;

    if (e.key === "ArrowDown" || e.key === "PageDown" || e.key === "j") {
      e.preventDefault();
      const now = performance.now();
      if (now - keyNavCooldown < 240) return;
      keyNavCooldown = now;
      scrollToChapter(activeChapter + 1);
    } else if (e.key === "ArrowUp" || e.key === "PageUp" || e.key === "k") {
      e.preventDefault();
      const now = performance.now();
      if (now - keyNavCooldown < 240) return;
      keyNavCooldown = now;
      scrollToChapter(activeChapter - 1);
    }
  });

  /* -------------------------------------------------------------
     13. REGISTER AUTO-LOOPS & INITIALIZE
     ------------------------------------------------------------- */
  registerStageLoop("aura", () => ["volcanic", "runway", "noir", "studio", "focus"], applyAuraTheme);
  registerStageLoop("exslm", () => (
    depth === "tech"
      ? ["chat", "promptlab", "docs", "models", "login", "arch", "chart"]
      : ["chat", "promptlab", "docs", "models", "login"]
  ), applyExslmView);
  registerStageLoop("flow", () => (
    depth === "tech" ? ["cam2", "cam1", "cam3", "pareto"] : ["cam2", "cam1", "cam3"]
  ), applyFlowCam);
  registerStageLoop("kargo", () => ["detect", "dup", "zpl"], applyKargoView);
  registerStageLoop("yee", () => ["fft", "ambilight", "control", "scenes"], applyYeeMode);
  registerStageLoop("shipped", () => ["baykus", "sudoku", "traffic"], applyShippedTab);

  document.querySelectorAll(".media-stage[data-stage]").forEach(el => stageObserver.observe(el));

  buildDialTicks();
  setDepth(depth, true);
  applyLanguage();
  setActiveChapter(0, false);
  renderDialAngle(0);
  initParticles();

  requestAnimationFrame(() => {
    positionNavIndicator("work");
    updateScrollFromPage();
  });

  console.log("%c// CAN YOU HEAR ME?", "color:#fbbf24;font-family:monospace;font-size:13px;font-weight:bold");
  console.log("%c⌘K / Ctrl+K → 'finch', 'tardis', 'logpose', 'c137', 'dexter' veya 'valhalla' yaz.", "color:#94a3b8;font-family:monospace;font-size:11px");
})();
