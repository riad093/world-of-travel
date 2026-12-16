/* =========================================================
   World of Travel — contenu du site / محتوى الموقع
   Textes bilingues : "Français|العربية"  ou  { fr: "...", ar: "..." }
   Prix en DZD. Images : "u:<id-unsplash>", URL complète (Wikimedia
   Commons, licence CC — créditer « Wikimedia Commons » ou remplacer
   par vos propres photos), ou "local:assets/img/photo.jpg".
   ⚠ Prix, dates et avis ci-dessous sont des EXEMPLES à remplacer.
   ========================================================= */

const AGENCY = {
  name: "World of Travel",
  phone: "0654 74 42 45",
  phoneIntl: "+213654744245",
  whatsapp: "213654744245",
  email: "worldoftravel.dz@gmail.com",
  instagram: "https://www.instagram.com/worldoftravel.dz/",
  facebook: "https://www.facebook.com/profile.php?id=61596367783148",
  /* Réception des demandes (réservations + voyages sur mesure) :
     - laissez "" : les demandes sont envoyées par WhatsApp et gardées
       dans le navigateur (mode démo du tableau de bord).
     - mettez "api/requests.php" une fois le site hébergé sur un serveur
       PHP : toutes les demandes arrivent dans admin.html.            */
  apiUrl: "",
  // Code d'accès du tableau de bord en mode démo (sans serveur).
  // En mode serveur, le mot de passe est défini dans api/config.php.
  adminDemoCode: "melissa2004"
};

const CATEGORIES = {
  domestic: {
    label: "Tourisme national|السياحة الداخلية",
    short: "Algérie|الجزائر",
    number: "01",
    intro: {
      fr: "Des terrasses blanches d'Alger aux dunes rouges de Timimoun — redécouvrez un pays qui contient un continent de paysages.",
      ar: "من شرفات الجزائر البيضاء إلى كثبان تيميمون الحمراء — اكتشفوا من جديد بلدًا يحمل قارة كاملة من المناظر."
    }
  },
  international: {
    label: "Tourisme international|السياحة الدولية",
    short: "Monde|العالم",
    number: "02",
    intro: {
      fr: "Des séjours soigneusement choisis, vols depuis l'Algérie, hôtels de confiance et une équipe qui répond sur WhatsApp.",
      ar: "رحلات مختارة بعناية، طيران من الجزائر، فنادق موثوقة وفريق يجيبكم عبر واتساب."
    }
  },
  religious: {
    label: "Tourisme religieux|السياحة الدينية",
    short: "Hajj & Omra|الحج والعمرة",
    number: "03",
    intro: {
      fr: "Pèlerinages accompagnés, guides expérimentés, hôtels proches du Haram et toutes les formalités prises en charge.",
      ar: "حج وعمرة بمرافقة مرشدين ذوي خبرة، فنادق قريبة من الحرم وجميع الإجراءات على عاتقنا."
    }
  }
};

/* Listes de référence */
const CITIES = {
  algiers: "Alger|الجزائر العاصمة", oran: "Oran|وهران", constantine: "Constantine|قسنطينة",
  annaba: "Annaba|عنابة", setif: "Sétif|سطيف", tlemcen: "Tlemcen|تلمسان", bejaia: "Béjaïa|بجاية"
};
const TRANSPORT = {
  flight: "Avion|طائرة", bus: "Autocar|حافلة", train: "Train|قطار",
  flight_train: "Avion + train|طائرة + قطار", flight_4x4: "Avion + 4×4|طائرة + 4×4"
};
const AVAILABILITY = {
  available: "Disponible|متوفر", limited: "Places limitées|أماكن محدودة",
  last: "Dernières places|آخر الأماكن", request: "Sur demande (quota officiel)|حسب الطلب (الحصة الرسمية)"
};
const HOTELS = {
  "3": "Hôtel 3★|فندق 3 نجوم", "4": "Hôtel 4★|فندق 4 نجوم", "5": "Hôtel 5★|فندق 5 نجوم",
  guesthouse: "Maison d'hôtes + bivouac|دار ضيافة + مخيم", "4_camp": "Hôtel 4★ + camp|فندق 4 نجوم + مخيم",
  "4_cruise": "Hôtel 4★ + croisière|فندق 4 نجوم + رحلة نيلية"
};
const TRIP_TYPES = {
  family: "Famille|عائلة", friends: "Amis|أصدقاء", couple: "Couple / lune de miel|زوجان / شهر العسل",
  group: "Groupe|مجموعة", school: "École / université|مدرسة / جامعة", organization: "Entreprise / association|مؤسسة / جمعية",
  religious: "Religieux (Omra, Hajj…)|ديني (عمرة، حج…)", other: "Autre|أخرى"
};
const SERVICES = {
  flight: "Billets d'avion|تذاكر الطيران", hotel: "Hébergement|الإقامة", visa: "Visa|التأشيرة",
  transfers: "Transferts|التنقلات", guide: "Guide / excursions|مرشد / جولات", insurance: "Assurance voyage|تأمين السفر"
};

