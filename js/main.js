/* =========================================================
   World of Travel — mise en page, traductions et pages
   Langues : français (fr) et arabe (ar, de droite à gauche)
   ========================================================= */
(function () {
  "use strict";

  /* ---------- langue ---------- */
  const params = new URLSearchParams(location.search);
  const L = document.documentElement.lang === "ar" ? "ar" : "fr";
  const RTL = L === "ar";
  const t = (v) => {
    if (v == null) return "";
    if (typeof v === "object" && !Array.isArray(v)) return v[L] ?? v.fr ?? "";
    const s = String(v);
    const i = s.indexOf("|");
    return i === -1 ? s : (RTL ? s.slice(i + 1) : s.slice(0, i));
  };

  /* ---------- textes de l'interface ---------- */
  const S = {
    navHome: "Accueil|الرئيسية", navDest: "Destinations|الوجهات", navReligious: "Hajj & Omra|الحج والعمرة",
    navCustom: "Sur mesure|حسب الطلب", navBlog: "Guides|دليل السفر", navReviews: "Avis|آراء الزبائن", navFaq: "FAQ|الأسئلة الشائعة",
    book: "Réserver|احجز", bookTrip: "Réserver un voyage|احجز رحلة", bookNow: "Réserver|احجز الآن", skip: "Aller au contenu|انتقل إلى المحتوى",
    openMenu: "Ouvrir le menu|فتح القائمة", closeMenu: "Fermer le menu|إغلاق القائمة", menu: "Menu|القائمة",
    tagline: "Explorer · Voyager · Découvrir|استكشف · سافر · اكتشف", passion: "Votre voyage, notre passion|رحلتكم، شغفنا",
    waUs: "Écrivez-nous sur WhatsApp|راسلونا عبر واتساب", callUs: "Appelez-nous|اتصلوا بنا", email: "E-mail|البريد الإلكتروني",
    waHello: "Salam, je souhaite des informations sur vos voyages.|السلام عليكم، أريد معلومات عن رحلاتكم.",
    waBook: "Salam, je souhaite réserver un voyage.|السلام عليكم، أريد حجز رحلة.",
    footerBig: "Voyageons le monde <em>ensemble.</em>|لنسافر حول العالم <em>معًا.</em>",
    footerAbout: "Voyages nationaux et internationaux, Hajj & Omra, billetterie et réservation d'hôtels. Découvrez, vivez, profitez.|رحلات داخلية ودولية، حج وعمرة، تذاكر طيران وحجز فنادق. اكتشفوا، عيشوا، استمتعوا.",
    fDest: "Destinations|الوجهات", fAgency: "Agence|الوكالة", fContact: "Contact|اتصل بنا",
    rights: "Tous droits réservés.|جميع الحقوق محفوظة.", pricesNote: "Prix indicatifs confirmés par l'agence lors de la réservation.|أسعار تقديرية تؤكدها الوكالة عند الحجز.",
    photoCredit: "Photos : Unsplash & Wikimedia Commons|الصور: Unsplash و Wikimedia Commons",
    langSwitch: "عربي|Français", langLabel: "Changer de langue|تغيير اللغة",
    call: "Appeler|اتصال", waChat: "Discuter sur WhatsApp|محادثة عبر واتساب",
    currency: "DA|دج", from: "à partir de|ابتداءً من", perPerson: "Prix estimé / personne|السعر التقديري للشخص",
    offer: "offre|عرض", offers: "offres|عروض", fromShort: "dès|من",
    fDestination: "Destination|الوجهة", fDuration: "Durée|المدة", fDeparture: "Départ|الانطلاق", fHotel: "Hôtel|الفندق",
    fTransport: "Transport|النقل", fAvailability: "Disponibilité|التوفر",
    readGuide: "Lire le guide|اقرأ الدليل", readTime: "min de lecture|دقائق قراءة",
    scrollL: "Défiler vers la gauche|تمرير لليسار", scrollR: "Défiler vers la droite|تمرير لليمين",
    // CTA
    ctaEyebrow: "Réservez par téléphone ou WhatsApp|احجزوا عبر الهاتف أو واتساب",
    ctaTitle: "Votre prochain voyage commence par un <span class=\"italic gold\">message.</span>|رحلتكم القادمة تبدأ <span class=\"gold\">برسالة.</span>",
    // HOME
    heroEyebrow: "Bienvenue chez World of Travel|مرحبًا بكم في World of Travel",
    hero1: "Découvrez.|اكتشفوا.", hero2: "Vivez.|عيشوا التجربة.", hero3: "Profitez.|استمتعوا.",
    heroText: "Voyages nationaux et internationaux, Hajj & Omra — organisés de A à Z par une agence algérienne qui vous répond sur WhatsApp.|رحلات داخلية ودولية، حج وعمرة — تنظمها من البداية إلى النهاية وكالة جزائرية تجيبكم عبر واتساب.",
    exploreDest: "Voir les destinations|اكتشف الوجهات", scrollExplore: "Faites défiler ↓|مرّر للأسفل ↓", chooseSlide: "Choisir une image|اختر صورة", show: "Afficher|عرض",
    slideWorld: "Autour du monde|حول العالم", slideIstanbul: "Istanbul, Turquie|إسطنبول، تركيا", slideDjanet: "Djanet, Algérie|جانت، الجزائر", slideMakkah: "La Mecque, Omra|مكة المكرمة، العمرة",
    qsTitle: "Réservation rapide|حجز سريع", qsWhere: "Où aller ?|إلى أين؟", qsWhen: "Quand|متى", qsAny: "N'importe quel mois|أي شهر", qsTravellers: "Voyageurs|المسافرون",
    adult: "adulte|بالغ", adults: "adultes|بالغين", qsStart: "Commencer|ابدأ الحجز",
    aboutEyebrow: "L'agence|عن الوكالة",
    manifesto: "Nous pensons que chaque voyage doit être simple. Des dunes de Djanet aux coupoles d'Istanbul jusqu'aux marches du Haram, nous planifions, réservons et vous accompagnons — il ne vous reste qu'à découvrir, vivre et profiter.|نؤمن بأن كل رحلة يجب أن تكون سهلة. من كثبان جانت إلى قباب إسطنبول وصولًا إلى رحاب الحرم، نخطط ونحجز ونرافقكم — ولا يبقى لكم سوى أن تكتشفوا وتعيشوا التجربة وتستمتعوا.",
    statDest: "Destinations|وجهة", statTravellers: "Voyageurs satisfaits|مسافر راضٍ", statRating: "Note moyenne|متوسط التقييم", statSupport: "Assistance WhatsApp|دعم عبر واتساب",
    tourism: "tourisme|السياحة",
    featuredEyebrow: "Offres à la une|عروض مميزة", featuredTitle: "Les meilleurs voyages <span class=\"accent\">de la saison</span>|أفضل رحلات <span class=\"accent\">الموسم</span>",
    allDest: "Toutes les destinations|كل الوجهات",
    customEyebrow: "Voyage sur mesure|رحلة حسب الطلب",
    customTitle: "Votre groupe, <span class=\"accent\">votre voyage.</span>|مجموعتكم، <span class=\"accent\">رحلتكم.</span>",
    customText: "Famille, amis, école, entreprise ou association : dites-nous où, quand et combien vous êtes. Nous construisons un voyage rien que pour vous — vols, hôtels, visas, transferts et guides.|عائلة، أصدقاء، مدرسة، مؤسسة أو جمعية: أخبرونا إلى أين ومتى وكم عددكم، وسنصمم رحلة خاصة بكم — طيران وفنادق وتأشيرات وتنقلات ومرشدون.",
    customCta: "Planifier mon voyage|خطط لرحلتي",
    customSteps: ["Vous envoyez votre demande|ترسلون طلبكم", "Nous préparons une proposition|نحضّر لكم عرضًا", "Vous validez et partez|توافقون وتسافرون"],
    whyEyebrow: "Pourquoi World of Travel|لماذا World of Travel", whyTitle: "Voyagez avec des gens <span class=\"accent\">qui tiennent à vous</span>.|سافروا مع من <span class=\"accent\">يهتم بكم</span>.",
    advisor: "Un vrai conseiller, pas un robot|مستشار حقيقي وليس روبوتًا", advisorSub: "Réponse sur WhatsApp en moins d'une heure|رد عبر واتساب في أقل من ساعة",
    f1t: "Fiable & transparent|موثوق وشفاف", f1p: "Des prix clairs en dinars, une confirmation écrite et aucun frais caché.|أسعار واضحة بالدينار، تأكيد مكتوب ولا مصاريف خفية.",
    f2t: "Aide au visa|المساعدة في التأشيرة", f2p: "Nous préparons avec vous les dossiers Omra, Schengen et e-visa.|نحضّر معكم ملفات العمرة وشنغن والتأشيرة الإلكترونية.",
    f3t: "Vols & hôtels|الطيران والفنادق", f3p: "Billets d'avion et hôtels partout dans le monde, même sans formule.|تذاكر طيران وفنادق في كل العالم حتى دون باقة.",
    f4t: "Paiement à l'agence|الدفع في الوكالة", f4p: "Espèces, CCP ou virement — un acompte de 30 % réserve votre place.|نقدًا أو بريديًا أو بتحويل — عربون 30% يضمن مكانكم.",
    reviewsEyebrow: "Avis clients|آراء الزبائن", reviewsTitle: "Ils ont voyagé <span class=\"italic gold\">avec nous</span>|سافروا <span class=\"gold\">معنا</span>",
    basedOn: "avis publiés|رأيًا منشورًا", readAllReviews: "Lire tous les avis|اقرأ كل الآراء",
    blogEyebrow: "Blog & guides de voyage|المدونة ودليل السفر", blogTitle: "Les conseils <span class=\"accent\">avant de partir</span>|نصائح <span class=\"accent\">قبل السفر</span>", allGuides: "Tous les guides|كل المقالات",
    faqTitle: "Vos questions, <span class=\"accent\">nos réponses</span>|أسئلتكم <span class=\"accent\">وأجوبتنا</span>", faqLead: "Réservation, paiement et documents.|الحجز والدفع والوثائق.", allQuestions: "Toutes les questions|كل الأسئلة",
    // pages
    home: "Accueil|الرئيسية",
    destEyebrow: "15 destinations · 3 univers|15 وجهة · 3 عوالم", destTitle: "Où partirez-vous <span class=\"italic gold\">ensuite ?</span>|إلى أين <span class=\"gold\">وجهتكم القادمة؟</span>",
    destLead: "Escapades en Algérie, vacances à l'étranger et pèlerinages accompagnés — tous organisés depuis l'Algérie.|رحلات داخل الجزائر، عطل في الخارج وحج وعمرة بمرافقة — كلها تنطلق من الجزائر.",
    all: "Tout|الكل", filterBy: "Filtrer par catégorie|التصفية حسب الفئة",
    aboutDest: "La destination|عن الوجهة", estPrice: "Prix estimé|السعر التقديري", fromPP: "À partir de, par personne|ابتداءً من، للشخص",
    nextDep: "Prochain départ|أقرب موعد انطلاق", bookThis: "Réserver ce voyage|احجز هذه الرحلة", askWa: "Demander sur WhatsApp|اسأل عبر واتساب", bookPhone: "Réserver par téléphone|الحجز بالهاتف",
    offersCount: "Offres|العروض", departures: "Départs|الانطلاق", gallery: "Galerie|معرض الصور", inPictures: "en images|بالصور",
    openPhoto: "Ouvrir la photo|فتح الصورة", of: "sur|من", photo: "photo|صورة", photoViewer: "Visionneuse|عارض الصور", prevPhoto: "Photo précédente|الصورة السابقة", nextPhoto: "Photo suivante|الصورة التالية", close: "Fermer|إغلاق",
    pkgEyebrow: "Formules disponibles|الباقات المتوفرة", pkgTitle: "Choisissez votre <span class=\"accent\">offre</span>|اختاروا <span class=\"accent\">عرضكم</span>",
    pkgNote: "Prix estimés par personne en chambre double. Prix final confirmé par l'agence.|أسعار تقديرية للشخص في غرفة ثنائية. السعر النهائي تؤكده الوكالة.",
    accomEyebrow: "Hébergement|الإقامة", accomTitle: "Où vous logerez|أين ستقيمون",
    alsoLike: "Vous aimerez aussi|قد يعجبكم أيضًا", moreIn: "Plus de destinations|وجهات أخرى",
    waAboutDest: "Salam, je suis intéressé(e) par vos voyages : |السلام عليكم، أنا مهتم برحلاتكم إلى: ",
    blogHeroEyebrow: "Blog & guides de voyage|المدونة ودليل السفر", blogHeroTitle: "Lisez-le, puis <span class=\"italic gold\">vivez-le.</span>|اقرأوا، ثم <span class=\"gold\">عيشوا التجربة.</span>",
    blogHeroLead: "Les conseils pratiques de notre équipe pour préparer chaque voyage : documents, saisons, bagages et itinéraires.|نصائح عملية من فريقنا لتحضير كل رحلة: الوثائق والمواسم والأمتعة والبرامج.",
    readyGo: "Prêt à partir ?|مستعدون للسفر؟", readyGoT: "Laissez-nous tout organiser pour vous.|دعونا ننظم لكم كل شيء.", askQ: "Poser une question|اطرح سؤالًا",
    keepReading: "À lire aussi|اقرأ أيضًا", moreGuides: "Plus de <span class=\"accent\">guides</span>|مقالات <span class=\"accent\">أخرى</span>",
    revHeroEyebrow: "Avis clients|آراء الزبائن", revHeroTitle: "Les histoires de <span class=\"italic gold\">nos voyageurs</span>|حكايات <span class=\"gold\">مسافرينا</span>",
    revHeroLead: "Les retours de familles, couples et pèlerins qui ont voyagé avec World of Travel.|آراء عائلات وأزواج وحجاج سافروا مع World of Travel.",
    writeReview: "Donner mon avis|أضف رأيك", yourTurn: "À vous|دوركم", shareExp: "Partagez votre <span class=\"accent\">expérience</span>|شاركونا <span class=\"accent\">تجربتكم</span>",
    shareLead: "Vous avez voyagé avec nous ? Votre avis aide d'autres voyageurs à choisir en confiance.|سافرتم معنا؟ رأيكم يساعد مسافرين آخرين على الاختيار بثقة.",
    yourName: "Votre nom|اسمكم", cityWilaya: "Ville / wilaya|المدينة / الولاية", trip: "Voyage|الرحلة", selectTrip: "Choisissez votre voyage|اختاروا رحلتكم",
    yourRating: "Votre note|تقييمكم", yourReview: "Votre avis|رأيكم", publish: "Publier mon avis|انشر رأيي", star: "étoile|نجمة", stars: "étoiles|نجوم", outOf5: "sur 5|من 5",
    errName: "Veuillez saisir votre nom.|يرجى إدخال الاسم.", errTrip: "Veuillez choisir votre voyage.|يرجى اختيار الرحلة.", errText: "Écrivez quelques mots sur votre voyage.|اكتبوا بضع كلمات عن رحلتكم.",
    thanksReview: "Merci ! Votre avis a été publié.|شكرًا! تم نشر رأيكم.",
    faqHeroEyebrow: "Questions fréquentes|الأسئلة الشائعة", faqHeroTitle: "Bon à <span class=\"italic gold\">savoir.</span>|معلومات <span class=\"gold\">تهمكم.</span>",
    faqHeroLead: "Réservation, paiement, documents et annulations : des réponses claires avant de partir.|الحجز والدفع والوثائق والإلغاء: أجوبة واضحة قبل السفر.",
    stillQ: "Encore une question ?|لديكم سؤال آخر؟", stillQT: "Nos conseillers répondent chaque jour sur WhatsApp et par téléphone.|مستشارونا يجيبون يوميًا عبر واتساب والهاتف.", emailAgency: "Écrire à l'agence|راسلوا الوكالة",
    // validation
    required: "Ce champ est obligatoire.|هذا الحقل إجباري.", reqNote: "Champs obligatoires|حقول إجبارية", errEmail: "Saisissez un e-mail valide, ex. nom@gmail.com.|أدخلوا بريدًا إلكترونيًا صحيحًا، مثل name@gmail.com.",
    errPhone: "Saisissez un numéro algérien, ex. 0654 74 42 45.|أدخلوا رقمًا جزائريًا، مثل 0654 74 42 45.", fixFields: "Veuillez corriger les champs signalés.|يرجى تصحيح الحقول المشار إليها.",
    // booking
    bkEyebrow: "Réservation|الحجز", bkTitle: "Réservez votre <span class=\"italic gold\">voyage</span>|احجزوا <span class=\"gold\">رحلتكم</span>",
    bkLead: "Cinq étapes rapides. Aucun paiement en ligne — l'agence confirme la disponibilité et le prix final avec vous sous 24 h.|خمس خطوات سريعة. لا دفع عبر الإنترنت — تؤكد الوكالة التوفر والسعر النهائي معكم خلال 24 ساعة.",
    step: "Étape|المرحلة", progress: "Progression de la réservation|مراحل الحجز",
    s1: "Destination|الوجهة", s2: "Formule|الباقة", s3: "Date|التاريخ", s4: "Passagers|المسافرون", s5: "Confirmation|التأكيد",
    s1t: "Choisissez une destination|اختاروا الوجهة", s1p: "Tourisme national, international ou religieux — où souhaitez-vous aller ?|سياحة داخلية أو دولية أو دينية — إلى أين تريدون الذهاب؟",
    s2t: "Choisissez une formule|اختاروا الباقة", s2p: "Prix estimés par personne en chambre double.|أسعار تقديرية للشخص في غرفة ثنائية.",
    s3t: "Choisissez la date de départ|اختاروا تاريخ الانطلاق", s3p: "Choisissez un départ programmé, ou indiquez votre date préférée.|اختاروا موعدًا مبرمجًا أو حددوا التاريخ الذي يناسبكم.",
    orDate: "Ou votre date préférée|أو التاريخ المفضل لديكم", orDateHint: "Nous vous proposerons l'option la plus proche.|سنقترح عليكم أقرب خيار متاح.",
    noDates: "Aucun départ programmé pour le moment.|لا توجد مواعيد مبرمجة حاليًا.", noDatesHint: "Choisissez une date ci-dessous, nous vous proposerons l'option la plus proche.|اختاروا تاريخًا أدناه وسنقترح أقرب خيار.",
    s4t: "Informations passagers|معلومات المسافرين", s4p: "Coordonnées du passager principal. Les copies de passeport seront demandées après confirmation.|معلومات المسافر الرئيسي. نطلب نسخ الجوازات بعد التأكيد.",
    adultsL: "Adultes|البالغون", adultsH: "12 ans et plus|12 سنة فما فوق", childrenL: "Enfants|الأطفال", childrenH: "2–11 ans · −25 %|2–11 سنة · −25%", infantsL: "Bébés|الرضع", infantsH: "Moins de 2 ans · −90 %|أقل من سنتين · −90%",
    add: "Ajouter|إضافة", remove: "Retirer|إنقاص",
    firstName: "Prénom|الاسم", lastName: "Nom|اللقب", phoneWa: "Téléphone (WhatsApp)|الهاتف (واتساب)", emailL: "E-mail|البريد الإلكتروني", wilaya: "Wilaya|الولاية",
    wilayaPh: "ex. Alger|مثال: الجزائر", prefContact: "Contact préféré|وسيلة التواصل المفضلة", cWa: "WhatsApp|واتساب", cCall: "Appel|مكالمة", cEmail: "E-mail|بريد إلكتروني",
    notes: "Remarques pour l'agence|ملاحظات للوكالة", notesPh: "Type de chambre, noms des autres voyageurs, demandes particulières…|نوع الغرفة، أسماء المسافرين الآخرين، طلبات خاصة…",
    errFirst: "Veuillez saisir votre prénom.|يرجى إدخال الاسم.", errLast: "Veuillez saisir votre nom.|يرجى إدخال اللقب.", errPhoneReq: "Indiquez votre numéro pour que nous puissions confirmer.|أدخلوا رقم الهاتف لنتمكن من التأكيد.",
    s5t: "Vérifier & envoyer|المراجعة والإرسال", s5p: "Vérifiez votre demande. Rien n'est payé maintenant — l'agence vous confirmera.|راجعوا طلبكم. لا يتم دفع أي شيء الآن — الوكالة ستتواصل معكم للتأكيد.",
    terms: "Je comprends qu'il s'agit d'une demande de réservation : les prix sont estimés et ma place est confirmée après le contact de l'agence et le paiement de l'acompte.|أفهم أن هذا طلب حجز: الأسعار تقديرية ويتأكد مكاني بعد تواصل الوكالة ودفع العربون.",
    termsErr: "Cochez cette case pour continuer.|ضعوا علامة في هذه الخانة للمتابعة.",
    back: "Retour|رجوع", cont: "Continuer|متابعة", review: "Vérifier la demande|مراجعة الطلب", submitBk: "Envoyer la demande|إرسال الطلب", sending: "Envoi…|جارٍ الإرسال…",
    errDest: "Choisissez une destination pour continuer.|اختاروا وجهة للمتابعة.", errPkg: "Choisissez une formule pour continuer.|اختاروا باقة للمتابعة.", errDate: "Choisissez une date de départ ou indiquez votre date préférée.|اختاروا تاريخ الانطلاق أو حددوا تاريخكم المفضل.",
    yourTrip: "Votre voyage|رحلتكم", package: "Formule|الباقة", date: "Date|التاريخ", travellers: "Voyageurs|المسافرون", estTotal: "Total estimé|المجموع التقديري",
    summaryNote: "Prix indicatif. Prix final confirmé par l'agence.|سعر تقديري. السعر النهائي تؤكده الوكالة.", byPhone: "Vous préférez réserver par téléphone ?|تفضلون الحجز بالهاتف؟", callAgency: "Appeler l'agence|اتصلوا بالوكالة",
    child: "enfant|طفل", children: "enfants|أطفال", infant: "bébé|رضيع", infants: "bébés|رضع", leadPax: "Passager principal|المسافر الرئيسي", contact: "Contact|التواصل",
    received: "Demande reçue|تم استلام طلبكم", refIs: "Votre numéro de référence|رقم مرجع طلبكم",
    sendWaHint: "Pour une confirmation plus rapide, envoyez cette demande à notre équipe sur WhatsApp — en un clic, tout est déjà rempli.|لتأكيد أسرع، أرسلوا هذا الطلب إلى فريقنا عبر واتساب — بنقرة واحدة، كل شيء معبأ مسبقًا.",
    sendWa: "Envoyer sur WhatsApp|أرسل عبر واتساب", backHome: "Retour à l'accueil|العودة إلى الرئيسية",
    tl1: "Demande envoyée|تم إرسال الطلب", tl2: "Confirmation de l'agence|تأكيد الوكالة", tl2p: "Nous vérifions la disponibilité et vous contactons sous 24 h avec le prix final.|نتحقق من التوفر ونتواصل معكم خلال 24 ساعة بالسعر النهائي.",
    tl3: "Acompte & documents|العربون والوثائق", tl3p: "Versez un acompte de 30 % à l'agence (espèces, CCP ou virement) et envoyez la copie de votre passeport.|ادفعوا عربونًا بنسبة 30% في الوكالة (نقدًا أو بريديًا أو بتحويل) وأرسلوا نسخة جواز السفر.",
    tl4: "Bon voyage !|رحلة سعيدة!", tl4p: "Vous recevez billets, bons d'hôtel et guide de voyage avant le départ.|تستلمون التذاكر وقسائم الفندق ودليل الرحلة قبل السفر.",
    // custom trip
    ctEyebrow: "Voyage sur mesure|رحلة حسب الطلب", ctTitle: "Planifiez <span class=\"italic gold\">votre propre voyage</span>|خططوا <span class=\"gold\">لرحلتكم الخاصة</span>",
    ctLead: "Pour les familles, amis, groupes, écoles et organisations. Décrivez votre projet : nous vous envoyons une proposition personnalisée avec le prix, sans engagement.|للعائلات والأصدقاء والمجموعات والمدارس والمؤسسات. صفوا لنا مشروعكم وسنرسل لكم عرضًا مخصصًا مع السعر دون أي التزام.",
    ctFormTitle: "Votre demande de voyage|طلب رحلتكم", ctSecWhere: "Où et quand ?|إلى أين ومتى؟", ctSecWho: "Qui voyage ?|من سيسافر؟", ctSecPrefs: "Vos préférences (facultatif)|تفضيلاتكم (اختياري)", ctSecContact: "Personne à contacter|الشخص المسؤول عن التواصل",
    country: "Pays de destination|بلد الوجهة", countryPh: "ex. Turquie|مثال: تركيا", city: "Ville(s) de destination|مدينة / مدن الوجهة", cityPh: "ex. Istanbul, Bursa|مثال: إسطنبول، بورصة",
    depCity: "Ville de départ (Algérie)|مدينة الانطلاق (الجزائر)", depCityPh: "ex. Alger|مثال: الجزائر العاصمة",
    depDate: "Date de départ souhaitée|تاريخ الذهاب المفضل", retDate: "Date de retour souhaitée|تاريخ العودة المفضل", flexible: "Mes dates sont flexibles (± quelques jours)|تواريخي مرنة (± بضعة أيام)",
    participants: "Nombre de participants|عدد المشاركين", totalPax: "Total|المجموع", tripType: "Type de voyage|نوع الرحلة",
    budget: "Budget par personne|الميزانية للشخص", budgetAny: "Je ne sais pas encore|لا أعرف بعد", hotelCat: "Catégorie d'hôtel|فئة الفندق", hotelAny: "Peu importe|لا يهم",
    services: "Services souhaités|الخدمات المطلوبة", fullName: "Nom et prénom|الاسم واللقب", orgName: "Organisation / école (si groupe)|المؤسسة / المدرسة (إن وُجدت)",
    ctNotesPh: "Programme souhaité, besoins particuliers (personnes âgées, mobilité réduite), activités…|البرنامج المرغوب، احتياجات خاصة (كبار السن، ذوو الحركة المحدودة)، أنشطة…",
    ctSubmit: "Envoyer ma demande sur mesure|إرسال طلب الرحلة", ctAside: "Comment ça marche ?|كيف تعمل الخدمة؟",
    ctA1: "Vous décrivez votre voyage idéal en 2 minutes.|تصفون رحلتكم المثالية في دقيقتين.", ctA2: "Un conseiller étudie votre demande et vous appelle sous 24 h.|يدرس مستشار طلبكم ويتصل بكم خلال 24 ساعة.",
    ctA3: "Vous recevez un programme et un devis détaillés.|تستلمون برنامجًا وعرض سعر مفصلين.", ctA4: "Vous validez, nous nous occupons du reste.|توافقون ونحن نتكفل بالباقي.",
    errCountry: "Indiquez le pays de destination.|حددوا بلد الوجهة.", errCity: "Indiquez au moins une ville.|حددوا مدينة واحدة على الأقل.", errDepCity: "Indiquez votre ville de départ.|حددوا مدينة الانطلاق.",
    errDepDate: "Choisissez la date de départ.|اختاروا تاريخ الذهاب.", errRetDate: "Choisissez la date de retour.|اختاروا تاريخ العودة.", errRetBefore: "La date de retour doit être après la date de départ.|يجب أن يكون تاريخ العودة بعد تاريخ الذهاب.",
    errPast: "Choisissez une date à venir.|اختاروا تاريخًا قادمًا.", errType: "Choisissez le type de voyage.|اختاروا نوع الرحلة.", errFullName: "Indiquez le nom de la personne à contacter.|أدخلوا اسم الشخص المسؤول.",
    ctDone: "Merci, votre demande sur mesure est bien reçue|شكرًا، تم استلام طلب رحلتكم", ctDoneP: "Un conseiller vous contacte sous 24 h avec une proposition.|سيتواصل معكم مستشار خلال 24 ساعة بعرض مخصص.",
    nights: "nuits|ليالٍ", custom: "Sur mesure|حسب الطلب",
    // admin
    adminTitle: "Tableau de bord|لوحة التحكم", adminSub: "Demandes de réservation et voyages sur mesure|طلبات الحجز والرحلات حسب الطلب",
    adminLogin: "Accès agence|دخول الوكالة", adminCode: "Code d'accès|رمز الدخول", adminEnter: "Entrer|دخول", adminWrong: "Code incorrect.|الرمز غير صحيح.",
    adminDemo: "Mode démonstration : seules les demandes envoyées depuis ce navigateur apparaissent. Activez le serveur (apiUrl dans js/data.js) pour recevoir toutes les demandes.|وضع تجريبي: تظهر فقط الطلبات المرسلة من هذا المتصفح. فعّلوا الخادم (apiUrl في js/data.js) لاستقبال كل الطلبات.",
    kTotal: "Total|المجموع", kNew: "Nouvelles|جديدة", kBookings: "Réservations|حجوزات", kCustom: "Sur mesure|حسب الطلب",
    tabAll: "Toutes|الكل", tabBookings: "Réservations|الحجوزات", tabCustom: "Sur mesure|حسب الطلب", allStatus: "Tous les statuts|كل الحالات",
    search: "Rechercher (nom, téléphone, référence, destination)…|بحث (الاسم، الهاتف، المرجع، الوجهة)…", exportCsv: "Exporter CSV|تصدير CSV", logout: "Déconnexion|خروج", refresh: "Actualiser|تحديث",
    stNew: "Nouvelle|جديد", stContacted: "Contacté|تم التواصل", stQuoted: "Devis envoyé|تم إرسال العرض", stConfirmed: "Confirmée|مؤكد", stCancelled: "Annulée|ملغى",
    noRequests: "Aucune demande pour le moment.|لا توجد طلبات حاليًا.", noRequestsHint: "Les nouvelles demandes de réservation et de voyages sur mesure apparaîtront ici.|ستظهر هنا طلبات الحجز والرحلات حسب الطلب الجديدة.",
    received_on: "Reçue le|تاريخ الاستلام", status: "Statut|الحالة", internalNotes: "Notes internes|ملاحظات داخلية", save: "Enregistrer|حفظ", saved: "Enregistré.|تم الحفظ.",
    del: "Supprimer|حذف", confirmDel: "Supprimer définitivement cette demande ?|حذف هذا الطلب نهائيًا؟", deleted: "Demande supprimée.|تم حذف الطلب.",
    type: "Type|النوع", typeBooking: "Réservation|حجز", typeCustom: "Sur mesure|حسب الطلب", details: "Détails|التفاصيل", period: "Période|الفترة", groupType: "Type de groupe|نوع المجموعة",
    loadError: "Impossible de charger les demandes. Vérifiez la connexion au serveur.|تعذر تحميل الطلبات. تحققوا من الاتصال بالخادم.", retry: "Réessayer|إعادة المحاولة"
  };
  const T = (k) => {
    const v = S[k];
    if (Array.isArray(v)) return v.map(t);
    return v === undefined ? k : t(v);
  };

  /* ---------- icônes ---------- */
  const P = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    arrowL: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/>',
    mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
    pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
    calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
    plane: '<path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z"/>',
    hotel: '<path d="M3 21h18M5 21V7l7-4 7 4v14"/><path d="M9 9h1M14 9h1M9 13h1M14 13h1M10 21v-4h4v4"/>',
    bed: '<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
    tag: '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
    seat: '<path d="M9 11V6a3 3 0 0 1 6 0v5"/><rect x="5" y="11" width="14" height="6" rx="2"/><path d="M7 17v4M17 17v4"/>',
    check: '<path d="M20 6 9 17l-5-5"/>',
    star: '<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" fill="currentColor" stroke="none"/>',
    close: '<path d="M18 6 6 18M6 6l12 12"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M5.6 5.6l2.8 2.8M15.6 15.6l2.8 2.8M5.6 18.4l2.8-2.8M15.6 8.4l2.8-2.8"/>',
    shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
    heart: '<path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7z"/>',
    compass: '<circle cx="12" cy="12" r="10"/><path d="m16.2 7.8-2.1 6.3-6.3 2.1 2.1-6.3z"/>',
    headset: '<path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"/>',
    doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M9 13h6M9 17h6"/>',
    route: '<circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/><circle cx="18" cy="5" r="3"/>',
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
    trash: '<path d="M3 6h18M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-3-6.7L21 8"/><path d="M21 3v5h-5"/>',
    lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
    instagram: '<rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/>',
    facebook: '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
    whatsapp: '<path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.3-1.6c1.7.9 3.7 1.4 5.7 1.4 6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.8 9.8 0 0 1-1.5-5.3C2.2 6.5 6.6 2.1 12 2.1c2.6 0 5.1 1 6.9 2.9a9.7 9.7 0 0 1 2.9 6.9c0 5.5-4.4 9.9-9.8 9.9zm5.4-7.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.300-.5-2.400-1.500-.9-.8-1.500-1.800-1.700-2.100-.2-.3 0-.5.1-.6l.4-.5c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3z" fill="currentColor" stroke="none"/>',
    globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>'
  };
  const DIRECTIONAL = ["arrow", "arrowL"];
  const icon = (name, cls = "") =>
    `<svg class="${cls}${DIRECTIONAL.includes(name) ? " dir-icon" : ""}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[name] || ""}</svg>`;

  /* ---------- outils ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const num = (n) => new Intl.NumberFormat("fr-FR").format(n).replace(/ | /g, " ");
  const dzd = (n) => `${num(n)} ${T("currency")}`;
  const LOCALE = RTL ? "ar-DZ" : "fr-FR";
  const SEP = RTL ? "، " : ", ";
  const fmtDate = (iso, opts = { day: "numeric", month: "long", year: "numeric" }) =>
    iso ? new Date(String(iso).slice(0, 10) + "T12:00:00").toLocaleDateString(LOCALE, opts) : "—";
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const today = () => new Date().toISOString().slice(0, 10);

  function imgSrc(token, w = 1200) {
    if (!token) return "assets/img/hero-world.webp";
    if (token.startsWith("http")) {
      const step = w <= 500 ? 500 : w <= 960 ? 960 : w <= 1280 ? 1280 : 1920;
      return token.replace(/\/1920px-/, `/${step}px-`);
    }
    if (token.startsWith("local:")) return token.slice(6);
    if (token.startsWith("u:")) return `https://images.unsplash.com/photo-${token.slice(2)}?auto=format&fit=crop&w=${w}&q=72`;
    return "assets/img/hero-world.webp";
  }
  function img(token, alt, w = 1200, extra = "") {
    return `<img src="${imgSrc(token, w)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra} onerror="this.onerror=null;this.src='assets/img/hero-world.webp'">`;
  }

  // durées : « 7 jours / 6 nuits » — « 7 أيام / 6 ليالٍ »
  function arCount(n, one, two, few, many) { return n === 1 ? one : n === 2 ? two : n <= 10 ? `${n} ${few}` : `${n} ${many}`; }
  function duration(p) {
    if (RTL) {
      const d = arCount(p.days, "يوم واحد", "يومان", "أيام", "يومًا");
      return p.nights ? `${d} / ${arCount(p.nights, "ليلة واحدة", "ليلتان", "ليالٍ", "ليلة")}` : d;
    }
    return `${p.days} jour${p.days > 1 ? "s" : ""}${p.nights ? ` / ${p.nights} nuit${p.nights > 1 ? "s" : ""}` : ""}`;
  }
  const city = (k) => t(CITIES[k] || k);
  const hotel = (k) => t(HOTELS[k] || k);
  const transport = (k) => t(TRANSPORT[k] || k);
  const avail = (k) => t(AVAILABILITY[k] || k);
  const availClass = (k) => ({ last: "is-last", limited: "is-limited", request: "is-request" }[k] || "");
  const paxText = (a, c, i) => [
    `${a} ${a > 1 ? T("adults") : T("adult")}`,
    c ? `${c} ${c > 1 ? T("children") : T("child")}` : "",
    i ? `${i} ${i > 1 ? T("infants") : T("infant")}` : ""
  ].filter(Boolean).join(SEP);

  const byId = (id) => DESTINATIONS.find((d) => d.id === id);
  const minPrice = (d) => Math.min(...d.packages.map((p) => p.price));
  const waLink = (text) => `https://wa.me/${AGENCY.whatsapp}?text=${encodeURIComponent(text)}`;
  const page = document.body.dataset.page;
  const newRef = (prefix) => `${prefix}-${Date.now().toString(36).toUpperCase().slice(-6)}`;

  /* =========================================================
     STOCKAGE DES DEMANDES (réservations + voyages sur mesure)
     ========================================================= */
  const Store = {
    KEY: "wot-requests",
    get remote() { return !!AGENCY.apiUrl; },
    readLocal() { try { return JSON.parse(localStorage.getItem(this.KEY) || "[]"); } catch (e) { return []; } },
    writeLocal(list) { localStorage.setItem(this.KEY, JSON.stringify(list)); },
    async api(body) {
      const res = await fetch(AGENCY.apiUrl, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || data.ok === false) { const err = new Error(data.error || "HTTP " + res.status); err.status = res.status; throw err; }
      return data;
    },
    async add(rec) {
      rec.id = rec.id || (Date.now().toString(36) + Math.random().toString(36).slice(2, 6));
      rec.createdAt = new Date().toISOString();
      rec.status = "new";
      rec.lang = L;
      const list = this.readLocal(); list.unshift(rec); this.writeLocal(list.slice(0, 200));
      if (this.remote) {
        try { await this.api({ action: "add", record: rec }); rec.synced = true; }
        catch (e) { rec.synced = false; }
      }
      return rec;
    },
    async list(pass) { return this.remote ? (await this.api({ action: "list", password: pass })).records : this.readLocal(); },
    async update(id, patch, pass) {
      if (this.remote) return this.api({ action: "update", id, patch, password: pass });
      this.writeLocal(this.readLocal().map((r) => (r.id === id ? { ...r, ...patch } : r)));
    },
    async remove(id, pass) {
      if (this.remote) return this.api({ action: "delete", id, password: pass });
      this.writeLocal(this.readLocal().filter((r) => r.id !== id));
    }
  };

  /* =========================================================
     MISE EN PAGE
     ========================================================= */
  const NAV = [
    ["index.html", "navHome", "home"],
    ["destinations.html", "navDest", "destinations"],
    ["destination.html?id=umrah", "navReligious", "religious"],
    ["custom-trip.html", "navCustom", "custom"],
    ["blog.html", "navBlog", "blog"],
    ["reviews.html", "navReviews", "reviews"],
    ["faq.html", "navFaq", "faq"]
  ];
  const current = (key) => {
    if (page === key) return true;
    const id = params.get("id");
    if (key === "religious" && page === "destination" && ["umrah", "hajj"].includes(id)) return true;
    if (key === "destinations" && page === "destination" && !["umrah", "hajj"].includes(id)) return true;
    if (key === "blog" && page === "article") return true;
    return false;
  };

  function langUrl() {
    const u = new URL(location.href);
    u.searchParams.set("lang", RTL ? "fr" : "ar");
    return u.pathname.split("/").pop() + u.search + u.hash;
  }

  function renderLayout() {
    const navLinks = NAV.map(([href, key, k]) => `<a href="${href}" ${current(k) ? 'aria-current="page"' : ""}>${T(key)}</a>`).join("");
    const langBtn = `<a class="lang-switch" href="${langUrl()}" hreflang="${RTL ? "fr" : "ar"}" lang="${RTL ? "fr" : "ar"}" aria-label="${T("langLabel")}">${icon("globe")}<span>${T("langSwitch")}</span></a>`;
    const header = document.createElement("header");
    header.className = "site-header";
    header.innerHTML = `
      <div class="container">
        <a class="brand" href="index.html" aria-label="World of Travel — ${T("home")}">
          <img src="assets/img/logo.jpg" alt="" width="56" height="56">
          <span class="brand-text"><strong>World of Travel</strong><span>${T("tagline")}</span></span>
        </a>
        <nav class="nav" aria-label="${T("menu")}">${navLinks}</nav>
        <div class="header-actions">
          <a class="header-phone" href="tel:${AGENCY.phoneIntl}">${icon("phone")}<span class="num" dir="ltr">${AGENCY.phone}</span></a>
          ${langBtn}
          <a class="btn btn-pink" href="booking.html">${T("book")} ${icon("arrow")}</a>
          <button class="menu-toggle" type="button" aria-label="${T("openMenu")}" aria-expanded="false" aria-controls="mobile-menu"><span></span></button>
        </div>
      </div>`;
    document.body.prepend(header);

    const skip = document.createElement("a");
    skip.className = "skip-link"; skip.href = "#main"; skip.textContent = T("skip");
    document.body.prepend(skip);

    const menu = document.createElement("div");
    menu.className = "mobile-menu"; menu.id = "mobile-menu";
    menu.setAttribute("role", "dialog"); menu.setAttribute("aria-modal", "true"); menu.setAttribute("aria-label", T("menu"));
    menu.innerHTML = `
      <div class="mobile-menu-top">
        <a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="" width="56" height="56"><span class="brand-text"><strong>World of Travel</strong><span>${T("passion")}</span></span></a>
        <button class="close-btn" type="button" aria-label="${T("closeMenu")}">${icon("close")}</button>
      </div>
      <nav aria-label="${T("menu")}">${navLinks}<a href="booking.html">${T("bookTrip")}</a></nav>
      <div class="mm-contact">
        ${langBtn.replace('class="lang-switch"', 'class="btn btn-ghost-light btn-lg"')}
        <a class="btn btn-wa btn-lg" href="${waLink(T("waHello"))}" target="_blank" rel="noopener">${icon("whatsapp")} ${T("waUs")}</a>
        <a class="btn btn-ghost-light btn-lg" href="tel:${AGENCY.phoneIntl}">${icon("phone")} <span dir="ltr">${AGENCY.phone}</span></a>
      </div>`;
    document.body.appendChild(menu);

    const toggle = $(".menu-toggle", header);
    const closeBtn = $(".close-btn", menu);
    const open = () => { menu.classList.add("is-open"); toggle.setAttribute("aria-expanded", "true"); document.body.style.overflow = "hidden"; setTimeout(() => closeBtn.focus(), 50); };
    const close = () => { menu.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; toggle.focus(); };
    toggle.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    menu.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

    let lastY = 0;
    const onScroll = () => {
      const y = window.scrollY;
      header.classList.toggle("is-solid", y > 40);
      header.classList.toggle("is-hidden", y > 400 && y > lastY && !menu.classList.contains("is-open"));
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const footer = document.createElement("footer");
    footer.className = "site-footer";
    footer.id = "contact";
    footer.innerHTML = `
      <div class="container">
        <p class="footer-big">${T("footerBig")}</p>
        <div class="footer-grid">
          <div class="footer-brand">
            <img src="assets/img/logo.jpg" alt="World of Travel" width="96" height="96" loading="lazy">
            <p>${T("footerAbout")}</p>
            <div class="socials">
              <a href="${AGENCY.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${icon("instagram")}</a>
              <a href="${AGENCY.facebook}" target="_blank" rel="noopener" aria-label="Facebook">${icon("facebook")}</a>
              <a href="${waLink(T("waHello"))}" target="_blank" rel="noopener" aria-label="WhatsApp">${icon("whatsapp")}</a>
            </div>
          </div>
          <div>
            <h4>${T("fDest")}</h4>
            <ul>
              <li><a href="destinations.html#domestic">${t(CATEGORIES.domestic.label)}</a></li>
              <li><a href="destinations.html#international">${t(CATEGORIES.international.label)}</a></li>
              <li><a href="destination.html?id=umrah">${t(byId("umrah").name)}</a></li>
              <li><a href="destination.html?id=hajj">${t(byId("hajj").name)}</a></li>
            </ul>
          </div>
          <div>
            <h4>${T("fAgency")}</h4>
            <ul>
              <li><a href="booking.html">${T("bookTrip")}</a></li>
              <li><a href="custom-trip.html">${T("ctEyebrow")}</a></li>
              <li><a href="blog.html">${T("navBlog")}</a></li>
              <li><a href="reviews.html">${T("navReviews")}</a></li>
              <li><a href="faq.html">${T("navFaq")}</a></li>
            </ul>
          </div>
          <div>
            <h4>${T("fContact")}</h4>
            <ul>
              <li><a href="tel:${AGENCY.phoneIntl}" dir="ltr">${AGENCY.phone}</a></li>
              <li><a href="${waLink(T("waBook"))}" target="_blank" rel="noopener">WhatsApp : <span dir="ltr">${AGENCY.phone}</span></a></li>
              <li><a href="mailto:${AGENCY.email}">${AGENCY.email}</a></li>
              <li><a href="${AGENCY.instagram}" target="_blank" rel="noopener" dir="ltr">@worldoftravel.dz</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${new Date().getFullYear()} World of Travel — ${T("rights")}</span>
          <span>${T("pricesNote")} · ${T("photoCredit")}</span>
        </div>
      </div>`;
    document.body.appendChild(footer);

    const floats = document.createElement("div");
    floats.className = "float-actions";
    floats.innerHTML = `
      <a class="float-btn float-call" href="tel:${AGENCY.phoneIntl}" aria-label="${T("call")} ${AGENCY.phone}">${icon("phone")}</a>
      <a class="float-btn float-wa" href="${waLink(T("waHello"))}" target="_blank" rel="noopener" aria-label="${T("waChat")}">${icon("whatsapp")}</a>`;
    document.body.appendChild(floats);

    const toast = document.createElement("div");
    toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
  }

  function showToast(msg) {
    const el = $(".toast");
    el.textContent = msg;
    el.classList.add("is-visible");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove("is-visible"), 3800);
  }

  function setMeta(title, desc) {
    document.title = title;
    const m = $('meta[name="description"]');
    if (m && desc) m.content = desc;
  }

  /* ---------- animations ---------- */
  function initReveal(root = document) {
    const els = $$(".reveal, .reveal-img", root).filter((el) => !el.classList.contains("is-in"));
    if (reduceMotion || !("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  }
  function initParallax() {
    const els = $$("[data-parallax]");
    if (!els.length || reduceMotion) return;
    let ticking = false;
    const update = () => {
      const vh = window.innerHeight;
      els.forEach((el) => {
        const r = el.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh;
        el.style.transform = `translate3d(0, ${(p * -parseFloat(el.dataset.parallax || 12)).toFixed(2)}%, 0)`;
      });
      ticking = false;
    };
    window.addEventListener("scroll", () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ---------- composants ---------- */
  function pageHero({ eyebrow, title, lead, bg, crumb, extraClass = "" }) {
    return `
      <section class="page-hero ${extraClass}">
        <div class="bg">${img(bg || "local:assets/img/hero-world.webp", "", 2000, 'fetchpriority="high"').replace('loading="lazy"', "")}</div>
        <div class="container">
          <nav class="breadcrumb" aria-label="breadcrumb"><a href="index.html">${T("home")}</a><span aria-hidden="true">/</span><span aria-current="page">${crumb}</span></nav>
          <span class="eyebrow light">${eyebrow}</span>
          <h1 class="h1">${title}</h1>
          ${lead ? `<p class="lead">${lead}</p>` : ""}
        </div>
      </section>`;
  }

  function destCard(d, i = 0) {
    const n = d.packages.length;
    return `
      <a class="dest-card reveal" data-delay="${i % 4}" href="destination.html?id=${d.id}">
        ${img(d.cover, t(d.name) + " — " + t(d.tagline), 800)}
        <span class="tag">${t(CATEGORIES[d.category].short)}</span>
        <span class="arrow">${icon("arrow")}</span>
        <div class="body">
          <h3>${esc(t(d.name))}</h3>
          <span class="sub">${esc(t(d.tagline))}</span>
          <div class="from"><span>${n} ${n > 1 ? T("offers") : T("offer")} · ${T("fromShort")}</span><strong class="num">${dzd(minPrice(d))}</strong></div>
        </div>
      </a>`;
  }

  function offerCard(d, p, opts = {}) {
    const idx = d.packages.indexOf(p);
    return `
      <article class="offer reveal">
        <div class="offer-media">${img(d.gallery[idx % d.gallery.length] || d.cover, t(d.name), 800)}<span class="pill ${availClass(p.availability)}">${esc(avail(p.availability))}</span></div>
        <div class="offer-body">
          <div class="offer-title"><small>${esc(t(d.name))} · ${esc(t(CATEGORIES[d.category].short))}</small><h3>${esc(t(p.name))}</h3></div>
          <dl class="offer-facts">
            <div>${icon("pin")}<span><dt>${T("fDestination")}</dt><dd>${esc(t(d.name))}</dd></span></div>
            <div>${icon("clock")}<span><dt>${T("fDuration")}</dt><dd>${duration(p)}</dd></span></div>
            <div>${icon("plane")}<span><dt>${T("fDeparture")}</dt><dd>${esc(city(p.departure))}</dd></span></div>
            <div>${icon("hotel")}<span><dt>${T("fHotel")}</dt><dd>${esc(hotel(p.hotel))}</dd></span></div>
            <div>${icon("compass")}<span><dt>${T("fTransport")}</dt><dd>${esc(transport(p.transport))}</dd></span></div>
            <div>${icon("seat")}<span><dt>${T("fAvailability")}</dt><dd>${esc(avail(p.availability))}</dd></span></div>
          </dl>
          ${opts.includes ? `<ul class="includes">${p.includes.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul>` : ""}
          <div class="offer-foot">
            <div class="price"><small>${T("perPerson")}</small><strong class="num">${num(p.price)}<span>${T("currency")}</span></strong></div>
            <a class="btn btn-pink" href="booking.html?dest=${d.id}&pkg=${idx}">${T("bookNow")} ${icon("arrow")}</a>
          </div>
        </div>
      </article>`;
  }

  function stars(n) {
    return `<div class="stars" role="img" aria-label="${n} ${T("outOf5")}">${[1, 2, 3, 4, 5].map((i) => `<span class="${i <= n ? "" : "off"}">${icon("star")}</span>`).join("")}</div>`;
  }
  function reviewCard(r, i = 0) {
    const initials = r.name.split(/\s|&/).filter(Boolean).map((w) => w[0]).slice(0, 2).join("");
    return `
      <article class="review reveal" data-delay="${i % 3}">
        ${stars(r.rating)}
        <blockquote>« ${esc(t(r.text))} »</blockquote>
        <footer><span class="avatar" aria-hidden="true">${esc(initials)}</span><div><strong>${esc(r.name)}</strong><span>${esc(t(r.city))} · ${esc(t(r.trip))}</span></div></footer>
      </article>`;
  }
  function postCard(p, featured = false) {
    return `
      <a class="post-card reveal ${featured ? "featured" : ""}" href="article.html?id=${p.id}">
        <div class="media">${img(p.cover, t(p.title), featured ? 1400 : 800)}</div>
        <div style="display:grid;gap:12px">
          <div class="meta"><span class="cat">${esc(t(p.category))}</span><span>${fmtDate(p.date, { day: "numeric", month: "short", year: "numeric" })}</span><span>· ${p.read} ${T("readTime")}</span></div>
          <h3>${esc(t(p.title))}</h3>
          <p class="muted">${esc(t(p.excerpt))}</p>
          <span class="link-arrow">${T("readGuide")} ${icon("arrow")}</span>
        </div>
      </a>`;
  }
  function railControls(id) {
    return `<div class="rail-controls"><button class="icon-btn" type="button" data-rail="${id}" data-dir="-1" aria-label="${T("scrollL")}">${icon("arrowL")}</button><button class="icon-btn" type="button" data-rail="${id}" data-dir="1" aria-label="${T("scrollR")}">${icon("arrow")}</button></div>`;
  }
  function initRails() {
    $$("[data-rail]").forEach((b) => b.addEventListener("click", () => {
      const rail = document.getElementById(b.dataset.rail);
      rail.scrollBy({ left: rail.clientWidth * 0.8 * Number(b.dataset.dir) * (RTL ? -1 : 1), behavior: reduceMotion ? "auto" : "smooth" });
    }));
  }

  function ctaBand() {
    return `
      <section class="section-tight"><div class="container">
        <div class="cta-band reveal">
          <div class="bg">${img("u:1436491865332-7a61a109cc05", "", 1600)}</div>
          <span class="eyebrow light">${T("ctaEyebrow")}</span>
          <h2 class="h2" style="margin-top:18px">${T("ctaTitle")}</h2>
          <div class="contact-cards">
            <a class="contact-card" href="${waLink(T("waBook"))}" target="_blank" rel="noopener"><span class="ic">${icon("whatsapp")}</span><span><small>WhatsApp</small><strong class="num" dir="ltr">${AGENCY.phone}</strong></span></a>
            <a class="contact-card" href="tel:${AGENCY.phoneIntl}"><span class="ic">${icon("phone")}</span><span><small>${T("callUs")}</small><strong class="num" dir="ltr">${AGENCY.phone}</strong></span></a>
            <a class="contact-card" href="mailto:${AGENCY.email}"><span class="ic">${icon("mail")}</span><span><small>${T("email")}</small><strong dir="ltr">${AGENCY.email}</strong></span></a>
            <a class="contact-card" href="${AGENCY.instagram}" target="_blank" rel="noopener"><span class="ic">${icon("instagram")}</span><span><small>Instagram</small><strong dir="ltr">@worldoftravel.dz</strong></span></a>
          </div>
        </div>
      </div></section>`;
  }

  function counterHtml(key, label, hint, min, value) {
    return `<div class="counter" data-key="${key}" data-min="${min}"><div><strong>${label}</strong><small>${hint}</small></div><div class="ctrl"><button type="button" data-d="-1" aria-label="${T("remove")} — ${label}">−</button><output aria-live="polite">${value}</output><button type="button" data-d="1" aria-label="${T("add")} — ${label}">+</button></div></div>`;
  }
  function bindCounters(root, state, onChange) {
    $$(".counter", root).forEach((c) => {
      const key = c.dataset.key, out = $("output", c), min = +c.dataset.min, max = +(c.dataset.max || 9);
      out.textContent = state[key];
      c.addEventListener("click", (e) => {
        const b = e.target.closest("button"); if (!b) return;
        state[key] = Math.min(max, Math.max(min, state[key] + +b.dataset.d));
        out.textContent = state[key];
        onChange && onChange();
      });
    });
  }

  function field({ id, label, type = "text", required, msg, hint, ph, attrs = "", full, tag = "input", options = "" }) {
    const req = required ? `<span class="req" aria-hidden="true">*</span>` : "";
    const describedby = `${id}-err${hint ? ` ${id}-hint` : ""}`;
    let control;
    if (tag === "select") control = `<select id="${id}" name="${id}" ${required ? "required" : ""} aria-describedby="${describedby}" ${attrs}>${options}</select>`;
    else if (tag === "textarea") control = `<textarea id="${id}" name="${id}" ${ph ? `placeholder="${esc(ph)}"` : ""} ${required ? "required" : ""} aria-describedby="${describedby}" ${attrs}></textarea>`;
    else control = `<input id="${id}" name="${id}" type="${type}" ${ph ? `placeholder="${esc(ph)}"` : ""} ${required ? "required" : ""} aria-describedby="${describedby}" ${attrs}>`;
    return `<div class="field ${full ? "full" : ""}" ${msg ? `data-msg="${esc(msg)}"` : ""}><label for="${id}">${label} ${req}</label>${control}${hint ? `<span class="hint" id="${id}-hint">${hint}</span>` : ""}<span class="error" id="${id}-err"></span></div>`;
  }

  /* ---------- validation ---------- */
  function setError(input, msg) {
    const f = input.closest(".field");
    if (!f) return;
    f.classList.toggle("has-error", !!msg);
    input.setAttribute("aria-invalid", msg ? "true" : "false");
    const err = $(".error", f);
    if (err) err.textContent = msg || "";
  }
  function validate(scope) {
    let firstBad = null;
    $$("input[required], select[required], textarea[required], [data-validate]", scope).forEach((input) => {
      if (input.type === "radio" || input.type === "checkbox") return;
      const f = input.closest(".field");
      if (!f) return;
      let msg = "";
      const v = (input.value || "").trim();
      if (input.required && !v) msg = f.dataset.msg || T("required");
      else if (input.type === "email" && v && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) msg = T("errEmail");
      else if (input.type === "tel" && v && !/^(\+?213|0)?\s?[5-7](\s?\d){8}$/.test(v.replace(/[.\-]/g, ""))) msg = T("errPhone");
      else if (input.type === "date" && v && input.dataset.future && v < today()) msg = T("errPast");
      setError(input, msg);
      if (msg && !firstBad) firstBad = input;
    });
    if (firstBad) firstBad.focus();
    return !firstBad;
  }
  function liveValidate(scope) {
    scope.addEventListener("focusout", (e) => {
      const f = e.target.closest && e.target.closest(".field.has-error");
      if (f) validate(f);
    });
  }

  function confirmationHtml({ ref, name, contactBy, msg, titleKey = "received", leadKey }) {
    return `
      <div class="confirm">
        <span class="tick">${icon("check")}</span>
        <h2 class="h2" style="color:var(--navy)" tabindex="-1">${T(titleKey)}${name ? `${RTL ? "، " : ", "}${esc(name)}` : ""} !</h2>
        ${leadKey ? `<p class="lead">${T(leadKey)}</p>` : ""}
        <p class="lead">${T("refIs")}</p>
        <span class="ref-code" dir="ltr">${ref}</span>
        <p class="lead" style="max-width:52ch">${T("sendWaHint")}</p>
        <div class="hero-cta" style="justify-content:center">
          <a class="btn btn-wa btn-lg" href="${waLink(msg)}" target="_blank" rel="noopener">${icon("whatsapp")} ${T("sendWa")}</a>
          <a class="btn btn-ghost btn-lg" href="tel:${AGENCY.phoneIntl}">${icon("phone")} <span dir="ltr">${AGENCY.phone}</span></a>
          <a class="btn btn-ghost btn-lg" href="mailto:${AGENCY.email}?subject=${encodeURIComponent(ref)}&body=${encodeURIComponent(msg.replace(/\*/g, ""))}">${icon("mail")} ${T("email")}</a>
        </div>
        <ol class="timeline">
          <li class="done"><b>${icon("check")}</b><div><strong>${T("tl1")}</strong><br><span class="muted">${fmtDate(today())}</span></div></li>
          <li><b>2</b><div><strong>${T("tl2")}</strong><br><span class="muted">${T("tl2p")} (${esc(contactBy)})</span></div></li>
          <li><b>3</b><div><strong>${T("tl3")}</strong><br><span class="muted">${T("tl3p")}</span></div></li>
          <li><b>4</b><div><strong>${T("tl4")}</strong><br><span class="muted">${T("tl4p")}</span></div></li>
        </ol>
        <a class="link-arrow" href="index.html">${T("backHome")} ${icon("arrow")}</a>
      </div>`;
  }

  /* =========================================================
     PAGES
     ========================================================= */

  /* ---------- ACCUEIL ---------- */
  function pageHome() {
    setMeta(RTL ? "World of Travel — رحلات داخلية ودولية، حج وعمرة | الجزائر" : "World of Travel — Voyages nationaux et internationaux, Hajj & Omra | Algérie",
      RTL ? "وكالة World of Travel الجزائرية: رحلات داخلية، عطل في الخارج، حج وعمرة ورحلات حسب الطلب. اتصلوا أو راسلونا عبر واتساب 0654 74 42 45." : "World of Travel, agence de voyages algérienne : séjours en Algérie, voyages à l'étranger, Hajj, Omra et voyages sur mesure. Appel ou WhatsApp 0654 74 42 45.");
    const slides = [
      { t: "local:assets/img/hero-world.webp", c: T("slideWorld") },
      { t: "u:1524231757912-21f4fe3a7200", c: T("slideIstanbul") },
      { t: "u:1509316785289-025f5b846b35", c: T("slideDjanet") },
      { t: "u:1591604129939-f1efa4d9f7fa", c: T("slideMakkah") }
    ];
    const opts = Object.entries(CATEGORIES).map(([k, c]) =>
      `<optgroup label="${t(c.label)}">${DESTINATIONS.filter((d) => d.category === k).map((d) => `<option value="${d.id}">${t(d.name)}</option>`).join("")}</optgroup>`).join("");

    const chapters = Object.entries(CATEGORIES).map(([k, c]) => {
      const list = DESTINATIONS.filter((d) => d.category === k);
      const dark = k === "religious";
      const label = t(c.label);
      const [w1, ...rest] = RTL ? [label] : label.split(" ");
      return `
      <section class="chapter ${dark ? "section-dark" : ""}" id="${k}" ${dark ? 'style="border-top:0"' : ""}>
        <div class="container">
          <div class="chapter-head reveal">
            <span class="chapter-num" aria-hidden="true">${c.number}</span>
            <div><span class="eyebrow ${dark ? "light" : ""}">${t(c.short)}</span><h2 class="h2" style="margin-top:14px">${RTL ? `<span class="${dark ? "gold" : "accent"}">${label}</span>` : `${w1} <span class="${dark ? "gold" : "accent"} italic">${rest.join(" ")}</span>`}</h2><p>${t(c.intro)}</p></div>
            ${railControls("rail-" + k)}
          </div>
          <div class="rail" id="rail-${k}" tabindex="0" aria-label="${label}">${list.map(destCard).join("")}</div>
        </div>
      </section>`;
    }).join("");

    const featured = [["turkey", 0], ["umrah", 1], ["djanet", 0], ["egypt", 0], ["tunisia", 0], ["malaysia", 0]];
    const months = nextMonths(12);

    $("#main").innerHTML = `
      <section class="hero" aria-label="World of Travel">
        <div class="hero-media">${slides.map((s, i) => `<div class="hero-slide ${i === 0 ? "is-active" : ""}"><img src="${imgSrc(s.t, 2000)}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'} onerror="this.onerror=null;this.src='assets/img/hero-world.webp'"></div>`).join("")}</div>
        <div class="container hero-inner">
          <div class="hero-top">
            <div>
              <span class="eyebrow light" style="margin-bottom:22px">${T("heroEyebrow")}</span>
              <h1 class="display"><span class="line"><span>${T("hero1")}</span></span><span class="line"><span class="italic gold">${T("hero2")}</span></span><span class="line"><span>${T("hero3")}</span></span></h1>
            </div>
            <div class="hero-aside">
              <p>${T("heroText")}</p>
              <div class="hero-cta">
                <a class="btn btn-pink btn-lg" href="destinations.html">${T("exploreDest")} ${icon("arrow")}</a>
                <a class="btn btn-ghost-light btn-lg" href="${waLink(T("waHello"))}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp</a>
              </div>
            </div>
          </div>
          <div class="hero-meta">
            <span class="hero-caption">${icon("pin")}<span id="hero-caption">${slides[0].c}</span></span>
            <div class="dots" role="group" aria-label="${T("chooseSlide")}">${slides.map((s, i) => `<button type="button" aria-label="${T("show")} : ${s.c}" ${i === 0 ? 'class="is-active" aria-pressed="true"' : 'aria-pressed="false"'}></button>`).join("")}</div>
            <span>${T("scrollExplore")}</span>
          </div>
        </div>
      </section>

      <div class="container search-wrap">
        <form class="search-bar reveal" action="booking.html" aria-label="${T("qsTitle")}">
          <div class="search-field">${icon("pin")}<div><label for="qs-dest">${T("fDestination")}</label><select id="qs-dest" name="dest"><option value="">${T("qsWhere")}</option>${opts}</select></div></div>
          <div class="search-field">${icon("calendar")}<div><label for="qs-month">${T("qsWhen")}</label><select id="qs-month" name="month"><option value="">${T("qsAny")}</option>${months.map((m) => `<option value="${m.v}">${m.l}</option>`).join("")}</select></div></div>
          <div class="search-field">${icon("users")}<div><label for="qs-pax">${T("qsTravellers")}</label><select id="qs-pax" name="adults">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${n === 2 ? "selected" : ""}>${n} ${n > 1 ? T("adults") : T("adult")}</option>`).join("")}</select></div></div>
          <input type="hidden" name="lang" value="${L}">
          <button class="btn btn-pink" type="submit">${T("qsStart")} ${icon("arrow")}</button>
        </form>
      </div>

      <section class="section" style="padding-top:clamp(120px,13vw,190px)">
        <div class="container">
          <div class="manifesto">
            <div class="manifesto-side reveal">
              <div class="spin-badge">
                <svg viewBox="0 0 200 200" aria-hidden="true" direction="ltr"><defs><path id="circ" d="M100,100 m-88,0 a88,88 0 1,1 176,0 a88,88 0 1,1 -176,0"/></defs><text font-size="13" font-weight="700" letter-spacing="5.2" fill="currentColor" font-family="Manrope, sans-serif"><textPath href="#circ">EXPLORE • TRAVEL • DISCOVER • YOUR JOURNEY, OUR PASSION • </textPath></text></svg>
                <img class="badge-logo" src="assets/img/logo.jpg" alt="World of Travel" width="150" height="150">
              </div>
              <span class="eyebrow">${T("aboutEyebrow")}</span>
            </div>
            <div>
              <p class="manifesto-text" data-words>${T("manifesto")}</p>
              <div class="stats">
                <div class="stat reveal"><strong class="num" data-count="15">0</strong><span>${T("statDest")}</span></div>
                <div class="stat reveal" data-delay="1"><strong class="num" data-count="2500" data-suffix="+">0</strong><span>${T("statTravellers")}</span></div>
                <div class="stat reveal" data-delay="2"><strong class="num" data-count="4.9" data-decimals="1">0</strong><span>${T("statRating")}</span></div>
                <div class="stat reveal" data-delay="3"><strong dir="ltr">24/7</strong><span>${T("statSupport")}</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div class="marquee" aria-hidden="true"><div class="marquee-track">${[0, 1].map(() => DESTINATIONS.map((d) => `<span>${t(d.name)}</span>`).join("")).join("")}</div></div>

      ${chapters}

      <section class="section section-cream">
        <div class="container">
          <div class="section-head">
            <div class="reveal"><span class="eyebrow">${T("featuredEyebrow")}</span><h2 class="h2">${T("featuredTitle")}</h2></div>
            <a class="btn btn-ghost reveal" href="destinations.html">${T("allDest")} ${icon("arrow")}</a>
          </div>
          <div class="offers-grid">${featured.map(([id, i]) => offerCard(byId(id), byId(id).packages[i])).join("")}</div>
        </div>
      </section>

      <section class="section section-dark custom-teaser">
        <div class="container split">
          <div>
            <span class="eyebrow light reveal">${T("customEyebrow")}</span>
            <h2 class="h2 reveal" style="margin:18px 0 22px">${T("customTitle")}</h2>
            <p class="lead reveal">${T("customText")}</p>
            <ol class="mini-steps reveal">${T("customSteps").map((s, i) => `<li><b>${i + 1}</b>${s}</li>`).join("")}</ol>
            <div class="hero-cta reveal" style="margin-top:32px">
              <a class="btn btn-pink btn-lg" href="custom-trip.html">${T("customCta")} ${icon("arrow")}</a>
              <a class="btn btn-ghost-light btn-lg" href="${waLink(T("waHello"))}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp</a>
            </div>
          </div>
          <div class="split-media reveal-img">
            <img data-parallax="10" src="${imgSrc("https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/1920px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg", 1280)}" alt="" loading="lazy">
            <div class="float-card"><span class="avatar" style="background:var(--pink)">${icon("users")}</span><div><strong>${T("tabCustom")}</strong><br><span class="muted" style="font-size:14px">${t(TRIP_TYPES.family)} · ${t(TRIP_TYPES.friends)} · ${t(TRIP_TYPES.school)} · ${t(TRIP_TYPES.organization)}</span></div></div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container split">
          <div class="split-media reveal-img">
            <img data-parallax="10" src="${imgSrc("u:1488646953014-85cb44e25828", 1200)}" alt="" loading="lazy" onerror="this.onerror=null;this.src='assets/img/hero-world.webp'">
            <div class="float-card"><span class="avatar" style="background:var(--navy)">${icon("headset")}</span><div><strong>${T("advisor")}</strong><br><span class="muted" style="font-size:14px">${T("advisorSub")}</span></div></div>
          </div>
          <div>
            <span class="eyebrow reveal">${T("whyEyebrow")}</span>
            <h2 class="h2 reveal" style="margin-top:18px">${T("whyTitle")}</h2>
            <div class="features">
              <div class="feature reveal"><span class="ic">${icon("shield")}</span><h3>${T("f1t")}</h3><p>${T("f1p")}</p></div>
              <div class="feature reveal" data-delay="1"><span class="ic">${icon("doc")}</span><h3>${T("f2t")}</h3><p>${T("f2p")}</p></div>
              <div class="feature reveal" data-delay="2"><span class="ic">${icon("plane")}</span><h3>${T("f3t")}</h3><p>${T("f3p")}</p></div>
              <div class="feature reveal" data-delay="3"><span class="ic">${icon("heart")}</span><h3>${T("f4t")}</h3><p>${T("f4p")}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section class="section section-dark">
        <div class="container">
          <div class="section-head">
            <div class="reveal"><span class="eyebrow light">${T("reviewsEyebrow")}</span><h2 class="h2">${T("reviewsTitle")}</h2></div>
            <div class="rating-summary reveal"><span class="big num">4.9</span><div>${stars(5)}<span class="muted" style="font-size:14px">${REVIEWS.length} ${T("basedOn")}</span></div></div>
          </div>
          <div class="reviews-grid">${REVIEWS.slice(0, 3).map(reviewCard).join("")}</div>
          <div style="margin-top:40px" class="reveal"><a class="btn btn-ghost-light" href="reviews.html">${T("readAllReviews")} ${icon("arrow")}</a></div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="section-head">
            <div class="reveal"><span class="eyebrow">${T("blogEyebrow")}</span><h2 class="h2">${T("blogTitle")}</h2></div>
            <a class="btn btn-ghost reveal" href="blog.html">${T("allGuides")} ${icon("arrow")}</a>
          </div>
          <div class="blog-grid">${BLOG.slice(0, 3).map((p) => postCard(p)).join("")}</div>
        </div>
      </section>

      <section class="section section-cream">
        <div class="container faq-layout">
          <div class="reveal"><span class="eyebrow">${T("navFaq")}</span><h2 class="h2" style="margin-top:18px">${T("faqTitle")}</h2><p class="lead" style="margin-top:18px">${T("faqLead")}</p><a class="btn btn-ghost" style="margin-top:28px" href="faq.html">${T("allQuestions")} ${icon("arrow")}</a></div>
          <div class="faq-list reveal">${FAQ.slice(0, 4).map(faqItem).join("")}</div>
        </div>
      </section>

      ${ctaBand()}`;

    const hero = $(".hero");
    setTimeout(() => hero.classList.add("is-ready"), 80);
    const slideEls = $$(".hero-slide"), dots = $$(".hero-meta .dots button");
    let cur = 0, timer;
    const go = (i) => {
      slideEls[cur].classList.remove("is-active"); dots[cur].classList.remove("is-active"); dots[cur].setAttribute("aria-pressed", "false");
      cur = (i + slideEls.length) % slideEls.length;
      slideEls[cur].classList.add("is-active"); dots[cur].classList.add("is-active"); dots[cur].setAttribute("aria-pressed", "true");
      $("#hero-caption").textContent = slides[cur].c;
    };
    const play = () => { if (!reduceMotion) timer = setInterval(() => go(cur + 1), 6000); };
    dots.forEach((d, i) => d.addEventListener("click", () => { clearInterval(timer); go(i); play(); }));
    hero.addEventListener("focusin", () => clearInterval(timer));
    play();

    initWords();
    initCounters();
    initFaq();
  }

  function nextMonths(n) {
    const out = []; const d = new Date(); d.setDate(1);
    for (let i = 0; i < n; i++) {
      const m = new Date(d.getFullYear(), d.getMonth() + i, 1);
      out.push({ v: `${m.getFullYear()}-${String(m.getMonth() + 1).padStart(2, "0")}`, l: m.toLocaleDateString(LOCALE, { month: "long", year: "numeric" }) });
    }
    return out;
  }

  function initWords() {
    const el = $("[data-words]");
    if (!el) return;
    el.innerHTML = el.textContent.split(" ").map((w) => `<span class="word">${esc(w)}</span>`).join(" ");
    const words = $$(".word", el);
    if (reduceMotion) { words.forEach((w) => w.classList.add("is-lit")); return; }
    const update = () => {
      const r = el.getBoundingClientRect(), vh = window.innerHeight;
      const p = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.35)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle("is-lit", i < lit));
    };
    window.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    update();
  }

  function initCounters() {
    const els = $$("[data-count]");
    const run = (el) => {
      const end = parseFloat(el.dataset.count), dec = +el.dataset.decimals || 0, suf = el.dataset.suffix || "";
      const fmt = (v) => (dec ? v.toFixed(dec).replace(".", RTL ? "." : ",") : num(Math.round(v))) + suf;
      if (reduceMotion) { el.textContent = fmt(end); return; }
      const t0 = performance.now(), dur = 1600;
      const step = (tm) => {
        const k = Math.min(1, (tm - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        el.textContent = fmt(end * e);
        if (k < 1) requestAnimationFrame(step); else el.textContent = fmt(end);
      };
      requestAnimationFrame(step);
      setTimeout(() => { el.textContent = fmt(end); }, dur + 200);
    };
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } }), { threshold: 0.5 });
    els.forEach((el) => io.observe(el));
  }

  /* ---------- FAQ ---------- */
  let faqN = 0;
  function faqItem(f) {
    const id = "faq-" + ++faqN;
    return `<div class="faq-item"><h3><button type="button" aria-expanded="false" aria-controls="${id}">${esc(t(f.q))}<span class="pm" aria-hidden="true"></span></button></h3><div class="faq-panel" id="${id}" role="region"><div><p>${esc(t(f.a))}</p></div></div></div>`;
  }
  function initFaq() {
    $$(".faq-item button").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") === "true" ? "false" : "true")));
  }
  function pageFaq() {
    setMeta(RTL ? "الأسئلة الشائعة — الحجز، الدفع، التأشيرة والعمرة | World of Travel" : "FAQ — Réservation, paiement, visa & Omra | World of Travel",
      RTL ? "أجوبة عن الحجز والدفع في الجزائر والأسعار والتأشيرات ووثائق العمرة والإلغاء." : "Questions fréquentes : réservation, paiement en Algérie, prix, visas, documents Omra et annulation.");
    const groups = [...new Set(FAQ.map((f) => f.group))];
    $("#main").innerHTML = `
      ${pageHero({ eyebrow: T("faqHeroEyebrow"), title: T("faqHeroTitle"), lead: T("faqHeroLead"), crumb: T("navFaq") })}
      <section class="section">
        <div class="container faq-layout">
          <div class="reveal">
            <span class="eyebrow">${T("stillQ")}</span>
            <h2 class="h3" style="margin:18px 0">${T("stillQT")}</h2>
            <div style="display:grid;gap:10px;margin-top:24px;max-width:320px">
              <a class="btn btn-wa btn-lg" href="${waLink(T("waHello"))}" target="_blank" rel="noopener">${icon("whatsapp")} ${T("waUs")}</a>
              <a class="btn btn-ghost btn-lg" href="tel:${AGENCY.phoneIntl}">${icon("phone")} <span dir="ltr">${AGENCY.phone}</span></a>
              <a class="btn btn-ghost btn-lg" href="mailto:${AGENCY.email}">${icon("mail")} ${T("emailAgency")}</a>
            </div>
          </div>
          <div class="reveal">${groups.map((g) => `<p class="faq-group-label">${t(g)}</p><div class="faq-list">${FAQ.filter((f) => f.group === g).map(faqItem).join("")}</div>`).join("")}</div>
        </div>
      </section>
      ${ctaBand()}`;
    initFaq();
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", inLanguage: L, mainEntity: FAQ.map((f) => ({ "@type": "Question", name: t(f.q), acceptedAnswer: { "@type": "Answer", text: t(f.a) } })) });
    document.head.appendChild(ld);
  }

  /* ---------- DESTINATIONS ---------- */
  function pageDestinations() {
    setMeta(RTL ? "الوجهات — سياحة داخلية ودولية ودينية | World of Travel" : "Destinations — Tourisme national, international & religieux | World of Travel",
      RTL ? "كل وجهات World of Travel: الجزائر العاصمة، وهران، جانت، تيميمون، إسطنبول، مصر، تونس، أوروبا، ماليزيا، الحج والعمرة." : "Toutes les destinations World of Travel : Alger, Oran, Djanet, Timimoun, Istanbul, Égypte, Tunisie, Europe, Malaisie, Hajj et Omra.");
    $("#main").innerHTML = `
      ${pageHero({ eyebrow: T("destEyebrow"), title: T("destTitle"), lead: T("destLead"), crumb: T("navDest") })}
      <section class="section-tight" style="padding-bottom:0"><div class="container"><div class="filters" id="filters" role="group" aria-label="${T("filterBy")}"></div></div></section>
      <div class="container" id="dest-root"></div>
      ${ctaBand()}`;
    const root = $("#dest-root"), filters = $("#filters");
    const cats = [["all", T("all")], ...Object.entries(CATEGORIES).map(([k, c]) => [k, t(c.label)])];
    filters.innerHTML = cats.map(([k, l]) => `<button class="filter" type="button" data-cat="${k}" aria-pressed="false">${l}</button>`).join("");
    const render = (cat) => {
      $$(".filter", filters).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === cat)));
      const keys = cat === "all" ? Object.keys(CATEGORIES) : [cat];
      root.innerHTML = keys.map((k) => {
        const c = CATEGORIES[k];
        return `<section class="chapter" id="cat-${k}" style="padding-top:56px">
          <div class="chapter-head reveal" style="grid-template-columns:auto 1fr">
            <span class="chapter-num" aria-hidden="true">${c.number}</span>
            <div><h2 class="h2">${t(c.label)}</h2><p>${t(c.intro)}</p></div>
          </div>
          <div class="dest-grid">${DESTINATIONS.filter((d) => d.category === k).map(destCard).join("")}</div>
        </section>`;
      }).join("");
      initReveal(root);
    };
    filters.addEventListener("click", (e) => {
      const b = e.target.closest(".filter"); if (!b) return;
      history.replaceState(null, "", "destinations.html" + location.search + (b.dataset.cat === "all" ? "" : "#" + b.dataset.cat));
      render(b.dataset.cat);
    });
    const hash = location.hash.replace("#", "");
    render(CATEGORIES[hash] ? hash : "all");
  }

  /* ---------- FICHE DESTINATION ---------- */
  function pageDestination() {
    const d = byId(params.get("id")) || DESTINATIONS[0];
    const c = CATEGORIES[d.category];
    const name = t(d.name);
    setMeta(`${name} — ${t(c.label)} | World of Travel`, `${name} : ${t(d.tagline)}. ${T("from")} ${dzd(minPrice(d))}.`);
    const pics = [d.cover, ...d.gallery];
    const related = DESTINATIONS.filter((x) => x.category === d.category && x.id !== d.id).slice(0, 4);
    const cheapest = d.packages.reduce((a, b) => (a.price <= b.price ? a : b));
    const deps = [...new Set(d.packages.map((p) => city(p.departure)))].join(RTL ? "، " : ", ");

    $("#main").innerHTML = `
      <section class="page-hero dest-hero">
        <div class="bg">${img(d.cover, "", 2000, 'fetchpriority="high"').replace('loading="lazy"', "")}</div>
        <div class="container">
          <nav class="breadcrumb" aria-label="breadcrumb"><a href="index.html">${T("home")}</a><span aria-hidden="true">/</span><a href="destinations.html#${d.category}">${t(c.label)}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(name)}</span></nav>
          <span class="eyebrow light">${esc(t(d.country))}</span>
          <h1>${esc(name)}</h1>
          <div class="dest-hero-foot">
            <p class="lead" style="max-width:40ch">${esc(t(d.tagline))}</p>
            <div class="dest-quick">
              <div><small>${T("fromShort")}</small><strong class="num">${dzd(minPrice(d))}</strong></div>
              <div><small>${T("offersCount")}</small><strong>${d.packages.length}</strong></div>
              <div><small>${T("departures")}</small><strong>${esc(deps)}</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container dest-layout">
          <div>
            <span class="eyebrow reveal">${T("aboutDest")}</span>
            <h2 class="h2 reveal" style="margin:18px 0 28px">${esc(t(d.tagline))}</h2>
            <p class="dest-desc reveal">${esc(t(d.description))}</p>
            <ul class="highlights">${d.highlights.map((h, i) => `<li class="reveal" data-delay="${i}">${icon("sparkle")}${esc(t(h))}</li>`).join("")}</ul>
          </div>
          <aside class="side-card reveal" aria-label="${T("estPrice")}">
            <span class="eyebrow light">${T("estPrice")}</span>
            <div class="price"><small>${T("fromPP")}</small><strong class="num">${num(minPrice(d))}<span>${T("currency")}</span></strong></div>
            <hr>
            <div class="stack">
              <div class="info-row">${icon("clock")}<span>${duration(cheapest)}</span></div>
              <div class="info-row">${icon("plane")}<span>${esc(transport(cheapest.transport))} — ${esc(city(cheapest.departure))}</span></div>
              <div class="info-row">${icon("hotel")}<span>${esc(hotel(cheapest.hotel))}</span></div>
              <div class="info-row">${icon("calendar")}<span>${T("nextDep")} : ${fmtDate(cheapest.dates[0])}</span></div>
            </div>
            <a class="btn btn-pink btn-lg btn-block" href="booking.html?dest=${d.id}">${T("bookThis")} ${icon("arrow")}</a>
            <a class="btn btn-wa btn-block" href="${waLink(T("waAboutDest") + name)}" target="_blank" rel="noopener">${icon("whatsapp")} ${T("askWa")}</a>
            <a class="btn btn-ghost-light btn-block" href="tel:${AGENCY.phoneIntl}">${icon("phone")} ${T("bookPhone")}</a>
          </aside>
        </div>
      </section>

      <section class="section-tight">
        <div class="container">
          <div class="section-head"><div class="reveal"><span class="eyebrow">${T("gallery")}</span><h2 class="h2">${esc(name)} <span class="accent">${T("inPictures")}</span></h2></div></div>
          <div class="gallery">${pics.map((tk, i) => `<button type="button" class="reveal-img" data-i="${i}" aria-label="${T("openPhoto")} ${i + 1} ${T("of")} ${pics.length}">${img(tk, `${name} — ${T("photo")} ${i + 1}`, 1280)}</button>`).join("")}</div>
        </div>
      </section>

      <section class="section section-cream" id="packages">
        <div class="container">
          <div class="section-head"><div class="reveal"><span class="eyebrow">${T("pkgEyebrow")}</span><h2 class="h2">${T("pkgTitle")}</h2></div><p class="muted reveal" style="max-width:42ch">${T("pkgNote")}</p></div>
          <div class="offers-grid">${d.packages.map((p) => offerCard(d, p, { includes: true })).join("")}</div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="accom reveal">
            <span class="ic">${icon("bed")}</span>
            <div><span class="eyebrow">${T("accomEyebrow")}</span><h2 class="h3" style="margin:12px 0">${T("accomTitle")}</h2><p class="lead">${esc(t(d.accommodation))}</p></div>
          </div>
        </div>
      </section>

      ${related.length ? `<section class="section-tight"><div class="container">
        <div class="section-head"><div class="reveal"><span class="eyebrow">${T("alsoLike")}</span><h2 class="h2">${T("moreIn")} — ${t(c.label)}</h2></div></div>
        <div class="dest-grid">${related.map(destCard).join("")}</div></div></section>` : ""}

      ${ctaBand()}

      <div class="lightbox" role="dialog" aria-modal="true" aria-label="${T("photoViewer")}">
        <button class="close-btn" type="button" aria-label="${T("close")}">${icon("close")}</button>
        <button class="icon-btn lb-nav lb-prev" type="button" aria-label="${T("prevPhoto")}">${icon("arrowL")}</button>
        <img alt="">
        <button class="icon-btn lb-nav lb-next" type="button" aria-label="${T("nextPhoto")}">${icon("arrow")}</button>
      </div>`;

    const lb = $(".lightbox"), lbImg = $("img", lb);
    let li = 0, opener;
    const show = (i) => { li = (i + pics.length) % pics.length; lbImg.src = imgSrc(pics[li], 1920); lbImg.alt = `${name} — ${T("photo")} ${li + 1}`; };
    $$(".gallery button").forEach((b) => b.addEventListener("click", () => { opener = b; show(+b.dataset.i); lb.classList.add("is-open"); $(".close-btn", lb).focus(); }));
    const closeLb = () => { lb.classList.remove("is-open"); opener && opener.focus(); };
    $(".close-btn", lb).addEventListener("click", closeLb);
    $(".lb-prev", lb).addEventListener("click", () => show(li - 1));
    $(".lb-next", lb).addEventListener("click", () => show(li + 1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLb();
      const back = RTL ? "ArrowRight" : "ArrowLeft", fwd = RTL ? "ArrowLeft" : "ArrowRight";
      if (e.key === back) show(li - 1);
      if (e.key === fwd) show(li + 1);
    });
    lbImg.onerror = () => { lbImg.src = "assets/img/hero-world.webp"; };

    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@type": "TouristTrip", name, inLanguage: L, description: t(d.description), provider: { "@type": "TravelAgency", name: AGENCY.name, telephone: AGENCY.phoneIntl, email: AGENCY.email }, offers: d.packages.map((p) => ({ "@type": "Offer", name: t(p.name), price: p.price, priceCurrency: "DZD" })) });
    document.head.appendChild(ld);
  }

  /* ---------- BLOG ---------- */
  function pageBlog() {
    setMeta(RTL ? "المدونة ودليل السفر | World of Travel" : "Blog & guides de voyage | World of Travel",
      RTL ? "نصائح السفر من World of Travel: قائمة العمرة، جانت، إسطنبول، تأشيرة شنغن من الجزائر." : "Conseils de voyage World of Travel : check-list Omra, Djanet, Istanbul, visa Schengen depuis l'Algérie.");
    $("#main").innerHTML = `
      ${pageHero({ eyebrow: T("blogHeroEyebrow"), title: T("blogHeroTitle"), lead: T("blogHeroLead"), bg: "u:1488646953014-85cb44e25828", crumb: T("navBlog") })}
      <section class="section"><div class="container"><div class="blog-grid">${BLOG.map((p, i) => postCard(p, i === 0)).join("")}</div></div></section>
      ${ctaBand()}`;
  }
  function pageArticle() {
    const p = BLOG.find((b) => b.id === params.get("id")) || BLOG[0];
    setMeta(`${t(p.title)} | World of Travel`, t(p.excerpt));
    const more = BLOG.filter((b) => b.id !== p.id).slice(0, 3);
    $("#main").innerHTML = `
      <section class="page-hero">
        <div class="bg">${img(p.cover, "", 2000)}</div>
        <div class="container">
          <nav class="breadcrumb" aria-label="breadcrumb"><a href="index.html">${T("home")}</a><span aria-hidden="true">/</span><a href="blog.html">${T("navBlog")}</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t(p.category))}</span></nav>
          <span class="eyebrow light">${esc(t(p.category))} · ${fmtDate(p.date)} · ${p.read} ${T("readTime")}</span>
          <h1 class="h1" style="max-width:18ch">${esc(t(p.title))}</h1>
          <p class="lead">${esc(t(p.excerpt))}</p>
        </div>
      </section>
      <section class="section">
        <article class="container article">
          ${p.body.map(([h, x]) => `<h2 class="reveal">${esc(t(h))}</h2><p class="reveal">${esc(t(x))}</p>`).join("")}
          <div class="cta-box reveal">
            <span class="eyebrow light">${T("readyGo")}</span>
            <h2 class="h3" style="color:#fff;margin:0">${T("readyGoT")}</h2>
            <div class="hero-cta"><a class="btn btn-pink" href="booking.html">${T("bookTrip")} ${icon("arrow")}</a><a class="btn btn-wa" href="${waLink(`${T("waHello")} — « ${t(p.title)} »`)}" target="_blank" rel="noopener">${icon("whatsapp")} ${T("askQ")}</a></div>
          </div>
        </article>
      </section>
      <section class="section section-cream"><div class="container">
        <div class="section-head"><div class="reveal"><span class="eyebrow">${T("keepReading")}</span><h2 class="h2">${T("moreGuides")}</h2></div></div>
        <div class="blog-grid">${more.map((b) => postCard(b)).join("")}</div>
      </div></section>`;
  }

  /* ---------- AVIS ---------- */
  function pageReviews() {
    setMeta(RTL ? "آراء الزبائن | World of Travel" : "Avis clients | World of Travel",
      RTL ? "آراء المسافرين الذين حجزوا العمرة وإسطنبول وجانت وتونس مع World of Travel." : "Les avis des voyageurs qui ont réservé Omra, Istanbul, Djanet, Tunisie avec World of Travel.");
    const stored = JSON.parse(localStorage.getItem("wot-reviews") || "[]");
    const all = [...stored, ...REVIEWS];
    const avg = (all.reduce((s, r) => s + r.rating, 0) / all.length).toFixed(1);
    $("#main").innerHTML = `
      ${pageHero({ eyebrow: T("revHeroEyebrow"), title: T("revHeroTitle"), lead: T("revHeroLead"), bg: "u:1436491865332-7a61a109cc05", crumb: T("navReviews") })}
      <section class="section"><div class="container">
        <div class="section-head">
          <div class="rating-summary reveal"><span class="big num">${avg}</span><div>${stars(Math.round(avg))}<span class="muted">${all.length} ${T("basedOn")}</span></div></div>
          <a class="btn btn-pink reveal" href="#write">${T("writeReview")}</a>
        </div>
        <div class="reviews-grid" id="reviews-root">${all.map(reviewCard).join("")}</div>
      </div></section>
      <section class="section section-cream" id="write">
        <div class="container faq-layout">
          <div class="reveal"><span class="eyebrow">${T("yourTurn")}</span><h2 class="h2" style="margin-top:18px">${T("shareExp")}</h2><p class="lead" style="margin-top:18px">${T("shareLead")}</p></div>
          <form class="form-card reveal" id="review-form" novalidate>
            <div class="form-grid">
              ${field({ id: "rv-name", label: T("yourName"), required: true, msg: T("errName"), attrs: 'autocomplete="name"' })}
              ${field({ id: "rv-city", label: T("cityWilaya"), attrs: 'autocomplete="address-level2"' })}
              ${field({ id: "rv-trip", label: T("trip"), tag: "select", required: true, msg: T("errTrip"), full: true, options: `<option value="">${T("selectTrip")}</option>` + DESTINATIONS.map((d) => `<optgroup label="${t(d.name)}">${d.packages.map((p) => `<option>${esc(t(p.name))}</option>`).join("")}</optgroup>`).join("") })}
              <fieldset class="field full" style="border:0;padding:0;margin:0"><legend>${T("yourRating")}</legend><div class="star-input">${[5, 4, 3, 2, 1].map((n) => `<input type="radio" name="rating" id="r${n}" value="${n}" ${n === 5 ? "checked" : ""}><label for="r${n}" aria-label="${n} ${n > 1 ? T("stars") : T("star")}">${icon("star")}</label>`).join("")}</div></fieldset>
              ${field({ id: "rv-text", label: T("yourReview"), tag: "textarea", required: true, msg: T("errText"), full: true })}
              <div class="full"><button class="btn btn-pink btn-lg" type="submit">${T("publish")}</button></div>
            </div>
          </form>
        </div>
      </section>
      ${ctaBand()}`;
    const form = $("#review-form");
    liveValidate(form);
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!validate(form)) return;
      const fd = new FormData(form);
      const r = { name: fd.get("rv-name").trim(), city: fd.get("rv-city").trim() || (RTL ? "الجزائر" : "Algérie"), trip: fd.get("rv-trip"), rating: +fd.get("rating"), text: fd.get("rv-text").trim() };
      stored.unshift(r);
      localStorage.setItem("wot-reviews", JSON.stringify(stored));
      form.reset();
      $("#reviews-root").insertAdjacentHTML("afterbegin", reviewCard(r));
      $("#reviews-root .review").classList.add("is-in");
      showToast(T("thanksReview"));
      $("#reviews-root").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- RÉSERVATION ---------- */
  function pageBooking() {
    setMeta(RTL ? "احجز رحلة | World of Travel" : "Réserver un voyage | World of Travel",
      RTL ? "احجزوا رحلتكم في 5 خطوات أو عبر الهاتف وواتساب 0654 74 42 45." : "Réservez votre voyage en 5 étapes, ou par téléphone / WhatsApp au 0654 74 42 45.");
    const steps = ["s1", "s2", "s3", "s4", "s5"];
    $("#main").innerHTML = `
      ${pageHero({ eyebrow: T("bkEyebrow"), title: T("bkTitle"), lead: T("bkLead"), crumb: T("bookTrip"), extraClass: "compact" })}
      <section class="section-tight" id="booking-top">
        <div class="container booking">
          <div>
            <ol class="stepper" aria-label="${T("progress")}">${steps.map((s, i) => `<li><span>${T("step")} ${i + 1}</span>${T(s)}</li>`).join("")}</ol>
            <form id="booking-form" novalidate>
              <div id="booking-flow">
                <div class="error-summary" id="booking-error" role="alert" tabindex="-1"></div>
                <fieldset class="step" id="step-1"><h2>${T("s1t")}</h2><p>${T("s1p")}</p><div id="dest-choices"></div>
                  <div class="step-actions"><span></span><button class="btn btn-pink btn-lg" type="button" data-next>${T("cont")}</button></div></fieldset>
                <fieldset class="step" id="step-2"><h2>${T("s2t")}</h2><p>${T("s2p")}</p><div class="pkg-list" id="pkg-choices"></div>
                  <div class="step-actions"><button class="btn btn-ghost btn-lg" type="button" data-prev>${T("back")}</button><button class="btn btn-pink btn-lg" type="button" data-next>${T("cont")}</button></div></fieldset>
                <fieldset class="step" id="step-3"><h2>${T("s3t")}</h2><p>${T("s3p")}</p><div class="date-list" id="date-choices"></div>
                  <div class="field" style="margin-top:24px;max-width:340px"><label for="custom-date">${T("orDate")}</label><input type="date" id="custom-date"><span class="hint">${T("orDateHint")}</span></div>
                  <div class="step-actions"><button class="btn btn-ghost btn-lg" type="button" data-prev>${T("back")}</button><button class="btn btn-pink btn-lg" type="button" data-next>${T("cont")}</button></div></fieldset>
                <fieldset class="step" id="step-4"><h2>${T("s4t")}</h2><p>${T("s4p")}</p>
                  <div class="form-grid">
                    <div class="full">${counterHtml("adults", T("adultsL"), T("adultsH"), 1, 2)}</div>
                    ${counterHtml("children", T("childrenL"), T("childrenH"), 0, 0)}
                    ${counterHtml("infants", T("infantsL"), T("infantsH"), 0, 0)}
                    ${field({ id: "p-first", label: T("firstName"), required: true, msg: T("errFirst"), attrs: 'autocomplete="given-name"' })}
                    ${field({ id: "p-last", label: T("lastName"), required: true, msg: T("errLast"), attrs: 'autocomplete="family-name"' })}
                    ${field({ id: "p-phone", label: T("phoneWa"), type: "tel", required: true, msg: T("errPhoneReq"), ph: "06 54 74 42 45", attrs: 'inputmode="tel" autocomplete="tel" dir="ltr"' })}
                    ${field({ id: "p-email", label: T("emailL"), type: "email", ph: "nom@gmail.com", attrs: 'autocomplete="email" data-validate dir="ltr"' })}
                    ${field({ id: "p-wilaya", label: T("wilaya"), ph: T("wilayaPh"), attrs: 'autocomplete="address-level1" list="wilayas"' })}
                    ${contactPref()}
                    ${field({ id: "p-notes", label: T("notes"), tag: "textarea", ph: T("notesPh"), full: true })}
                  </div>
                  <div class="step-actions"><button class="btn btn-ghost btn-lg" type="button" data-prev>${T("back")}</button><button class="btn btn-pink btn-lg" type="button" data-next>${T("review")}</button></div></fieldset>
                <fieldset class="step" id="step-5"><h2>${T("s5t")}</h2><p>${T("s5p")}</p><div id="review-box"></div>
                  <div class="field" style="margin-top:24px"><label class="check-row"><input type="checkbox" id="p-terms"> ${T("terms")}</label><span class="error">${T("termsErr")}</span></div>
                  <div class="step-actions"><button class="btn btn-ghost btn-lg" type="button" data-prev>${T("back")}</button><button class="btn btn-pink btn-lg" type="submit" id="submit-btn">${T("submitBk")}</button></div></fieldset>
              </div>
              <div id="booking-done" hidden></div>
            </form>
          </div>
          <aside class="summary" aria-label="${T("yourTrip")}">
            <div class="summary-media" id="sum-media"></div>
            <div class="summary-body">
              <span class="eyebrow light">${T("yourTrip")}</span>
              <h2 class="h3" id="sum-title" style="color:#fff">${T("yourTrip")}</h2>
              <dl id="sum-dl"></dl>
              <div class="total"><span>${T("estTotal")}</span><strong class="num" id="sum-total">—</strong></div>
              <p class="note">${T("summaryNote")}</p>
            </div>
            <div class="summary-help">
              <strong>${T("byPhone")}</strong>
              <a class="btn btn-wa btn-block" href="${waLink(T("waBook"))}" target="_blank" rel="noopener">${icon("whatsapp")} <span dir="ltr">${AGENCY.phone}</span></a>
              <a class="btn btn-ghost-light btn-block" href="tel:${AGENCY.phoneIntl}">${icon("phone")} ${T("callAgency")}</a>
            </div>
          </aside>
        </div>
      </section>
      ${wilayaList()}`;

    const state = {
      dest: params.get("dest") || "",
      pkg: params.has("pkg") ? +params.get("pkg") : null,
      date: "", month: params.get("month") || "",
      adults: Math.max(1, Math.min(9, +params.get("adults") || 2)), children: 0, infants: 0
    };
    if (!byId(state.dest)) state.dest = "";
    if (state.dest && state.pkg !== null && !byId(state.dest).packages[state.pkg]) state.pkg = null;
    let step = 1;
    const stepEls = $$(".step"), stepLis = $$(".stepper li"), errBox = $("#booking-error");

    $("#dest-choices").innerHTML = Object.entries(CATEGORIES).map(([k, c]) => `
      <p class="choice-group-title">${t(c.label)}</p>
      <div class="choice-grid">${DESTINATIONS.filter((d) => d.category === k).map((d) => `
        <label class="choice"><input type="radio" name="dest" value="${d.id}" ${state.dest === d.id ? "checked" : ""}>
          <span class="card">${img(d.cover, "", 500)}<span><strong>${esc(t(d.name))}</strong><small class="num">${T("fromShort")} ${dzd(minPrice(d))}</small></span></span>
          <span class="check">${icon("check")}</span></label>`).join("")}</div>`).join("");
    $("#dest-choices").addEventListener("change", (e) => {
      if (e.target.name === "dest") { state.dest = e.target.value; state.pkg = null; state.date = ""; updateSummary(); }
    });

    function renderPackages() {
      const d = byId(state.dest);
      if (d.packages.length === 1 && state.pkg === null) state.pkg = 0;
      $("#pkg-choices").innerHTML = d.packages.map((p, i) => `
        <label class="choice"><input type="radio" name="pkg" value="${i}" ${state.pkg === i ? "checked" : ""}>
          <span class="card">
            <span><strong style="font-size:18px">${esc(t(p.name))}</strong>
              <span class="meta"><span>${icon("clock")}${duration(p)}</span><span>${icon("plane")}${esc(transport(p.transport))} · ${esc(city(p.departure))}</span><span>${icon("hotel")}${esc(hotel(p.hotel))}</span></span>
              <ul class="includes" style="margin-top:10px">${p.includes.map((x) => `<li>${esc(t(x))}</li>`).join("")}</ul>
            </span>
            <span class="price"><small>${T("perPerson")}</small><strong class="num">${num(p.price)}<span>${T("currency")}</span></strong><br><span class="pill ${availClass(p.availability)}" style="margin-top:8px">${esc(avail(p.availability))}</span></span>
          </span>
          <span class="check">${icon("check")}</span></label>`).join("");
    }
    $("#pkg-choices").addEventListener("change", (e) => { if (e.target.name === "pkg") { state.pkg = +e.target.value; state.date = ""; updateSummary(); } });

    function renderDates() {
      const p = byId(state.dest).packages[state.pkg];
      const dates = p.dates.filter((x) => x >= today());
      if (state.month && !state.date) { const m = dates.find((x) => x.startsWith(state.month)); if (m) state.date = m; }
      $("#date-choices").innerHTML = dates.length ? dates.map((x) => {
        const dt = new Date(x + "T12:00:00");
        return `<label class="choice"><input type="radio" name="date" value="${x}" ${state.date === x ? "checked" : ""}>
          <span class="card"><small>${dt.toLocaleDateString(LOCALE, { weekday: "long" })}</small><strong>${dt.toLocaleDateString(LOCALE, { day: "numeric", month: "short" })}</strong><small>${dt.getFullYear()}</small></span>
          <span class="check">${icon("check")}</span></label>`;
      }).join("") : `<div class="empty"><strong>${T("noDates")}</strong><span class="muted">${T("noDatesHint")}</span></div>`;
      const custom = $("#custom-date");
      custom.min = today();
      custom.value = dates.includes(state.date) ? "" : state.date;
    }
    $("#date-choices").addEventListener("change", (e) => { if (e.target.name === "date") { state.date = e.target.value; $("#custom-date").value = ""; updateSummary(); } });
    $("#custom-date").addEventListener("change", (e) => {
      if (e.target.value) { state.date = e.target.value; $$("#date-choices input").forEach((i) => (i.checked = false)); updateSummary(); }
    });
    bindCounters($("#step-4"), state, updateSummary);

    function total() {
      const d = byId(state.dest); if (!d || state.pkg === null) return 0;
      const pr = d.packages[state.pkg].price;
      return pr * state.adults + Math.round(pr * 0.75) * state.children + Math.round(pr * 0.1) * state.infants;
    }
    function updateSummary() {
      const d = byId(state.dest);
      const p = d && state.pkg !== null ? d.packages[state.pkg] : null;
      $("#sum-media").innerHTML = d ? img(d.cover, "", 800) : `<img src="assets/img/hero-world.webp" alt="">`;
      $("#sum-title").textContent = d ? t(d.name) : T("yourTrip");
      $("#sum-dl").innerHTML = [
        [T("fDestination"), d ? t(d.name) : "—"],
        [T("package"), p ? t(p.name) : "—"],
        [T("fDuration"), p ? duration(p) : "—"],
        [T("fDeparture"), p ? `${city(p.departure)} · ${transport(p.transport)}` : "—"],
        [T("fHotel"), p ? hotel(p.hotel) : "—"],
        [T("date"), state.date ? fmtDate(state.date) : "—"],
        [T("travellers"), paxText(state.adults, state.children, state.infants)]
      ].map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("");
      $("#sum-total").textContent = total() ? dzd(total()) : "—";
    }

    function goTo(n, scroll = true) {
      step = n;
      stepEls.forEach((s, i) => s.classList.toggle("is-active", i === n - 1));
      stepLis.forEach((li, i) => {
        li.classList.toggle("is-done", i < n - 1);
        li.classList.toggle("is-current", i === n - 1);
        if (i === n - 1) li.setAttribute("aria-current", "step"); else li.removeAttribute("aria-current");
      });
      errBox.classList.remove("is-visible");
      if (n === 2) renderPackages();
      if (n === 3) renderDates();
      if (n === 5) renderReview();
      updateSummary();
      if (!scroll) return;
      const h = $(".step.is-active h2");
      h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true });
      window.scrollTo({ top: $("#booking-top").offsetTop - 100, behavior: reduceMotion ? "auto" : "smooth" });
    }
    function stepError(msg) { errBox.textContent = msg; errBox.classList.add("is-visible"); errBox.focus(); }
    function canLeave(n) {
      if (n === 1 && !state.dest) return stepError(T("errDest")), false;
      if (n === 2 && state.pkg === null) return stepError(T("errPkg")), false;
      if (n === 3 && !state.date) return stepError(T("errDate")), false;
      if (n === 4 && !validate($("#step-4"))) return stepError(T("fixFields")), false;
      return true;
    }
    $$("[data-next]").forEach((b) => b.addEventListener("click", () => { if (canLeave(step)) goTo(step + 1); }));
    $$("[data-prev]").forEach((b) => b.addEventListener("click", () => goTo(step - 1)));
    liveValidate($("#step-4"));

    function passenger() {
      const f = (id) => $("#" + id).value.trim();
      return { firstName: f("p-first"), lastName: f("p-last"), phone: f("p-phone"), email: f("p-email"), wilaya: f("p-wilaya"), contactBy: ($("input[name=contact]:checked") || {}).value || "whatsapp", notes: f("p-notes") };
    }
    function renderReview() {
      const d = byId(state.dest), p = d.packages[state.pkg], pa = passenger();
      $("#review-box").innerHTML = `
        <dl class="offer-facts">
          <div>${icon("pin")}<span><dt>${T("fDestination")}</dt><dd>${esc(t(d.name))}</dd></span></div>
          <div>${icon("tag")}<span><dt>${T("package")}</dt><dd>${esc(t(p.name))}</dd></span></div>
          <div>${icon("calendar")}<span><dt>${T("date")}</dt><dd>${fmtDate(state.date)}</dd></span></div>
          <div>${icon("plane")}<span><dt>${T("fDeparture")}</dt><dd>${esc(city(p.departure))} · ${esc(transport(p.transport))}</dd></span></div>
          <div>${icon("users")}<span><dt>${T("leadPax")}</dt><dd>${esc(pa.firstName)} ${esc(pa.lastName)}</dd></span></div>
          <div>${icon("phone")}<span><dt>${T("contact")}</dt><dd><span dir="ltr">${esc(pa.phone)}</span> (${esc(contactLabel(pa.contactBy))})</dd></span></div>
        </dl>`;
    }

    $("#booking-form").addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!$("#p-terms").checked) { $("#p-terms").closest(".field").classList.add("has-error"); return stepError(T("termsErr")); }
      const btn = $("#submit-btn");
      btn.disabled = true; btn.textContent = T("sending");
      const d = byId(state.dest), p = d.packages[state.pkg], pa = passenger();
      const ref = newRef("WOT");
      const rec = {
        type: "booking", ref,
        name: `${pa.firstName} ${pa.lastName}`, phone: pa.phone, email: pa.email, wilaya: pa.wilaya, contactBy: pa.contactBy, notes: pa.notes,
        destination: t(d.name), destinationId: d.id, package: t(p.name), duration: duration(p), departureCity: city(p.departure), transport: transport(p.transport), hotel: hotel(p.hotel),
        date: state.date, adults: state.adults, children: state.children, infants: state.infants, estimatedTotal: total()
      };
      await Store.add(rec);
      const msg = [
        `${RTL ? "السلام عليكم World of Travel" : "Salam World of Travel"} 👋`,
        `${RTL ? "طلب حجز جديد" : "Nouvelle demande de réservation"} : *${ref}*`,
        `${T("fDestination")} : ${rec.destination}`,
        `${T("package")} : ${rec.package} (${rec.duration})`,
        `${T("fDeparture")} : ${rec.departureCity} — ${fmtDate(state.date)}`,
        `${T("travellers")} : ${paxText(state.adults, state.children, state.infants)}`,
        `${T("estTotal")} : ${dzd(total())}`,
        `${T("leadPax")} : ${rec.name}`,
        `${T("phoneWa")} : ${pa.phone}${pa.email ? " · " + pa.email : ""}`,
        pa.wilaya ? `${T("wilaya")} : ${pa.wilaya}` : "",
        pa.notes ? `${T("notes")} : ${pa.notes}` : ""
      ].filter(Boolean).join("\n");
      $("#booking-flow").hidden = true;
      $(".stepper").hidden = true;
      const done = $("#booking-done");
      done.hidden = false;
      done.innerHTML = confirmationHtml({ ref, name: pa.firstName, contactBy: contactLabel(pa.contactBy), msg });
      $("h2", done).focus();
      window.scrollTo({ top: $("#booking-top").offsetTop - 100, behavior: reduceMotion ? "auto" : "smooth" });
    });
    $("#p-terms").addEventListener("change", (e) => e.target.closest(".field").classList.remove("has-error"));

    if (state.dest && state.pkg !== null) goTo(3, false);
    else if (state.dest) goTo(2, false);
    else goTo(1, false);
  }

  function contactLabel(k) { return { whatsapp: T("cWa"), call: T("cCall"), email: T("cEmail") }[k] || k; }
  function contactPref() {
    return `<fieldset class="field" style="border:0;padding:0;margin:0"><legend>${T("prefContact")}</legend>
      <div class="filters" style="margin-top:6px">
        ${[["whatsapp", "cWa"], ["call", "cCall"], ["email", "cEmail"]].map(([v, k], i) => `<label class="filter chip-radio"><input type="radio" name="contact" value="${v}" ${i === 0 ? "checked" : ""}> ${T(k)}</label>`).join("")}
      </div></fieldset>`;
  }
  const WILAYAS = "Adrar|أدرار,Chlef|الشلف,Laghouat|الأغواط,Oum El Bouaghi|أم البواقي,Batna|باتنة,Béjaïa|بجاية,Biskra|بسكرة,Béchar|بشار,Blida|البليدة,Bouira|البويرة,Tamanrasset|تمنراست,Tébessa|تبسة,Tlemcen|تلمسان,Tiaret|تيارت,Tizi Ouzou|تيزي وزو,Alger|الجزائر,Djelfa|الجلفة,Jijel|جيجل,Sétif|سطيف,Saïda|سعيدة,Skikda|سكيكدة,Sidi Bel Abbès|سيدي بلعباس,Annaba|عنابة,Guelma|قالمة,Constantine|قسنطينة,Médéa|المدية,Mostaganem|مستغانم,M'Sila|المسيلة,Mascara|معسكر,Ouargla|ورقلة,Oran|وهران,El Bayadh|البيض,Illizi|إليزي,Bordj Bou Arréridj|برج بوعريريج,Boumerdès|بومرداس,El Tarf|الطارف,Tindouf|تندوف,Tissemsilt|تيسمسيلت,El Oued|الوادي,Khenchela|خنشلة,Souk Ahras|سوق أهراس,Tipaza|تيبازة,Mila|ميلة,Aïn Defla|عين الدفلى,Naâma|النعامة,Aïn Témouchent|عين تموشنت,Ghardaïa|غرداية,Relizane|غليزان,Timimoun|تيميمون,Bordj Badji Mokhtar|برج باجي مختار,Ouled Djellal|أولاد جلال,Béni Abbès|بني عباس,In Salah|عين صالح,In Guezzam|عين قزام,Touggourt|تقرت,Djanet|جانت,El M'Ghair|المغير,El Meniaa|المنيعة".split(",");
  function wilayaList() { return `<datalist id="wilayas">${WILAYAS.map((w) => `<option value="${esc(t(w))}">`).join("")}</datalist>`; }

  /* ---------- VOYAGE SUR MESURE ---------- */
  function pageCustom() {
    setMeta(RTL ? "رحلة حسب الطلب — خططوا لرحلتكم | World of Travel" : "Voyage sur mesure — Planifiez votre voyage | World of Travel",
      RTL ? "عائلات، أصدقاء، مدارس، مؤسسات: اطلبوا رحلة مخصصة بالكامل من World of Travel." : "Familles, amis, écoles, entreprises : demandez un voyage entièrement personnalisé organisé par World of Travel.");
    const countries = ["Algérie|الجزائر", "Turquie|تركيا", "Tunisie|تونس", "Égypte|مصر", "Arabie saoudite|السعودية", "Émirats arabes unis|الإمارات", "Qatar|قطر", "Jordanie|الأردن", "France|فرنسا", "Espagne|إسبانيا", "Italie|إيطاليا", "Malaisie|ماليزيا", "Indonésie|إندونيسيا", "Thaïlande|تايلاند", "Maldives|المالديف", "Azerbaïdjan|أذربيجان", "Russie|روسيا", "Chine|الصين", "Zanzibar (Tanzanie)|زنجبار (تنزانيا)", "Maroc|المغرب"];
    const budgets = [["", T("budgetAny")], ["<100000", RTL ? "أقل من 100 000 دج" : "Moins de 100 000 DA"], ["100000-200000", "100 000 – 200 000 " + T("currency")], ["200000-350000", "200 000 – 350 000 " + T("currency")], ["350000-500000", "350 000 – 500 000 " + T("currency")], [">500000", RTL ? "أكثر من 500 000 دج" : "Plus de 500 000 DA"]];
    const hotels = [["", T("hotelAny")], ["3", t(HOTELS["3"])], ["4", t(HOTELS["4"])], ["5", t(HOTELS["5"])], ["apartment", RTL ? "شقة / إقامة" : "Appartement / résidence"]];
    $("#main").innerHTML = `
      ${pageHero({ eyebrow: T("ctEyebrow"), title: T("ctTitle"), lead: T("ctLead"), bg: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/1920px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg", crumb: T("navCustom"), extraClass: "compact" })}
      <section class="section-tight" id="custom-top">
        <div class="container booking">
          <div>
            <form class="form-card" id="custom-form" novalidate>
              <div class="error-summary" id="custom-error" role="alert" tabindex="-1"></div>
              <h2 class="h3" style="color:var(--navy);margin-bottom:6px">${T("ctFormTitle")}</h2>
              <p class="muted" style="margin-bottom:8px"><span class="req">*</span> ${T("reqNote")}</p>

              <fieldset class="form-section"><legend>${icon("pin")} ${T("ctSecWhere")}</legend>
                <div class="form-grid">
                  ${field({ id: "ct-country", label: T("country"), required: true, msg: T("errCountry"), ph: T("countryPh"), attrs: 'list="countries" autocomplete="off"' })}
                  ${field({ id: "ct-city", label: T("city"), required: true, msg: T("errCity"), ph: T("cityPh") })}
                  ${field({ id: "ct-from", label: T("depCity"), required: true, msg: T("errDepCity"), ph: T("depCityPh"), attrs: 'list="wilayas" autocomplete="off"', full: true })}
                  ${field({ id: "ct-dep", label: T("depDate"), type: "date", required: true, msg: T("errDepDate"), attrs: `min="${today()}" data-future="1"` })}
                  ${field({ id: "ct-ret", label: T("retDate"), type: "date", required: true, msg: T("errRetDate"), attrs: `min="${today()}" data-future="1"` })}
                  <div class="field full"><label class="check-row"><input type="checkbox" id="ct-flex"> ${T("flexible")}</label></div>
                </div>
              </fieldset>

              <fieldset class="form-section"><legend>${icon("users")} ${T("ctSecWho")}</legend>
                <div class="form-grid">
                  <div class="full">${counterHtml("adults", T("adultsL"), T("adultsH"), 1, 2).replace('data-min="1"', 'data-min="1" data-max="200"')}</div>
                  ${counterHtml("children", T("childrenL"), "2–11", 0, 0).replace('data-min="0"', 'data-min="0" data-max="200"')}
                  ${counterHtml("infants", T("infantsL"), RTL ? "أقل من سنتين" : "Moins de 2 ans", 0, 0).replace('data-min="0"', 'data-min="0" data-max="50"')}
                  <p class="full pax-total">${T("participants")} : <strong id="ct-total">2</strong></p>
                  <fieldset class="field full" id="ct-type-field" style="border:0;padding:0;margin:0" data-msg="${esc(T("errType"))}">
                    <legend>${T("tripType")} <span class="req" aria-hidden="true">*</span></legend>
                    <div class="filters" style="margin-top:6px" role="radiogroup">${Object.entries(TRIP_TYPES).map(([k, v]) => `<label class="filter chip-radio"><input type="radio" name="ct-type" value="${k}"> ${t(v)}</label>`).join("")}</div>
                    <span class="error" id="ct-type-err"></span>
                  </fieldset>
                  ${field({ id: "ct-org", label: T("orgName"), full: true })}
                </div>
              </fieldset>

              <fieldset class="form-section"><legend>${icon("sparkle")} ${T("ctSecPrefs")}</legend>
                <div class="form-grid">
                  ${field({ id: "ct-budget", label: T("budget"), tag: "select", options: budgets.map(([v, l]) => `<option value="${v}">${l}</option>`).join("") })}
                  ${field({ id: "ct-hotel", label: T("hotelCat"), tag: "select", options: hotels.map(([v, l]) => `<option value="${v}">${l}</option>`).join("") })}
                  <fieldset class="field full" style="border:0;padding:0;margin:0"><legend>${T("services")}</legend>
                    <div class="filters" style="margin-top:6px">${Object.entries(SERVICES).map(([k, v]) => `<label class="filter chip-radio"><input type="checkbox" name="ct-services" value="${k}" ${["flight", "hotel"].includes(k) ? "checked" : ""}> ${t(v)}</label>`).join("")}</div>
                  </fieldset>
                  ${field({ id: "ct-notes", label: T("notes"), tag: "textarea", ph: T("ctNotesPh"), full: true })}
                </div>
              </fieldset>

              <fieldset class="form-section"><legend>${icon("phone")} ${T("ctSecContact")}</legend>
                <div class="form-grid">
                  ${field({ id: "ct-name", label: T("fullName"), required: true, msg: T("errFullName"), attrs: 'autocomplete="name"', full: true })}
                  ${field({ id: "ct-phone", label: T("phoneWa"), type: "tel", required: true, msg: T("errPhoneReq"), ph: "06 54 74 42 45", attrs: 'inputmode="tel" autocomplete="tel" dir="ltr"' })}
                  ${field({ id: "ct-email", label: T("emailL"), type: "email", ph: "nom@gmail.com", attrs: 'autocomplete="email" data-validate dir="ltr"' })}
                  ${contactPref()}
                </div>
              </fieldset>

              <button class="btn btn-pink btn-lg btn-block" type="submit" id="ct-submit">${T("ctSubmit")} ${icon("arrow")}</button>
            </form>
            <div id="custom-done" hidden></div>
          </div>

          <aside class="summary" aria-label="${T("ctAside")}">
            <div class="summary-media">${img("https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/Bosphorus_Bridge_%281973%29_in_Istanbul.jpg/1920px-Bosphorus_Bridge_%281973%29_in_Istanbul.jpg", "", 960)}</div>
            <div class="summary-body">
              <span class="eyebrow light">${T("custom")}</span>
              <h2 class="h3" style="color:#fff">${T("ctAside")}</h2>
              <ol class="mini-steps">${["ctA1", "ctA2", "ctA3", "ctA4"].map((k, i) => `<li><b>${i + 1}</b>${T(k)}</li>`).join("")}</ol>
            </div>
            <div class="summary-help">
              <strong>${T("byPhone")}</strong>
              <a class="btn btn-wa btn-block" href="${waLink(T("waHello"))}" target="_blank" rel="noopener">${icon("whatsapp")} <span dir="ltr">${AGENCY.phone}</span></a>
              <a class="btn btn-ghost-light btn-block" href="tel:${AGENCY.phoneIntl}">${icon("phone")} ${T("callAgency")}</a>
            </div>
          </aside>
        </div>
      </section>
      <datalist id="countries">${countries.map((c) => `<option value="${esc(t(c))}">`).join("")}</datalist>
      ${wilayaList()}`;

    const form = $("#custom-form"), errBox = $("#custom-error");
    const pax = { adults: 2, children: 0, infants: 0 };
    const totalPax = () => pax.adults + pax.children + pax.infants;
    bindCounters(form, pax, () => { $("#ct-total").textContent = totalPax(); });
    liveValidate(form);
    const dep = $("#ct-dep"), ret = $("#ct-ret");
    dep.addEventListener("change", () => { ret.min = dep.value || today(); });
    form.addEventListener("change", (e) => {
      if (e.target.name === "ct-type") { const f = $("#ct-type-field"); f.classList.remove("has-error"); $("#ct-type-err").textContent = ""; }
    });

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      errBox.classList.remove("is-visible");
      let ok = validate(form);
      if (ok && ret.value && dep.value && ret.value <= dep.value) { setError(ret, T("errRetBefore")); ret.focus(); ok = false; }
      const type = ($("input[name=ct-type]:checked", form) || {}).value;
      if (!type) {
        const f = $("#ct-type-field"); f.classList.add("has-error"); $("#ct-type-err").textContent = T("errType");
        if (ok) { $("input[name=ct-type]", form).focus(); ok = false; }
      }
      if (!ok) { errBox.textContent = T("fixFields"); errBox.classList.add("is-visible"); return; }

      const btn = $("#ct-submit");
      btn.disabled = true; btn.textContent = T("sending");
      const v = (id) => $("#" + id).value.trim();
      const services = $$("input[name=ct-services]:checked", form).map((i) => i.value);
      const contactBy = ($("input[name=contact]:checked", form) || {}).value || "whatsapp";
      const ref = newRef("WOT-SM");
      const rec = {
        type: "custom", ref,
        name: v("ct-name"), phone: v("ct-phone"), email: v("ct-email"), contactBy, organization: v("ct-org"),
        destination: `${v("ct-city")}${SEP}${v("ct-country")}`, country: v("ct-country"), city: v("ct-city"), departureCity: v("ct-from"),
        date: dep.value, returnDate: ret.value, flexible: $("#ct-flex").checked,
        adults: pax.adults, children: pax.children, infants: pax.infants, participants: totalPax(),
        tripType: type, budget: v("ct-budget"), hotel: v("ct-hotel"), services, notes: v("ct-notes")
      };
      await Store.add(rec);
      const msg = [
        `${RTL ? "السلام عليكم World of Travel" : "Salam World of Travel"} 👋`,
        `${RTL ? "طلب رحلة حسب الطلب" : "Demande de voyage sur mesure"} : *${ref}*`,
        `${T("fDestination")} : ${rec.destination}`,
        `${T("depCity")} : ${rec.departureCity}`,
        `${T("period")} : ${fmtDate(rec.date)} → ${fmtDate(rec.returnDate)}${rec.flexible ? (RTL ? " (مرنة)" : " (flexible)") : ""}`,
        `${T("participants")} : ${rec.participants} (${paxText(pax.adults, pax.children, pax.infants)})`,
        `${T("tripType")} : ${t(TRIP_TYPES[type])}${rec.organization ? " — " + rec.organization : ""}`,
        rec.budget ? `${T("budget")} : ${$("#ct-budget").selectedOptions[0].textContent}` : "",
        rec.hotel ? `${T("hotelCat")} : ${$("#ct-hotel").selectedOptions[0].textContent}` : "",
        services.length ? `${T("services")} : ${services.map((s) => t(SERVICES[s])).join(SEP)}` : "",
        `${T("fullName")} : ${rec.name}`,
        `${T("phoneWa")} : ${rec.phone}${rec.email ? " · " + rec.email : ""}`,
        rec.notes ? `${T("notes")} : ${rec.notes}` : ""
      ].filter(Boolean).join("\n");
      form.hidden = true;
      const done = $("#custom-done");
      done.hidden = false;
      done.innerHTML = confirmationHtml({ ref, name: rec.name.split(" ")[0], contactBy: contactLabel(contactBy), msg, titleKey: "ctDone", leadKey: "ctDoneP" });
      $("h2", done).focus();
      window.scrollTo({ top: $("#custom-top").offsetTop - 100, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }

  /* ---------- TABLEAU DE BORD (agence) ---------- */
  function pageAdmin() {
    setMeta(`${T("adminTitle")} | World of Travel`);
    const STATUSES = ["new", "contacted", "quoted", "confirmed", "cancelled"];
    const stLabel = (s) => T("st" + s[0].toUpperCase() + s.slice(1));
    let pass = sessionStorage.getItem("wot-admin") || "";
    let records = [], tab = "all", statusFilter = "", query = "";
    const main = $("#main");

    function loginView(error) {
      main.innerHTML = `
        <section class="admin-login">
          <form class="form-card" id="login-form" novalidate>
            <img src="assets/img/logo.jpg" alt="World of Travel" width="88" height="88" class="admin-logo">
            <h1 class="h3" style="color:var(--navy)">${T("adminLogin")}</h1>
            ${field({ id: "adm-code", label: T("adminCode"), type: "password", required: true, attrs: 'autocomplete="current-password"' })}
            ${error ? `<p class="error-summary is-visible" role="alert">${error}</p>` : ""}
            <button class="btn btn-pink btn-lg btn-block" type="submit">${icon("lock")} ${T("adminEnter")}</button>
            ${Store.remote ? "" : `<p class="muted admin-note">${T("adminDemo")}</p>`}
          </form>
        </section>`;
      $("#adm-code").focus();
      $("#login-form").addEventListener("submit", async (e) => {
        e.preventDefault();
        const code = $("#adm-code").value;
        if (!code) return validate($("#login-form"));
        if (!Store.remote) {
          if (code !== AGENCY.adminDemoCode) return loginView(T("adminWrong"));
          pass = code; sessionStorage.setItem("wot-admin", code); return load();
        }
        pass = code;
        try { records = await Store.list(pass); sessionStorage.setItem("wot-admin", code); dashboard(); }
        catch (err) { pass = ""; loginView(err.status === 401 ? T("adminWrong") : T("loadError")); }
      });
    }

    async function load() {
      try { records = await Store.list(pass); dashboard(); }
      catch (err) {
        if (err.status === 401) { sessionStorage.removeItem("wot-admin"); return loginView(T("adminWrong")); }
        main.innerHTML = `<section class="admin"><div class="container"><div class="empty"><strong>${T("loadError")}</strong><button class="btn btn-pink" id="retry">${T("retry")}</button></div></div></section>`;
        $("#retry").addEventListener("click", load);
      }
    }

    function filtered() {
      const q = query.toLowerCase();
      return records
        .filter((r) => tab === "all" || r.type === tab)
        .filter((r) => !statusFilter || r.status === statusFilter)
        .filter((r) => !q || [r.ref, r.name, r.phone, r.email, r.destination, r.departureCity].join(" ").toLowerCase().includes(q))
        .sort((a, b) => String(b.createdAt).localeCompare(String(a.createdAt)));
    }

    function row(r) {
      const when = new Date(r.createdAt).toLocaleString(LOCALE, { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
      const pax = r.participants || (r.adults || 0) + (r.children || 0) + (r.infants || 0);
      return `<tr data-id="${esc(r.id)}" tabindex="0">
        <td><span class="badge badge-${r.type}">${r.type === "custom" ? T("typeCustom") : T("typeBooking")}</span><div class="ref" dir="ltr">${esc(r.ref)}</div></td>
        <td><strong>${esc(r.name)}</strong><div class="muted" dir="ltr">${esc(r.phone)}</div></td>
        <td>${esc(r.destination)}<div class="muted">${r.type === "custom" ? esc(t(TRIP_TYPES[r.tripType] || "")) : esc(r.package || "")}</div></td>
        <td>${fmtDate(r.date, { day: "numeric", month: "short", year: "numeric" })}${r.returnDate ? `<div class="muted">→ ${fmtDate(r.returnDate, { day: "numeric", month: "short" })}</div>` : ""}</td>
        <td class="num">${pax}</td>
        <td><span class="status status-${r.status}">${stLabel(r.status)}</span></td>
        <td class="muted">${when}</td>
      </tr>`;
    }

    function dashboard() {
      const count = (f) => records.filter(f).length;
      main.innerHTML = `
        <section class="admin">
          <div class="container">
            <div class="admin-head">
              <div><span class="eyebrow">World of Travel</span><h1 class="h2" style="color:var(--navy);margin-top:10px">${T("adminTitle")}</h1><p class="muted">${T("adminSub")}</p></div>
              <div class="admin-actions">
                <button class="btn btn-ghost" id="adm-refresh" type="button">${icon("refresh")} ${T("refresh")}</button>
                <button class="btn btn-ghost" id="adm-export" type="button">${icon("download")} ${T("exportCsv")}</button>
                <button class="btn btn-ghost" id="adm-logout" type="button">${T("logout")}</button>
              </div>
            </div>
            ${Store.remote ? "" : `<p class="admin-banner">${T("adminDemo")}</p>`}
            <div class="kpis">
              <div class="kpi"><span>${T("kTotal")}</span><strong>${records.length}</strong></div>
              <div class="kpi kpi-new"><span>${T("kNew")}</span><strong>${count((r) => r.status === "new")}</strong></div>
              <div class="kpi"><span>${T("kBookings")}</span><strong>${count((r) => r.type === "booking")}</strong></div>
              <div class="kpi"><span>${T("kCustom")}</span><strong>${count((r) => r.type === "custom")}</strong></div>
            </div>
            <div class="admin-toolbar">
              <div class="filters" role="tablist">
                ${[["all", "tabAll"], ["booking", "tabBookings"], ["custom", "tabCustom"]].map(([k, l]) => `<button class="filter" type="button" role="tab" data-tab="${k}" aria-selected="${tab === k}" aria-pressed="${tab === k}">${T(l)}</button>`).join("")}
              </div>
              <div class="admin-search">
                <label class="sr-only" for="adm-status">${T("status")}</label>
                <select id="adm-status"><option value="">${T("allStatus")}</option>${STATUSES.map((s) => `<option value="${s}" ${statusFilter === s ? "selected" : ""}>${stLabel(s)}</option>`).join("")}</select>
                <label class="sr-only" for="adm-q">${T("search")}</label>
                <div class="search-input">${icon("search")}<input id="adm-q" type="search" placeholder="${T("search")}" value="${esc(query)}"></div>
              </div>
            </div>
            <div id="adm-list"></div>
          </div>
        </section>
        <div class="drawer-backdrop" hidden></div>
        <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="drawer-title" hidden></aside>`;
      renderList();
      $$("[data-tab]").forEach((b) => b.addEventListener("click", () => { tab = b.dataset.tab; dashboard(); }));
      $("#adm-status").addEventListener("change", (e) => { statusFilter = e.target.value; renderList(); });
      $("#adm-q").addEventListener("input", (e) => { query = e.target.value; renderList(); });
      $("#adm-refresh").addEventListener("click", load);
      $("#adm-export").addEventListener("click", exportCsv);
      $("#adm-logout").addEventListener("click", () => { sessionStorage.removeItem("wot-admin"); pass = ""; loginView(); });
    }

    function renderList() {
      const list = filtered();
      const box = $("#adm-list");
      if (!list.length) {
        box.innerHTML = `<div class="empty"><strong>${T("noRequests")}</strong><span class="muted">${T("noRequestsHint")}</span><a class="btn btn-ghost" href="custom-trip.html">${T("navCustom")}</a></div>`;
        return;
      }
      box.innerHTML = `<div class="table-wrap"><table class="admin-table">
        <thead><tr><th>${T("type")}</th><th>${T("contact")}</th><th>${T("fDestination")}</th><th>${T("date")}</th><th>${T("travellers")}</th><th>${T("status")}</th><th>${T("received_on")}</th></tr></thead>
        <tbody>${list.map(row).join("")}</tbody></table></div>`;
      $$("tbody tr", box).forEach((tr) => {
        tr.addEventListener("click", () => openDrawer(tr.dataset.id, tr));
        tr.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openDrawer(tr.dataset.id, tr); } });
      });
    }

    function openDrawer(id, opener) {
      const r = records.find((x) => x.id === id); if (!r) return;
      const drawer = $(".drawer"), backdrop = $(".drawer-backdrop");
      const rows = r.type === "custom" ? [
        [T("fDestination"), r.destination], [T("depCity"), r.departureCity],
        [T("period"), `${fmtDate(r.date)} → ${fmtDate(r.returnDate)}${r.flexible ? (RTL ? " (مرنة)" : " (flexible)") : ""}`],
        [T("participants"), `${r.participants} — ${paxText(r.adults || 0, r.children || 0, r.infants || 0)}`],
        [T("tripType"), t(TRIP_TYPES[r.tripType] || r.tripType)], [T("orgName"), r.organization],
        [T("budget"), r.budget], [T("hotelCat"), r.hotel], [T("services"), (r.services || []).map((s) => t(SERVICES[s] || s)).join(SEP)]
      ] : [
        [T("fDestination"), r.destination], [T("package"), `${r.package} — ${r.duration}`], [T("fDeparture"), `${r.departureCity} · ${r.transport}`],
        [T("fHotel"), r.hotel], [T("date"), fmtDate(r.date)], [T("travellers"), paxText(r.adults || 1, r.children || 0, r.infants || 0)],
        [T("estTotal"), r.estimatedTotal ? dzd(r.estimatedTotal) : ""], [T("wilaya"), r.wilaya]
      ];
      const contactRows = [[T("fullName"), r.name], [T("phoneWa"), r.phone], [T("emailL"), r.email], [T("prefContact"), contactLabel(r.contactBy)], [T("notes"), r.notes]];
      const dl = (arr) => `<dl class="drawer-dl">${arr.filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`;
      const phoneIntl = "213" + String(r.phone || "").replace(/\D/g, "").replace(/^(213|0)/, "");
      drawer.innerHTML = `
        <div class="drawer-head">
          <div><span class="badge badge-${r.type}">${r.type === "custom" ? T("typeCustom") : T("typeBooking")}</span><h2 class="h3" id="drawer-title" dir="ltr" style="margin-top:8px">${esc(r.ref)}</h2>
          <p class="muted">${T("received_on")} ${new Date(r.createdAt).toLocaleString(LOCALE)}</p></div>
          <button class="icon-btn" type="button" data-close aria-label="${T("close")}">${icon("close")}</button>
        </div>
        <div class="drawer-body">
          <div class="drawer-contact">
            <a class="btn btn-wa" href="https://wa.me/${phoneIntl}" target="_blank" rel="noopener">${icon("whatsapp")} WhatsApp</a>
            <a class="btn btn-ghost" href="tel:+${phoneIntl}">${icon("phone")} ${T("call")}</a>
            ${r.email ? `<a class="btn btn-ghost" href="mailto:${esc(r.email)}?subject=${encodeURIComponent(r.ref)}">${icon("mail")} ${T("email")}</a>` : ""}
          </div>
          <h3 class="drawer-h">${T("details")}</h3>${dl(rows)}
          <h3 class="drawer-h">${T("contact")}</h3>${dl(contactRows)}
          <h3 class="drawer-h">${T("status")}</h3>
          <div class="field"><label class="sr-only" for="dr-status">${T("status")}</label><select id="dr-status">${STATUSES.map((s) => `<option value="${s}" ${r.status === s ? "selected" : ""}>${stLabel(s)}</option>`).join("")}</select></div>
          <div class="field" style="margin-top:14px"><label for="dr-notes">${T("internalNotes")}</label><textarea id="dr-notes">${esc(r.adminNotes || "")}</textarea></div>
        </div>
        <div class="drawer-foot">
          <button class="btn btn-ghost btn-danger" type="button" id="dr-del">${icon("trash")} ${T("del")}</button>
          <button class="btn btn-pink" type="button" id="dr-save">${T("save")}</button>
        </div>`;
      drawer.hidden = false; backdrop.hidden = false;
      requestAnimationFrame(() => { drawer.classList.add("is-open"); backdrop.classList.add("is-open"); });
      $("[data-close]", drawer).focus();
      const close = () => {
        drawer.classList.remove("is-open"); backdrop.classList.remove("is-open");
        setTimeout(() => { drawer.hidden = true; backdrop.hidden = true; }, 250);
        document.removeEventListener("keydown", onKey);
        const again = opener && document.querySelector(`tr[data-id="${CSS.escape(id)}"]`);
        (again || opener) && (again || opener).focus();
      };
      const onKey = (e) => { if (e.key === "Escape") close(); };
      document.addEventListener("keydown", onKey);
      $("[data-close]", drawer).addEventListener("click", close);
      backdrop.onclick = close;
      $("#dr-save").addEventListener("click", async () => {
        const patch = { status: $("#dr-status").value, adminNotes: $("#dr-notes").value };
        try { await Store.update(r.id, patch, pass); Object.assign(r, patch); showToast(T("saved")); close(); dashboard(); }
        catch (e) { showToast(T("loadError")); }
      });
      $("#dr-del").addEventListener("click", async () => {
        if (!confirm(T("confirmDel"))) return;
        try { await Store.remove(r.id, pass); records = records.filter((x) => x.id !== r.id); showToast(T("deleted")); close(); dashboard(); }
        catch (e) { showToast(T("loadError")); }
      });
    }

    function exportCsv() {
      const cols = ["ref", "type", "status", "createdAt", "name", "phone", "email", "contactBy", "destination", "package", "departureCity", "date", "returnDate", "participants", "adults", "children", "infants", "tripType", "organization", "budget", "hotel", "services", "estimatedTotal", "notes", "adminNotes"];
      const cell = (v) => `"${String(Array.isArray(v) ? v.join(" / ") : v ?? "").replace(/"/g, '""')}"`;
      const csv = "﻿" + [cols.join(";"), ...filtered().map((r) => cols.map((c) => cell(r[c])).join(";"))].join("\n");
      const a = document.createElement("a");
      a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
      a.download = `world-of-travel-demandes-${today()}.csv`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    }

    if (pass) load(); else loginView();
  }

  /* ---------- démarrage ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    try { localStorage.setItem("wot-lang", L); } catch (e) {}
    if (page !== "admin") renderLayout();
    else {
      const bar = document.createElement("header");
      bar.className = "admin-bar";
      bar.innerHTML = `<div class="container"><a class="brand" href="index.html"><img src="assets/img/logo.jpg" alt="" width="44" height="44"><span class="brand-text"><strong>World of Travel</strong><span>${T("adminTitle")}</span></span></a><a class="lang-switch" href="${langUrl()}" lang="${RTL ? "fr" : "ar"}">${icon("globe")}<span>${T("langSwitch")}</span></a></div>`;
      document.body.prepend(bar);
      const toast = document.createElement("div");
      toast.className = "toast"; toast.setAttribute("role", "status"); toast.setAttribute("aria-live", "polite");
      document.body.appendChild(toast);
    }
    const routes = { home: pageHome, destinations: pageDestinations, destination: pageDestination, booking: pageBooking, custom: pageCustom, blog: pageBlog, article: pageArticle, reviews: pageReviews, faq: pageFaq, admin: pageAdmin };
    (routes[page] || (() => {}))();
    // garder la langue dans les liens internes
    if (params.get("lang")) {
      $$('a[href$=".html"], a[href*=".html?"], a[href*=".html#"]').forEach((a) => {
        if (a.classList.contains("lang-switch") || a.hreflang) return;
        const u = new URL(a.getAttribute("href"), location.href);
        if (u.origin !== location.origin) return;
        u.searchParams.set("lang", L);
        a.setAttribute("href", u.pathname.split("/").pop() + u.search + u.hash);
      });
    }
    initReveal();
    initRails();
    initParallax();
  });
})();