const DESTINATIONS = [
  /* ---------------- NATIONAL ---------------- */
  {
    id: "algiers", name: "Alger|الجزائر العاصمة", country: "Algérie|الجزائر", category: "domestic",
    tagline: "El Bahdja, la ville blanche au-dessus de la baie|البهجة، المدينة البيضاء المطلة على الخليج",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/La_baie_d%27Alger_%28cropped%29.jpg/1920px-La_baie_d%27Alger_%28cropped%29.jpg",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/AlgerCasbah.jpg/1920px-AlgerCasbah.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Djama%C3%A2_El_Djaza%C3%AFr_%E2%80%93_The_Great_Mosque_of_Algiers_11.jpg/1920px-Djama%C3%A2_El_Djaza%C3%AFr_%E2%80%93_The_Great_Mosque_of_Algiers_11.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Alger_Memorial-du-Martyr_IMG_1160.JPG/1920px-Alger_Memorial-du-Martyr_IMG_1160.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Notre_Dame_d%27Afrique2_cropped.jpg/1920px-Notre_Dame_d%27Afrique2_cropped.jpg"
    ],
    description: {
      fr: "Alger s'élève en gradins blancs au-dessus de sa baie : la Casbah classée à l'UNESCO et ses ruelles en escaliers, les boulevards haussmanniens du centre, le Maqam Echahid qui veille sur la ville et Djamaa El Djazaïr, au plus haut minaret du monde. Nos séjours mêlent visites patrimoniales guidées et soirées en bord de mer à Sidi Fredj et Tipaza.",
      ar: "تتدرج الجزائر العاصمة بمبانيها البيضاء فوق خليجها: القصبة المصنفة لدى اليونسكو بأزقتها وسلالمها، شوارع وسط المدينة العريقة، مقام الشهيد المطل على المدينة، وجامع الجزائر بأعلى مئذنة في العالم. تجمع رحلاتنا بين جولات تراثية مع مرشد وأمسيات على شاطئ سيدي فرج وتيبازة."
    },
    highlights: ["Visite guidée de la Casbah|جولة في القصبة مع مرشد", "Notre-Dame d'Afrique|كنيسة السيدة الإفريقية", "Djamaa El Djazaïr|جامع الجزائر", "Ruines romaines de Tipaza|آثار تيبازة الرومانية"],
    accommodation: {
      fr: "Hôtels 4★ au centre (Hydra, front de mer), petit-déjeuner inclus. Chambre 5★ vue mer sur demande.",
      ar: "فنادق 4 نجوم في وسط المدينة (حيدرة، الواجهة البحرية) مع فطور الصباح. غرفة 5 نجوم مطلة على البحر عند الطلب."
    },
    packages: [
      { name: "Week-end patrimoine à Alger|عطلة نهاية الأسبوع التراثية في العاصمة", days: 3, nights: 2, departure: "oran", hotel: "4", transport: "train", price: 38000, availability: "available", dates: ["2027-01-15", "2027-02-12", "2027-03-19"], includes: ["Hôtel + petit-déjeuner|فندق + فطور", "Guide de la Casbah|مرشد القصبة", "Excursion à Tipaza|رحلة إلى تيبازة"] },
      { name: "Découverte Alger & Tipaza|اكتشاف العاصمة وتيبازة", days: 5, nights: 4, departure: "constantine", hotel: "4", transport: "flight", price: 64000, availability: "limited", dates: ["2027-02-05", "2027-04-02"], includes: ["Vol intérieur|رحلة داخلية", "Hôtel + petit-déjeuner|فندق + فطور", "Tous les transferts|جميع التنقلات", "2 visites guidées|جولتان مع مرشد"] }
    ]
  },
  {
    id: "oran", name: "Oran|وهران", country: "Algérie|الجزائر", category: "domestic",
    tagline: "El Bahia, la radieuse de l'Ouest|الباهية، جوهرة الغرب",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/MOts_Murdjajou_surplombant_Oran_%2813%29.jpg/1920px-MOts_Murdjajou_surplombant_Oran_%2813%29.jpg",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/31-4_Chapelle_de_Santa-Cruz_%287%29.jpg/1920px-31-4_Chapelle_de_Santa-Cruz_%287%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/6/64/Ain_turck%2C_Oran_Province_%28Algeria%29.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Mosqu%C3%A9e_Abdallah_Ibn_Salam_%28ancienne_Synagogue_d%27Oran%29_en_2011.JPG/1920px-Mosqu%C3%A9e_Abdallah_Ibn_Salam_%28ancienne_Synagogue_d%27Oran%29_en_2011.JPG",
      "https://upload.wikimedia.org/wikipedia/commons/e/ee/Sidi-Ferruch_le_26_Juin_2013_%28Alger%29.jpg"
    ],
    description: {
      fr: "Oran, c'est la musique, la mer et la lumière. Montez au fort de Santa Cruz pour la vue sur le port, flânez sur le Front de Mer au coucher du soleil et profitez des plages des Andalouses et d'Aïn El Turck. Les soirées appartiennent aux sardines grillées et au raï.",
      ar: "وهران مدينة الموسيقى والبحر والضوء. اصعدوا إلى قلعة سانتا كروز للاستمتاع بإطلالة الميناء، تجولوا في الواجهة البحرية عند الغروب واستمتعوا بشواطئ الأندلسيات وعين الترك. أما الأمسيات فللسردين المشوي وأغاني الراي."
    },
    highlights: ["Fort et chapelle de Santa Cruz|قلعة سانتا كروز", "Front de Mer|الواجهة البحرية", "Plage des Andalouses|شاطئ الأندلسيات", "Quartier Sidi El Houari|حي سيدي الهواري"],
    accommodation: {
      fr: "Hôtels 4★ sur la corniche avec petit-déjeuner ; complexes balnéaires aux Andalouses en été.",
      ar: "فنادق 4 نجوم على الكورنيش مع فطور الصباح؛ ومنتجعات شاطئية في الأندلسيات صيفًا."
    },
    packages: [
      { name: "Escapade balnéaire à Oran|نزهة بحرية في وهران", days: 4, nights: 3, departure: "algiers", hotel: "4", transport: "bus", price: 42000, availability: "available", dates: ["2027-05-14", "2027-06-11", "2027-07-09"], includes: ["Transport en autocar|النقل بالحافلة", "Hôtel + petit-déjeuner|فندق + فطور", "Visite de la ville|جولة في المدينة"] },
      { name: "Été à El Bahia|صيف في الباهية", days: 7, nights: 6, departure: "algiers", hotel: "5", transport: "flight", price: 98000, availability: "limited", dates: ["2027-07-01", "2027-08-05"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Complexe en demi-pension|منتجع بنصف إقامة", "Transferts|التنقلات"] }
    ]
  },
  {
    id: "bejaia", name: "Béjaïa|بجاية", country: "Algérie|الجزائر", category: "domestic",
    tagline: "Là où la montagne plonge dans la mer|حيث يعانق الجبل البحر",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/B%C3%A9ja%C3%AFa_brise_de_mer.jpg/1920px-B%C3%A9ja%C3%AFa_brise_de_mer.jpg",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Les_Aiguades.jpg/1920px-Les_Aiguades.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8e/DJURDJURA6.jpg/1920px-DJURDJURA6.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/3/3d/Aokas.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b6/View_of_Tipasa_01.jpg/1920px-View_of_Tipasa_01.jpg"
    ],
    description: {
      fr: "Béjaïa entoure un golfe turquoise : le parc national de Gouraya et ses singes magots, le phare du Cap Carbon perché sur la falaise, le sentier du Pic des Singes et les plages de Tichy et Aokas. Un été parfait entre randonnée, baignade et hospitalité kabyle.",
      ar: "تحيط بجاية بخليج فيروزي: الحظيرة الوطنية لقوراية وقرودها، منارة رأس كاربون فوق المنحدرات، مسار قمة القردة وشواطئ تيشي وأوقاس. صيف مثالي بين المشي والسباحة وكرم الضيافة القبائلية."
    },
    highlights: ["Phare du Cap Carbon|منارة رأس كاربون", "Parc national de Gouraya|حظيرة قوراية الوطنية", "Plages de Tichy et Aokas|شواطئ تيشي وأوقاس", "Villages kabyles|القرى القبائلية"],
    accommodation: {
      fr: "Hôtels 3★ et 4★ face à la mer à Tichy, demi-pension possible.",
      ar: "فنادق 3 و4 نجوم مقابل البحر في تيشي، مع إمكانية نصف الإقامة."
    },
    packages: [
      { name: "Côte de Béjaïa & Gouraya|ساحل بجاية وقوراية", days: 5, nights: 4, departure: "algiers", hotel: "4", transport: "bus", price: 52000, availability: "available", dates: ["2027-06-04", "2027-07-02", "2027-08-06"], includes: ["Transport en autocar|النقل بالحافلة", "Hôtel en demi-pension|فندق بنصف إقامة", "Sortie en bateau|نزهة بالقارب", "Randonnée guidée|مشي مع مرشد"] }
    ]
  },
  {
    id: "constantine", name: "Constantine|قسنطينة", country: "Algérie|الجزائر", category: "domestic",
    tagline: "La ville des ponts suspendus|مدينة الجسور المعلقة",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ea/Constantine_bridge_in_spring.jpg/1920px-Constantine_bridge_in_spring.jpg",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9c/1_Pont_de_Sidi_M%27Cid.JPG/1920px-1_Pont_de_Sidi_M%27Cid.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Ahmed_Bey_Palace_10.jpg/1920px-Ahmed_Bey_Palace_10.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/24/Tiddis_01.jpg/1920px-Tiddis_01.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Abd_al-Q%C3%A1dir_18.jpg/1920px-Abd_al-Q%C3%A1dir_18.jpg"
    ],
    description: {
      fr: "Bâtie sur un rocher fendu par les gorges du Rhumel, Constantine est l'une des plus anciennes villes du monde. Traversez le pont de Sidi M'Cid, visitez la mosquée Émir Abdelkader, le palais d'Ahmed Bey et le site romain de Tiddis, puis goûtez aux pâtisseries et au malouf de la ville.",
      ar: "قسنطينة المبنية على صخرة يشقها وادي الرمال من أقدم مدن العالم. اعبروا جسر سيدي مسيد، وزوروا جامع الأمير عبد القادر وقصر أحمد باي وموقع تيديس الروماني، ثم تذوقوا حلويات المدينة واستمعوا إلى المالوف."
    },
    highlights: ["Pont de Sidi M'Cid|جسر سيدي مسيد", "Mosquée Émir Abdelkader|جامع الأمير عبد القادر", "Palais d'Ahmed Bey|قصر أحمد باي", "Cité romaine de Tiddis|مدينة تيديس الرومانية"],
    accommodation: {
      fr: "Hôtels 4★ au centre avec vue sur les gorges ; option 5★ sur demande.",
      ar: "فنادق 4 نجوم في وسط المدينة مطلة على الوادي؛ وخيار 5 نجوم عند الطلب."
    },
    packages: [
      { name: "Constantine, ponts & histoire|قسنطينة، الجسور والتاريخ", days: 4, nights: 3, departure: "algiers", hotel: "4", transport: "flight", price: 58000, availability: "available", dates: ["2027-03-12", "2027-04-16", "2027-05-21"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Hôtel + petit-déjeuner|فندق + فطور", "Visite guidée|جولة مع مرشد", "Excursion à Tiddis|رحلة إلى تيديس"] }
    ]
  },
  {
    id: "djanet", name: "Djanet|جانت", country: "Algérie|الجزائر", category: "domestic",
    tagline: "Le Tassili n'Ajjer, musée à ciel ouvert du Sahara|طاسيلي ناجر، متحف الصحراء المفتوح",
    cover: "u:1509316785289-025f5b846b35",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/20/Overview_of_Djanet%2C_Algeria_%28April_2025%29.jpg/1920px-Overview_of_Djanet%2C_Algeria_%28April_2025%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Tadrart_Rouge.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cb/Homme_toureg.jpg/1920px-Homme_toureg.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/d/df/ErgAdmer1.jpg"
    ],
    description: {
      fr: "Djanet est la porte du Tassili n'Ajjer, site UNESCO d'arches rocheuses, de forêts de grès et de 15 000 peintures rupestres. Dormez sous les étoiles à Tin Merzouga, admirez le coucher du soleil sur les dunes orangées et partagez le thé avec les guides touaregs autour du feu.",
      ar: "جانت هي بوابة طاسيلي ناجر، الموقع المصنف لدى اليونسكو بأقواسه الصخرية وغاباته الحجرية و15 ألف رسم صخري. نوموا تحت النجوم في تين مرزوقة، تأملوا الغروب فوق الكثبان البرتقالية واشربوا الشاي مع المرشدين الطوارق حول النار."
    },
    highlights: ["Art rupestre du Tassili|الرسوم الصخرية بطاسيلي", "Dunes de Tin Merzouga|كثبان تين مرزوقة", "Tadrart Rouge|تادرارت الحمراء", "Bivouac sous les étoiles|مخيم تحت النجوم"],
    accommodation: {
      fr: "Maison d'hôtes confortable à Djanet + bivouacs dans le désert (tentes, matelas, pension complète).",
      ar: "دار ضيافة مريحة في جانت + مخيمات في الصحراء (خيام، أفرشة، إقامة كاملة)."
    },
    packages: [
      { name: "Expédition Tassili|رحلة طاسيلي الاستكشافية", days: 8, nights: 7, departure: "algiers", hotel: "guesthouse", transport: "flight_4x4", price: 165000, availability: "limited", dates: ["2026-12-26", "2027-01-23", "2027-02-20", "2027-03-20"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "4×4 avec chauffeur|سيارة 4×4 مع سائق", "Guide touareg|مرشد طارقي", "Pension complète|إقامة كاملة", "Permis du parc|تصاريح الحظيرة"] },
      { name: "Nouvel An à Djanet|رأس السنة في جانت", days: 6, nights: 5, departure: "oran", hotel: "guesthouse", transport: "flight_4x4", price: 148000, availability: "last", dates: ["2026-12-29"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Circuit en 4×4|جولة بسيارة 4×4", "Pension complète|إقامة كاملة", "Dîner de gala|عشاء احتفالي"] }
    ]
  },
  {
    id: "timimoun", name: "Timimoun|تيميمون", country: "Algérie|الجزائر", category: "domestic",
    tagline: "L'oasis rouge du Gourara|الواحة الحمراء في قورارة",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Entr%C3%A9e_de_Timimoun_%D8%AA%D9%8A%D9%85%D9%8A%D9%85%D9%88%D9%86.jpg/1920px-Entr%C3%A9e_de_Timimoun_%D8%AA%D9%8A%D9%85%D9%8A%D9%85%D9%88%D9%86.jpg",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Taghit_14.jpg/1920px-Taghit_14.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/f/fe/AG_006_large.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/0/08/Tadrart_Rouge.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/d/df/ErgAdmer1.jpg"
    ],
    description: {
      fr: "Les ksour ocre de Timimoun dominent une mer de palmeraies et de sebkhas. Découvrez les foggaras — canaux d'irrigation souterrains millénaires — partez à dos de chameau sur le Grand Erg Occidental et vivez la fête du Sbou' au rythme de l'Ahellil, classé à l'UNESCO.",
      ar: "تطل قصور تيميمون الحمراء على بحر من النخيل والسبخات. اكتشفوا الفقارات — قنوات الري الجوفية العريقة — وتجولوا على ظهور الجمال في العرق الغربي الكبير، وعيشوا احتفال السبوع على أنغام أهليل المصنف لدى اليونسكو."
    },
    highlights: ["Architecture des ksour|عمارة القصور", "Les foggaras|الفقارات", "Dunes du Grand Erg|كثبان العرق الكبير", "Musique Ahellil|موسيقى أهليل"],
    accommodation: {
      fr: "Hôtel 4★ de style traditionnel avec piscine dans l'oasis, plus une nuit en camp dans le désert.",
      ar: "فندق 4 نجوم بطابع تقليدي مع مسبح داخل الواحة، بالإضافة إلى ليلة في مخيم صحراوي."
    },
    packages: [
      { name: "Timimoun, l'oasis rouge|تيميمون، الواحة الحمراء", days: 6, nights: 5, departure: "algiers", hotel: "4_camp", transport: "flight", price: 118000, availability: "available", dates: ["2027-01-08", "2027-02-12", "2027-03-05"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Hôtel en demi-pension|فندق بنصف إقامة", "Balade à dos de chameau|جولة على الجمال", "Nuit en camp|ليلة في المخيم"] }
    ]
  },

  /* ---------------- INTERNATIONAL ---------------- */
  {
    id: "turkey", name: "Istanbul|إسطنبول", country: "Turquie|تركيا", category: "international",
    tagline: "Deux continents, une ville inoubliable|قارتان ومدينة لا تُنسى",
    cover: "u:1524231757912-21f4fe3a7200",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bosphorus_Bridge_%281973%29_in_Istanbul.jpg/1920px-Bosphorus_Bridge_%281973%29_in_Istanbul.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1920px-Hagia_Sophia_%28228968325%29.jpeg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/1920px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Istanbul_asv2021-11_img41_Grand_Bazaar.jpg/1920px-Istanbul_asv2021-11_img41_Grand_Bazaar.jpg"
    ],
    description: {
      fr: "Istanbul relie l'Europe et l'Asie : Sainte-Sophie et la Mosquée Bleue, le Grand Bazar et ses 4 000 boutiques, une croisière sur le Bosphore au coucher du soleil et des petits-déjeuners turcs à n'en plus finir. Prolongez vers la Cappadoce pour un vol en montgolfière ou vers Bursa pour le shopping.",
      ar: "تربط إسطنبول بين أوروبا وآسيا: آيا صوفيا والمسجد الأزرق، البازار الكبير بمتاجره الأربعة آلاف، رحلة بحرية في البوسفور عند الغروب وفطور تركي لا ينتهي. ويمكن تمديد الرحلة إلى كابادوكيا لركوب المنطاد أو إلى بورصة للتسوق."
    },
    highlights: ["Sainte-Sophie & Mosquée Bleue|آيا صوفيا والمسجد الأزرق", "Croisière sur le Bosphore|رحلة في البوسفور", "Grand Bazar|البازار الكبير", "Cappadoce en option|كابادوكيا اختياريًا"],
    accommodation: {
      fr: "Hôtels 4★ à Sultanahmet ou Taksim, petit-déjeuner inclus. Chambres 5★ et vue Bosphore disponibles.",
      ar: "فنادق 4 نجوم في السلطان أحمد أو تقسيم مع فطور الصباح. تتوفر غرف 5 نجوم ومطلة على البوسفور."
    },
    packages: [
      { name: "Istanbul classique|إسطنبول الكلاسيكية", days: 7, nights: 6, departure: "algiers", hotel: "4", transport: "flight", price: 185000, availability: "limited", dates: ["2027-01-10", "2027-02-14", "2027-03-14", "2027-04-11"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Hôtel + petit-déjeuner|فندق + فطور", "Transferts aéroport|التنقل من وإلى المطار", "Croisière Bosphore|رحلة البوسفور", "Visite de la ville|جولة في المدينة"] },
      { name: "Istanbul & Cappadoce|إسطنبول وكابادوكيا", days: 9, nights: 8, departure: "algiers", hotel: "4", transport: "flight", price: 259000, availability: "available", dates: ["2027-04-18", "2027-05-16"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Vol intérieur|رحلة داخلية", "Nuit en hôtel troglodyte|ليلة في فندق كهفي", "Visites guidées|جولات مع مرشد"] },
      { name: "Lune de miel à Istanbul|شهر العسل في إسطنبول", days: 8, nights: 7, departure: "oran", hotel: "5", transport: "flight", price: 295000, availability: "available", dates: ["2027-05-09", "2027-06-13"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Chambre vue Bosphore|غرفة مطلة على البوسفور", "Dîner-croisière privé|عشاء خاص على متن قارب", "Transferts|التنقلات"] }
    ]
  },
  {
    id: "tunisia", name: "Tunisie|تونس", country: "Hammamet · Sousse · Djerba|الحمامات · سوسة · جربة", category: "international",
    tagline: "Soleil, mer et formule tout compris juste à côté|شمس وبحر وإقامة شاملة على بعد خطوات",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Sidi_Chebaan.jpg/1920px-Sidi_Chebaan.jpg",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/90/Port_El_Kantaoui_Marina%2C_Sousse.jpg/1920px-Port_El_Kantaoui_Marina%2C_Sousse.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Djerba_Island.jpeg/1920px-Djerba_Island.jpeg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Medina_old_Town_of_Tunis.jpeg/1920px-Medina_old_Town_of_Tunis.jpeg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Tunezja%2C_Sousse_-_panoramio_%283%29.jpg/1920px-Tunezja%2C_Sousse_-_panoramio_%283%29.jpg"
    ],
    description: {
      fr: "L'évasion d'été préférée des familles algériennes : hôtels tout compris à Hammamet et Sousse, le village bleu et blanc de Sidi Bou Saïd, l'île de Djerba et Houmt Souk. Voyagez en autocar avec nous ou en avion en moins d'une heure.",
      ar: "وجهة الصيف المفضلة لدى العائلات الجزائرية: فنادق بإقامة شاملة في الحمامات وسوسة، قرية سيدي بوسعيد بلونيها الأزرق والأبيض، وجزيرة جربة وحومة السوق. سافروا معنا بالحافلة أو بالطائرة في أقل من ساعة."
    },
    highlights: ["Hôtels tout compris|فنادق بإقامة شاملة", "Sidi Bou Saïd|سيدي بوسعيد", "Île de Djerba|جزيرة جربة", "Parcs aquatiques en famille|حدائق مائية للعائلة"],
    accommodation: {
      fr: "Complexes 4★ et 5★ en tout compris avec club enfants et piscines.",
      ar: "منتجعات 4 و5 نجوم بإقامة شاملة مع نوادٍ للأطفال ومسابح."
    },
    packages: [
      { name: "Hammamet tout compris|الحمامات بإقامة شاملة", days: 8, nights: 7, departure: "annaba", hotel: "4", transport: "bus", price: 89000, availability: "available", dates: ["2027-06-20", "2027-07-04", "2027-07-18", "2027-08-01"], includes: ["Transport en autocar|النقل بالحافلة", "Tout compris|إقامة شاملة", "Assurance voyage|تأمين السفر"] },
      { name: "Été en famille à Djerba|صيف عائلي في جربة", days: 8, nights: 7, departure: "algiers", hotel: "5", transport: "flight", price: 142000, availability: "limited", dates: ["2027-07-10", "2027-08-07"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Tout compris|إقامة شاملة", "Transferts|التنقلات", "Club enfants|نادي الأطفال"] }
    ]
  },
  {
    id: "egypt", name: "Égypte|مصر", country: "Le Caire · Louxor · Charm el-Cheikh|القاهرة · الأقصر · شرم الشيخ", category: "international",
    tagline: "Pharaons, le Nil et la mer Rouge|الفراعنة والنيل والبحر الأحمر",
    cover: "u:1539650116574-8efeb43e2750",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/60/Temple_de_Louxor_68.jpg/1920px-Temple_de_Louxor_68.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Panoramic_view_of_Aswan%2C_Egypt.jpg/1920px-Panoramic_view_of_Aswan%2C_Egypt.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ac/Sharm_El_Sheikh_-_panoramio_%2815%29.jpg/1920px-Sharm_El_Sheikh_-_panoramio_%2815%29.jpg",
      "https://upload.wikimedia.org/wikipedia/commons/6/69/Pyramid_of_Khafre_and_Sphinx%2C_Giza%2C_Greater_Cairo%2C_Egypt.jpg"
    ],
    description: {
      fr: "Face aux pyramides de Gizeh, naviguez sur le Nil entre Louxor et Assouan, explorez la Vallée des Rois et terminez sur les plages coralliennes de Charm el-Cheikh. L'Égypte associe culture et détente comme nulle part ailleurs.",
      ar: "قفوا أمام أهرامات الجيزة، أبحروا في النيل بين الأقصر وأسوان، استكشفوا وادي الملوك واختموا الرحلة على الشواطئ المرجانية في شرم الشيخ. مصر تجمع بين الثقافة والاسترخاء كما لا يفعل أي مكان آخر."
    },
    highlights: ["Pyramides de Gizeh|أهرامات الجيزة", "Croisière sur le Nil|رحلة نيلية", "Vallée des Rois|وادي الملوك", "Snorkeling en mer Rouge|الغطس في البحر الأحمر"],
    accommodation: {
      fr: "Hôtel 4★ au Caire, bateau de croisière 5★ en pension complète, complexe 4★ à Charm.",
      ar: "فندق 4 نجوم في القاهرة، باخرة نيلية 5 نجوم بإقامة كاملة، ومنتجع 4 نجوم في شرم الشيخ."
    },
    packages: [
      { name: "Le Caire & croisière sur le Nil|القاهرة ورحلة نيلية", days: 8, nights: 7, departure: "algiers", hotel: "4_cruise", transport: "flight", price: 215000, availability: "available", dates: ["2027-01-17", "2027-02-21", "2027-03-21"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Croisière 4 nuits|رحلة نيلية 4 ليالٍ", "Guide égyptologue|مرشد مختص", "Entrées des sites|تذاكر المواقع"] },
      { name: "Plage à Charm el-Cheikh|شاطئ شرم الشيخ", days: 7, nights: 6, departure: "algiers", hotel: "5", transport: "flight", price: 168000, availability: "limited", dates: ["2027-04-04", "2027-05-02"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Tout compris|إقامة شاملة", "Sortie snorkeling|رحلة غطس"] }
    ]
  },
  {
    id: "france", name: "France|فرنسا", country: "Paris · Côte d'Azur|باريس · الكوت دازور", category: "international",
    tagline: "Lumières de Paris et bleu de la Riviera|أضواء باريس وزرقة الريفييرا",
    cover: "u:1502602898657-3e91760cbb34",
    gallery: [
      "u:1499856871958-5b9627545d1a",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Promenade_des_Anglais_Nice_IMG_1255.jpg/1920px-Promenade_des_Anglais_Nice_IMG_1255.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Louvre_Museum_Wikimedia_Commons.jpg/1920px-Louvre_Museum_Wikimedia_Commons.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Versailles_Palace_%28FRA%29_%E2%80%93_Equestrian_Olympic_Venue.jpg/1920px-Versailles_Palace_%28FRA%29_%E2%80%93_Equestrian_Olympic_Venue.jpg"
    ],
    description: {
      fr: "La tour Eiffel illuminée, une croisière sur la Seine, le Louvre et Montmartre, puis le soleil de Nice et Monaco. Nos séjours en France incluent l'aide au dossier de visa pour que vous ne pensiez qu'au voyage.",
      ar: "برج إيفل مضاءً، رحلة في نهر السين، متحف اللوفر ومونمارتر، ثم شمس نيس وموناكو. تشمل رحلاتنا إلى فرنسا المساعدة في ملف التأشيرة لتتفرغوا للسفر فقط."
    },
    highlights: ["Tour Eiffel & croisière sur la Seine|برج إيفل ونهر السين", "Louvre & Montmartre|اللوفر ومونمارتر", "Disneyland en option|ديزني لاند اختياريًا", "Nice & Monaco|نيس وموناكو"],
    accommodation: {
      fr: "Hôtels 3★/4★ au centre de Paris près du métro, petit-déjeuner inclus.",
      ar: "فنادق 3 و4 نجوم في وسط باريس قرب المترو مع فطور الصباح."
    },
    packages: [
      { name: "L'essentiel de Paris|أساسيات باريس", days: 6, nights: 5, departure: "algiers", hotel: "4", transport: "flight", price: 245000, availability: "available", dates: ["2027-03-07", "2027-04-04", "2027-05-09"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Hôtel + petit-déjeuner|فندق + فطور", "Croisière sur la Seine|رحلة نهر السين", "Aide au visa|مساعدة في التأشيرة"] },
      { name: "Paris & Côte d'Azur|باريس والكوت دازور", days: 9, nights: 8, departure: "algiers", hotel: "4", transport: "flight_train", price: 365000, availability: "limited", dates: ["2027-06-06", "2027-07-04"], includes: ["Vols|رحلات جوية", "TGV Paris–Nice|قطار باريس–نيس السريع", "Hôtels + petit-déjeuner|فنادق + فطور", "Excursion à Monaco|رحلة إلى موناكو"] }
    ]
  },
  {
    id: "spain", name: "Espagne|إسبانيا", country: "Barcelone · Madrid · Andalousie|برشلونة · مدريد · الأندلس", category: "international",
    tagline: "Gaudí, flamenco et héritage andalou|غاودي والفلامنكو وتراث الأندلس",
    cover: "u:1583422409516-2895a77efded",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg/1920px-Granada_-_View_from_Mirador_de_San_Nicol%C3%A1s_-_02.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/Madrid_Plaza_Mayor_%2848733706273%29.jpg/1920px-Madrid_Plaza_Mayor_%2848733706273%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2b/Sevilla_Cathedral_-_Southeast.jpg/1920px-Sevilla_Cathedral_-_Southeast.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Parc_guell_-_panoramio.jpg/1920px-Parc_guell_-_panoramio.jpg"
    ],
    description: {
      fr: "Suivez les traces d'Al-Andalus, de l'Alhambra de Grenade à la Mezquita de Cordoue, puis plongez dans l'énergie de Barcelone — Sagrada Família, parc Güell, Ramblas — et les grandes avenues de Madrid.",
      ar: "اتبعوا آثار الأندلس من قصر الحمراء في غرناطة إلى جامع قرطبة، ثم انغمسوا في حيوية برشلونة — ساغرادا فاميليا وحديقة غويل ولا رامبلا — وشوارع مدريد الكبرى."
    },
    highlights: ["Alhambra de Grenade|قصر الحمراء في غرناطة", "Mezquita de Cordoue|جامع قرطبة", "Sagrada Família|ساغرادا فاميليا", "Tapas & flamenco|التاباس والفلامنكو"],
    accommodation: {
      fr: "Hôtels 4★ en ville avec petit-déjeuner ; autocar entre les villes andalouses.",
      ar: "فنادق 4 نجوم في المدن مع فطور الصباح؛ وتنقل بالحافلة بين مدن الأندلس."
    },
    packages: [
      { name: "Circuit patrimoine andalou|جولة تراث الأندلس", days: 8, nights: 7, departure: "oran", hotel: "4", transport: "flight", price: 275000, availability: "available", dates: ["2027-04-11", "2027-05-16", "2027-10-10"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Circuit en autocar|جولة بالحافلة", "Billets Alhambra|تذاكر قصر الحمراء", "Guide|مرشد"] },
      { name: "City break à Barcelone|عطلة قصيرة في برشلونة", days: 5, nights: 4, departure: "algiers", hotel: "4", transport: "flight", price: 198000, availability: "limited", dates: ["2027-03-18", "2027-06-17"], includes: ["Vol aller-retour|رحلة ذهاب وإياب", "Hôtel + petit-déjeuner|فندق + فطور", "Billet Sagrada Família|تذكرة ساغرادا فاميليا"] }
    ]
  },
  {
    id: "italy", name: "Italie|إيطاليا", country: "Rome · Florence · Venise|روما · فلورنسا · البندقية", category: "international",
    tagline: "La dolce vita, de Rome à Venise|الحياة الحلوة من روما إلى البندقية",
    cover: "u:1523906834658-6e24ef2386f9",
    gallery: [
      "u:1552832230-c0197dd311b5",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c7/Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg/1920px-Cattedrale_di_Santa_Maria_del_Fiore_%E2%80%93_Il_Duomo_di_Firenze.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3d/Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg/1920px-Amalfi_Coast_%28Italy%2C_October_2020%29_-_75_%2850558355441%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg/1920px-Basilica_di_San_Pietro_in_Vaticano_September_2015-1a.jpg"
    ],
    description: {
      fr: "Le Colisée et le Vatican à Rome, Florence la Renaissance, les gondoles de Venise et des glaces partout entre les deux. Notre circuit italien se fait en train à grande vitesse pour voir trois villes sans stress.",
      ar: "الكولوسيوم والفاتيكان في روما، فلورنسا عاصمة النهضة، قوارب الجندول في البندقية والمثلجات في كل مكان. تتم جولتنا الإيطالية بالقطار السريع لزيارة ثلاث مدن دون عناء."
    },
    highlights: ["Colisée & Vatican|الكولوسيوم والفاتيكان", "Dôme de Florence|كاتدرائية فلورنسا", "Gondole à Venise|جندول البندقية", "Trains à grande vitesse|القطارات السريعة"],
    accommodation: {
      fr: "Hôtels 4★ bien situés dans chaque ville, petit-déjeuner inclus.",
      ar: "فنادق 4 نجوم في مواقع مركزية بكل مدينة مع فطور الصباح."
    },
    packages: [
      { name: "Grand tour d'Italie|الجولة الإيطالية الكبرى", days: 8, nights: 7, departure: "algiers", hotel: "4", transport: "flight_train", price: 298000, availability: "limited", dates: ["2027-04-25", "2027-05-23", "2027-09-26"], includes: ["Vols|رحلات جوية", "Pass train|تذاكر القطار", "Hôtels + petit-déjeuner|فنادق + فطور", "Visite du Vatican|زيارة الفاتيكان"] }
    ]
  },
  {
    id: "malaysia", name: "Malaisie|ماليزيا", country: "Kuala Lumpur · Langkawi|كوالالمبور · لنكاوي", category: "international",
    tagline: "Gratte-ciel, forêt tropicale et paradis halal|ناطحات سحاب وغابات استوائية وجنة حلال",
    cover: "u:1596422846543-75c6fc197f07",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/f/f8/Langkawi_sky_bridge.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a1/Views_from_Kuala_Lumpur_Tower_2023_13.jpg/1920px-Views_from_Kuala_Lumpur_Tower_2023_13.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/21/Genting_SkyWorlds_Theme_Park.jpg/1920px-Genting_SkyWorlds_Theme_Park.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8f/Batu_Caves_stairs_2022-05.jpg/1920px-Batu_Caves_stairs_2022-05.jpg"
    ],
    description: {
      fr: "La préférée des jeunes mariés : les tours Petronas, les grottes de Batu, la fraîcheur de Genting et les plages turquoise de Langkawi avec son pont suspendu. Nourriture halal partout et accueil chaleureux.",
      ar: "الوجهة المفضلة للعرسان: برجا بتروناس، كهوف باتو، نسمات جنتنغ الباردة وشواطئ لنكاوي الفيروزية بجسرها المعلق. الطعام الحلال متوفر في كل مكان والاستقبال دافئ."
    },
    highlights: ["Tours Petronas|برجا بتروناس", "Pont suspendu de Langkawi|جسر لنكاوي المعلق", "Grottes de Batu|كهوف باتو", "Genting Highlands|مرتفعات جنتنغ"],
    accommodation: {
      fr: "Hôtel 4★ à Kuala Lumpur + complexe balnéaire 4★/5★ à Langkawi.",
      ar: "فندق 4 نجوم في كوالالمبور + منتجع شاطئي 4 أو 5 نجوم في لنكاوي."
    },
    packages: [
      { name: "Lune de miel en Malaisie|شهر العسل في ماليزيا", days: 10, nights: 9, departure: "algiers", hotel: "4", transport: "flight", price: 345000, availability: "available", dates: ["2027-02-07", "2027-04-04", "2027-06-06"], includes: ["Vols aller-retour|رحلات ذهاب وإياب", "Hôtels KL + Langkawi|فنادق كوالالمبور ولنكاوي", "Tour des îles|جولة بين الجزر", "Transferts|التنقلات"] }
    ]
  },

  /* ---------------- RELIGIEUX ---------------- */
  {
    id: "umrah", name: "Omra|العمرة", country: "La Mecque · Médine|مكة المكرمة · المدينة المنورة", category: "religious",
    tagline: "Omra accompagnée, toute l'année|عمرة بمرافقة طوال السنة",
    cover: "u:1591604129939-f1efa4d9f7fa",
    gallery: [
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg/1920px-The_Ka%27ba%2C_Great_Mosque_of_Mecca%2C_Saudi_Arabia_%284%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Masjid_Nabawi_The_Prophet%27s_Mosque%2C_Madina.jpg/1920px-Masjid_Nabawi_The_Prophet%27s_Mosque%2C_Madina.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg/1920px-Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/af/Masjid_Quba_Mosque.jpg/1920px-Masjid_Quba_Mosque.jpg"
    ],
    description: {
      fr: "Accomplissez votre Omra l'esprit tranquille. Nous prenons en charge le visa, les vols, les hôtels proches du Haram, les transferts entre La Mecque et Médine et l'accompagnement d'un guide religieux expérimenté qui conduit les rites avec le groupe.",
      ar: "أدّوا عمرتكم براحة بال. نتكفل بالتأشيرة والطيران والفنادق القريبة من الحرم والتنقل بين مكة والمدينة، مع مرشد ديني ذي خبرة يرافق المجموعة في أداء المناسك."
    },
    highlights: ["Visa & formalités inclus|التأشيرة والإجراءات مشمولة", "Hôtels proches du Haram|فنادق قريبة من الحرم", "Guide religieux|مرشد ديني", "Ziyarat à La Mecque et Médine|زيارات في مكة والمدينة"],
    accommodation: {
      fr: "La Mecque : hôtels 4★/5★ à 200–600 m du Haram. Médine : hôtels 4★ près de la Mosquée du Prophète. Chambres quadruples, triples ou doubles.",
      ar: "مكة: فنادق 4 و5 نجوم على بعد 200 إلى 600 متر من الحرم. المدينة: فنادق 4 نجوم قرب المسجد النبوي. غرف رباعية أو ثلاثية أو ثنائية."
    },
    packages: [
      { name: "Omra économique|عمرة اقتصادية", days: 15, nights: 14, departure: "algiers", hotel: "3", transport: "flight", price: 289000, availability: "available", dates: ["2027-01-12", "2027-02-02", "2027-03-02"], includes: ["Visa Omra|تأشيرة العمرة", "Vol aller-retour|رحلة ذهاب وإياب", "Hôtels (chambre quadruple)|فنادق (غرفة رباعية)", "Transferts|التنقلات", "Guide|مرشد"] },
      { name: "Omra confort|عمرة مريحة", days: 15, nights: 14, departure: "algiers", hotel: "4", transport: "flight", price: 345000, availability: "limited", dates: ["2027-01-19", "2027-02-16"], includes: ["Visa Omra|تأشيرة العمرة", "Vol aller-retour|رحلة ذهاب وإياب", "Hôtels près du Haram|فنادق قرب الحرم", "Ziyarat|الزيارات", "Guide|مرشد"] },
      { name: "Omra du Ramadan|عمرة رمضان", days: 20, nights: 19, departure: "oran", hotel: "5", transport: "flight", price: 520000, availability: "last", dates: ["2027-02-15"], includes: ["Visa Omra|تأشيرة العمرة", "Vol aller-retour|رحلة ذهاب وإياب", "Hôtel 5★ vue Haram|فندق 5 نجوم مطل على الحرم", "Iftar & shour|الإفطار والسحور", "Guide|مرشد"] }
    ]
  },
  {
    id: "hajj", name: "Hajj|الحج", country: "La Mecque · Mina · Arafat · Médine|مكة · منى · عرفات · المدينة", category: "religious",
    tagline: "Le voyage d'une vie, entièrement accompagné|رحلة العمر بمرافقة كاملة",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/The_Kaaba_during_Hajj.jpg/1920px-The_Kaaba_during_Hajj.jpg",
    gallery: [
      "https://upload.wikimedia.org/wikipedia/commons/5/50/Pilgrims_cover_Arafat%27s_roads%2C_plains_and_mountain_-_Flickr_-_Al_Jazeera_English.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Abraj_Al_Bait_Tower_2017.jpg/1920px-Abraj_Al_Bait_Tower_2017.jpg",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Mina_Overview.JPG/1920px-Mina_Overview.JPG",
      "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Masjid_Nabawi_The_Prophet%27s_Mosque%2C_Madina.jpg/1920px-Masjid_Nabawi_The_Prophet%27s_Mosque%2C_Madina.jpg"
    ],
    description: {
      fr: "Nous accompagnons nos pèlerins à chaque étape du Hajj : séances de préparation avant le départ, vols, hôtels à La Mecque et Médine, tentes climatisées à Mina et Arafat, et une équipe de guides présente jour et nuit. Les places dépendent du quota officiel — contactez-nous tôt.",
      ar: "نرافق حجاجنا في كل مراحل الحج: جلسات تحضيرية قبل السفر، الطيران، الفنادق في مكة والمدينة، خيام مكيفة في منى وعرفات، وفريق مرشدين حاضر ليلًا ونهارًا. الأماكن مرتبطة بالحصة الرسمية — تواصلوا معنا مبكرًا."
    },
    highlights: ["Séances de préparation|جلسات تحضيرية", "Camps de Mina & Arafat|مخيمات منى وعرفات", "Guides expérimentés|مرشدون ذوو خبرة", "Suivi médical|متابعة طبية"],
    accommodation: {
      fr: "Hôtels 4★/5★ à La Mecque et Médine, camps climatisés à Mina, pension complète pendant les jours du Hajj.",
      ar: "فنادق 4 و5 نجوم في مكة والمدينة، مخيمات مكيفة في منى، وإقامة كاملة خلال أيام الحج."
    },
    packages: [
      { name: "Hajj 2027|حج 2027", days: 30, nights: 29, departure: "algiers", hotel: "4", transport: "flight", price: 1350000, availability: "request", dates: ["2027-04-30"], includes: ["Visa Hajj|تأشيرة الحج", "Vol aller-retour|رحلة ذهاب وإياب", "Hôtels + camps|فنادق + مخيمات", "Pension complète|إقامة كاملة", "Guides & équipe médicale|مرشدون وفريق طبي"] }
    ]
  }
];

const BLOG = [
  {
    id: "umrah-checklist", category: "Religieux|ديني", date: "2026-11-28", read: 6,
    title: "Votre check-list complète pour la Omra|قائمتكم الكاملة للتحضير للعمرة",
    cover: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b8/Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg/1920px-Edited_Great_Mosque_of_Mecca1_5-2019-ccsa4.0_%28cropped%29.jpg",
    excerpt: "Documents, ihram, santé, argent et invocations : tout ce qu'il faut préparer avant de partir.|الوثائق والإحرام والصحة والمال والأدعية: كل ما يجب تحضيره قبل السفر.",
    body: [
      ["Les documents d'abord|الوثائق أولًا", { fr: "Vérifiez que votre passeport est valable au moins six mois après la date de retour et contient deux pages vierges. Nous nous occupons du visa, mais il nous faut un scan lisible du passeport et une photo récente sur fond blanc.", ar: "تأكدوا أن جواز السفر صالح لستة أشهر على الأقل بعد تاريخ العودة وفيه صفحتان فارغتان. نتكفل نحن بالتأشيرة، لكننا نحتاج نسخة واضحة من الجواز وصورة حديثة بخلفية بيضاء." }],
      ["La santé|الصحة", { fr: "Le vaccin contre la méningite (ACYW135) est obligatoire. Emportez vos médicaments habituels dans leur emballage d'origine avec l'ordonnance, et des sandales confortables déjà portées — vous marcherez beaucoup.", ar: "لقاح التهاب السحايا (ACYW135) إلزامي. خذوا أدويتكم المعتادة في علبها الأصلية مع الوصفة الطبية، وأحذية مريحة سبق ارتداؤها — فستمشون كثيرًا." }],
      ["Que mettre dans la valise|ماذا تضعون في الحقيبة", { fr: "Deux tenues d'ihram pour les hommes, des vêtements légers et pudiques pour les femmes, un petit sac à dos, un savon sans parfum, une gourde et un petit livre de douas. Gardez de la place pour l'eau de Zamzam au retour.", ar: "لباسان للإحرام للرجال، وملابس خفيفة ومحتشمة للنساء، حقيبة ظهر صغيرة، صابون بلا عطر، قارورة ماء وكتيب أدعية. واتركوا مكانًا لماء زمزم عند العودة." }],
      ["L'argent|المال", { fr: "Les riyals saoudiens s'obtiennent facilement sur place et la carte est acceptée presque partout. Gardez un peu d'espèces pour les petits achats et les cadeaux.", ar: "يسهل الحصول على الريال السعودي هناك والبطاقات مقبولة في كل مكان تقريبًا. احتفظوا ببعض النقود للمشتريات الصغيرة والهدايا." }],
      ["La préparation spirituelle|التحضير الروحي", { fr: "Participez à notre séance gratuite de préparation : notre guide explique les rites étape par étape pour que vous puissiez vous consacrer entièrement à l'adoration sur place.", ar: "احضروا جلستنا التحضيرية المجانية: يشرح المرشد المناسك خطوة بخطوة لتتفرغوا للعبادة بالكامل هناك." }]
    ]
  },
  {
    id: "djanet-guide", category: "Algérie|الجزائر", date: "2026-11-10", read: 5,
    title: "Djanet : quand partir et à quoi s'attendre|جانت: متى تسافرون وماذا تنتظرون",
    cover: "u:1509316785289-025f5b846b35",
    excerpt: "La meilleure saison, les bons vêtements et le rythme d'une expédition dans le Tassili.|أفضل موسم، الملابس المناسبة وإيقاع رحلة في طاسيلي.",
    body: [
      ["La meilleure saison|أفضل موسم", { fr: "D'octobre à avril. Décembre et janvier sont les mois les plus demandés — les journées sont douces et ensoleillées, mais les nuits peuvent approcher zéro : prévoyez une couche chaude.", ar: "من أكتوبر إلى أفريل. ديسمبر وجانفي هما الأكثر طلبًا — الأيام دافئة ومشمسة لكن الليالي قد تقترب من الصفر، فخذوا ملابس دافئة." }],
      ["Une journée dans le désert|يوم في الصحراء", { fr: "Réveil au lever du soleil, thé et petit-déjeuner, trajet en 4×4 et courtes marches vers les peintures rupestres, déjeuner à l'ombre d'un rocher, sieste, puis coucher du soleil sur les dunes et dîner autour du feu.", ar: "استيقاظ مع الشروق، شاي وفطور، تنقل بسيارة 4×4 ومشي قصير نحو الرسوم الصخرية، غداء في ظل صخرة، قيلولة، ثم غروب فوق الكثبان وعشاء حول النار." }],
      ["Que prendre|ماذا تأخذون", { fr: "Un bon sac de couchage (ou louez-le chez nous), une lampe frontale, des lunettes de soleil, un chèche contre le soleil et le sable, des baskets et une batterie externe.", ar: "كيس نوم جيد (أو استأجروه منا)، مصباح رأس، نظارات شمسية، شاش للحماية من الشمس والرمل، أحذية رياضية وبطارية متنقلة." }],
      ["Respecter le site|احترام الموقع", { fr: "Le Tassili est un site protégé par l'UNESCO. Ne touchez jamais les peintures et ne laissez rien derrière vous — nos guides tiennent à garder le désert propre.", ar: "طاسيلي موقع محمي من اليونسكو. لا تلمسوا الرسوم أبدًا ولا تتركوا شيئًا خلفكم — مرشدونا حريصون على نظافة الصحراء." }]
    ]
  },
  {
    id: "istanbul-first-time", category: "International|دولي", date: "2026-10-22", read: 7,
    title: "Istanbul pour une première fois : 7 jours bien remplis|إسطنبول لأول مرة: 7 أيام مثمرة",
    cover: "u:1524231757912-21f4fe3a7200",
    excerpt: "Un programme jour par jour entre mosquées, bazars, Bosphore et meilleurs petits-déjeuners.|برنامج يومي بين المساجد والأسواق والبوسفور وأشهى أنواع الفطور.",
    body: [
      ["Jours 1–2 : la vieille ville|اليومان 1–2: المدينة القديمة", { fr: "Sainte-Sophie, la Mosquée Bleue, le palais de Topkapı et la Citerne Basilique se trouvent à quelques pas les uns des autres à Sultanahmet. Venez tôt pour éviter la file.", ar: "آيا صوفيا والمسجد الأزرق وقصر توبكابي وصهريج البازيليك كلها متقاربة في السلطان أحمد. اذهبوا باكرًا لتجنب الطوابير." }],
      ["Jour 3 : les bazars|اليوم 3: الأسواق", { fr: "Perdez-vous dans le Grand Bazar, descendez au Bazar aux épices puis à Eminönü pour un sandwich au poisson au bord de l'eau.", ar: "تجولوا في البازار الكبير، ثم انزلوا إلى سوق التوابل وإمينونو لتذوق ساندويتش السمك على ضفة الماء." }],
      ["Jour 4 : le Bosphore|اليوم 4: البوسفور", { fr: "Notre formule inclut une croisière entre les deux continents. Le soir, traversez vers Üsküdar pour voir le coucher du soleil sur la vieille ville.", ar: "تشمل باقتنا رحلة بحرية بين القارتين. وفي المساء اعبروا إلى أسكودار لمشاهدة الغروب على المدينة القديمة." }],
      ["Jours 5–7 : temps libre|الأيام 5–7: وقت حر", { fr: "Shopping à Taksim et sur l'avenue İstiklal, une journée aux îles des Princes ou une excursion à Bursa. Demandez-nous — nous réservons les excursions sur place.", ar: "تسوق في تقسيم وشارع الاستقلال، يوم في جزر الأميرات أو رحلة إلى بورصة. اسألونا — نحجز لكم الجولات هناك." }]
    ]
  },
  {
    id: "visa-schengen-tips", category: "Pratique|نصائح عملية", date: "2026-10-05", read: 4,
    title: "Visa Schengen depuis l'Algérie : 4 conseils pour un bon dossier|تأشيرة شنغن من الجزائر: 4 نصائح لملف قوي",
    cover: "u:1499856871958-5b9627545d1a",
    excerpt: "Relevés bancaires, réservations, assurance : ce que les consulats regardent vraiment.|كشوف الحساب والحجوزات والتأمين: ما تنظر إليه القنصليات فعلًا.",
    body: [
      ["Déposez tôt|قدّموا مبكرًا", { fr: "Prenez rendez-vous 6 à 8 semaines avant le départ, surtout pour le printemps et l'été.", ar: "احجزوا الموعد قبل 6 إلى 8 أسابيع من السفر، خاصة في الربيع والصيف." }],
      ["Des documents cohérents|وثائق متناسقة", { fr: "Réservation d'hôtel, réservation de vol et assurance voyage doivent correspondre exactement aux mêmes dates. Nous préparons les trois pour nos clients.", ar: "يجب أن تتطابق حجوزات الفندق والطيران وتأمين السفر في التواريخ نفسها تمامًا. نحضّر الثلاثة لزبائننا." }],
      ["Justificatifs financiers|الإثباتات المالية", { fr: "Des relevés bancaires réguliers comptent plus qu'un seul gros dépôt récent.", ar: "كشوف حساب منتظمة أهم من إيداع كبير واحد حديث." }],
      ["Attaches en Algérie|الارتباط بالجزائر", { fr: "Attestation de travail, titre de congé ou certificat de scolarité : montrez que vous reviendrez.", ar: "شهادة عمل أو سند عطلة أو شهادة مدرسية: أثبتوا أنكم ستعودون." }]
    ]
  }
];

/* ⚠ AVIS D'EXEMPLE — à remplacer par de vrais avis clients avant la mise en ligne */
const REVIEWS = [
  { name: "Amina B.", city: "Alger|الجزائر", trip: "Omra confort|عمرة مريحة", rating: 5, text: { fr: "Tout était parfaitement organisé : visa, hôtel à quelques minutes du Haram et un guide patient avec mes parents. Je voyagerai encore avec World of Travel, in sha Allah.", ar: "كان كل شيء منظمًا بإتقان: التأشيرة، فندق على بعد دقائق من الحرم ومرشد صبور مع والديّ. سأسافر مجددًا مع World of Travel إن شاء الله." } },
  { name: "Karim M.", city: "Oran|وهران", trip: "Istanbul classique|إسطنبول الكلاسيكية", rating: 5, text: { fr: "Très bon rapport qualité-prix. Hôtel à Sultanahmet, croisière magique sur le Bosphore, et l'équipe répondait sur WhatsApp même tard le soir.", ar: "قيمة ممتازة مقابل السعر. فندق في السلطان أحمد ورحلة رائعة في البوسفور، والفريق يرد على واتساب حتى في وقت متأخر." } },
  { name: "Sarah & Yacine", city: "Blida|البليدة", trip: "Lune de miel en Malaisie|شهر العسل في ماليزيا", rating: 5, text: { fr: "Notre lune de miel était un rêve. Langkawi est un paradis et tous les transferts étaient à l'heure. Merci pour le gâteau surprise à l'hôtel !", ar: "كان شهر عسلنا حلمًا. لنكاوي جنة وكل التنقلات في وقتها. شكرًا على الكعكة المفاجئة في الفندق!" } },
  { name: "Mohamed L.", city: "Sétif|سطيف", trip: "Expédition Tassili|رحلة طاسيلي الاستكشافية", rating: 5, text: { fr: "Les guides touaregs étaient incroyables et les nuits en bivouac sous les étoiles, inoubliables. Organisation très professionnelle.", ar: "المرشدون الطوارق رائعون وليالي المخيم تحت النجوم لا تُنسى. تنظيم احترافي جدًا." } },
  { name: "Nadia K.", city: "Constantine|قسنطينة", trip: "Hammamet tout compris|الحمامات بإقامة شاملة", rating: 4, text: { fr: "Très bonnes vacances en famille, les enfants ont adoré la piscine et le club. Le trajet en bus était long mais confortable et bien organisé.", ar: "عطلة عائلية جميلة، أحب الأطفال المسبح والنادي. الطريق بالحافلة طويل لكنه مريح ومنظم." } },
  { name: "Riad H.", city: "Tizi Ouzou|تيزي وزو", trip: "L'essentiel de Paris|أساسيات باريس", rating: 5, text: { fr: "Ils m'ont aidé à préparer tout le dossier de visa et il a été accepté du premier coup. Paris était magnifique, hôtel bien situé près du métro.", ar: "ساعدوني في تحضير ملف التأشيرة كاملًا وقُبل من المرة الأولى. باريس رائعة والفندق قريب من المترو." } }
];

const FAQ = [
  { group: "Réservation|الحجز", q: "Comment réserver un voyage ?|كيف أحجز رحلة؟", a: { fr: "Choisissez une destination et une formule, puis cliquez sur « Réserver ». Remplissez le formulaire en 5 étapes et envoyez votre demande. Notre équipe vous appelle ou vous écrit sur WhatsApp sous 24 h pour confirmer la disponibilité et le prix final. Vous pouvez aussi réserver par téléphone au 0654 74 42 45.", ar: "اختاروا الوجهة والباقة ثم اضغطوا على «احجز». املؤوا الاستمارة في 5 مراحل وأرسلوا طلبكم. يتصل بكم فريقنا أو يراسلكم عبر واتساب خلال 24 ساعة لتأكيد التوفر والسعر النهائي. ويمكنكم أيضًا الحجز هاتفيًا على 0654 74 42 45." } },
  { group: "Réservation|الحجز", q: "Ma réservation est-elle confirmée quand j'envoie le formulaire ?|هل يتأكد حجزي بمجرد إرسال الاستمارة؟", a: { fr: "Le formulaire envoie une demande de réservation. Votre place est confirmée après le contact de l'agence et le paiement de l'acompte. Vous recevez ensuite une confirmation par WhatsApp, SMS ou e-mail avec votre référence.", ar: "الاستمارة ترسل طلب حجز. يتأكد مكانكم بعد تواصل الوكالة معكم ودفع العربون، ثم تصلكم رسالة تأكيد عبر واتساب أو رسالة قصيرة أو البريد الإلكتروني مع رقم الحجز." } },
  { group: "Sur mesure|حسب الطلب", q: "Pouvez-vous organiser un voyage sur mesure ?|هل يمكنكم تنظيم رحلة حسب الطلب؟", a: { fr: "Oui. Familles, amis, écoles, entreprises ou associations : remplissez le formulaire « Voyage sur mesure » avec votre destination, vos dates et le nombre de participants. Nous vous envoyons une proposition personnalisée avec le prix.", ar: "نعم. عائلات أو أصدقاء أو مدارس أو مؤسسات أو جمعيات: املؤوا استمارة «رحلة حسب الطلب» مع الوجهة والتواريخ وعدد المشاركين، وسنرسل لكم عرضًا مخصصًا مع السعر." } },
  { group: "Paiement|الدفع", q: "Comment payer ?|كيف أدفع؟", a: { fr: "Le paiement se fait à l'agence en espèces, par virement (CCP / compte bancaire) ou par carte. Un acompte de 30 % réserve votre place ; le solde est à régler 15 jours avant le départ.", ar: "يتم الدفع في الوكالة نقدًا أو بتحويل (بريدي أو بنكي) أو بالبطاقة. عربون بنسبة 30% يضمن مكانكم، ويُدفع الباقي قبل 15 يومًا من السفر." } },
  { group: "Paiement|الدفع", q: "Les prix du site sont-ils définitifs ?|هل الأسعار المعروضة نهائية؟", a: { fr: "Les prix affichés sont des estimations par personne en chambre double. Ils peuvent varier selon la saison, les vols et le taux de change. Nous confirmons toujours le prix final avant tout paiement.", ar: "الأسعار المعروضة تقديرية للشخص الواحد في غرفة ثنائية، وقد تتغير حسب الموسم والرحلات الجوية وسعر الصرف. نؤكد دائمًا السعر النهائي قبل أي دفع." } },
  { group: "Documents|الوثائق", q: "Vous occupez-vous des visas ?|هل تتكفلون بالتأشيرات؟", a: { fr: "Oui. Les visas Omra et Hajj sont inclus dans nos formules religieuses. Pour Schengen et les autres destinations, nous préparons votre dossier et vos réservations et vous guidons à chaque étape.", ar: "نعم. تأشيرات العمرة والحج مشمولة في باقاتنا الدينية. أما شنغن وباقي الوجهات فنحضّر ملفكم وحجوزاتكم ونرافقكم في كل خطوة." } },
  { group: "Documents|الوثائق", q: "Quels documents pour la Omra ?|ما الوثائق المطلوبة للعمرة؟", a: { fr: "Un passeport valable au moins 6 mois, une photo récente sur fond blanc et le certificat de vaccination contre la méningite (ACYW135). Nous vous demanderons les scans après votre demande.", ar: "جواز سفر صالح لستة أشهر على الأقل، صورة حديثة بخلفية بيضاء وشهادة لقاح التهاب السحايا (ACYW135). سنطلب منكم النسخ بعد إرسال الطلب." } },
  { group: "Voyages|الرحلات", q: "Que se passe-t-il si j'annule ?|ماذا يحدث إذا ألغيت الرحلة؟", a: { fr: "Une annulation plus de 30 jours avant le départ est remboursée, hors frais non remboursables (visa, certains vols). Plus près du départ, les conditions des compagnies et des hôtels s'appliquent. Nous cherchons toujours la meilleure solution — y compris un changement de date.", ar: "الإلغاء قبل أكثر من 30 يومًا من السفر يُسترد مبلغه باستثناء المصاريف غير القابلة للاسترجاع (التأشيرة وبعض الرحلات). وبعد ذلك تُطبق شروط شركات الطيران والفنادق. نبحث دائمًا عن أفضل حل، بما في ذلك تغيير التاريخ." } }
];
