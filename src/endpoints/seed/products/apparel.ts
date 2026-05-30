import {
  headingNode,
  listNode,
  paragraphNode,
  richText,
  textNode,
  type Dir,
} from "../lexical";

// ─── Types ──────────────────────────────────────────────

type Locale = "en" | "ar" | "es";
type L = Record<Locale, string>;

const dirFor: Record<Locale, Dir> = { en: "ltr", ar: "rtl", es: "ltr" };
const tr = (en: string, ar: string, es: string): L => ({ en, ar, es });

const detailsHeading: L = tr("The details", "التفاصيل", "Los detalles");

// ─── Builders ───────────────────────────────────────────

/** Build a localized rich-text long description: intro + bulleted details. */
function long(intro: L, bullets: L[]) {
  const build = (loc: Locale) => {
    const dir = dirFor[loc];
    return richText(
      [
        paragraphNode([textNode(intro[loc])], 0, "", dir),
        headingNode(detailsHeading[loc], "h3", dir),
        listNode(
          bullets.map((b) => b[loc]),
          "ul",
          dir,
        ),
      ],
      dir,
    );
  };
  return { en: build("en"), ar: build("ar"), es: build("es") };
}

const SIZES = ["S", "M", "L", "XL"] as const;

/** Size variants (S–XL) all at the same price (in cents). */
function sizeVariants(price: number) {
  return SIZES.map((s) => ({
    en: s,
    ar: s,
    es: s,
    optionLabel: s,
    optionValue: s.toLowerCase(),
    price,
  }));
}

/** Single "One Size" variant for caps, bags, etc. */
function oneSize(price: number) {
  return [
    {
      en: "One Size",
      ar: "مقاس واحد",
      es: "Talla única",
      optionLabel: "One Size",
      optionValue: "os",
      price,
    },
  ];
}

const img = (id: string, alt: L) => ({
  url: `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=80`,
  alt,
});

// ─── Products ───────────────────────────────────────────

const products = [
  {
    name: "The Heavyweight Tee — Vintage White",
    slug: "heavyweight-tee-white",
    category: "tshirts" as const,
    featured: true,
    priceInUSD: 4500,
    description: tr(
      "Our flagship tee in 240gsm organic cotton with a clean boxy fit. Garment-dyed in vintage white, built to soften with every wash.",
      "تيشيرتنا الأساسي من قطن عضوي بوزن 240غ/م² بقصّة واسعة أنيقة. مصبوغ بعد الخياطة بلون أبيض عتيق، يزداد نعومة مع كل غسلة.",
      "Nuestra camiseta estrella en algodón orgánico de 240 g/m² con corte holgado y limpio. Teñida en prenda en blanco vintage, se suaviza con cada lavado.",
    ),
    longDescription: long(
      tr(
        "The piece the whole range is built around. A heavyweight, structured tee that holds its shape on the pitch and off it.",
        "القطعة التي بُنيت حولها المجموعة بأكملها. تيشيرت ثقيل ومنظّم يحافظ على شكله داخل الملعب وخارجه.",
        "La pieza sobre la que se construye toda la gama. Una camiseta de gramaje alto y estructurada que mantiene su forma dentro y fuera del campo.",
      ),
      [
        tr(
          "240gsm GOTS-certified organic cotton",
          "قطن عضوي معتمد GOTS بوزن 240غ/م²",
          "Algodón orgánico certificado GOTS de 240 g/m²",
        ),
        tr(
          "Boxy, slightly cropped fit — size up for relaxed",
          "قصّة واسعة وقصيرة قليلاً — اختر مقاسًا أكبر لإطلالة مريحة",
          "Corte holgado y ligeramente corto — elige una talla más para un look relajado",
        ),
        tr(
          "Ribbed crew neck, twin-needle hems",
          "ياقة دائرية مضلّعة، حواف بخياطة مزدوجة",
          "Cuello redondo acanalado, dobladillos de doble aguja",
        ),
        tr(
          "Machine wash cold, dry flat",
          "غسيل بماء بارد، تجفيف مسطّح",
          "Lavar en frío, secar en plano",
        ),
      ],
    ),
    images: [
      img(
        "1521572163474-6864f9cf17ab",
        tr(
          "Model wearing the white heavyweight tee",
          "عارض يرتدي التيشيرت الأبيض الثقيل",
          "Modelo con la camiseta blanca de gramaje alto",
        ),
      ),
      img(
        "1554568218-0f1715e72254",
        tr(
          "White heavyweight tee, studio shot",
          "التيشيرت الأبيض الثقيل، لقطة استوديو",
          "Camiseta blanca de gramaje alto, foto de estudio",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: sizeVariants(4500),
  },
  {
    name: "Off-Season Tee — Washed Black",
    slug: "off-season-tee-black",
    category: "tshirts" as const,
    featured: true,
    priceInUSD: 4500,
    description: tr(
      "The Heavyweight Tee in washed black. Same 240gsm organic cotton, same boxy cut — the one you reach for on repeat.",
      "التيشيرت الثقيل بلون أسود مغسول. نفس القطن العضوي 240غ/م²، ونفس القصّة الواسعة — القطعة التي تعود إليها دائمًا.",
      "La camiseta de gramaje alto en negro lavado. El mismo algodón orgánico de 240 g/m², el mismo corte holgado — la que eliges una y otra vez.",
    ),
    longDescription: long(
      tr(
        "A wardrobe constant. Pigment-washed for a lived-in black that never looks new-out-of-the-bag.",
        "ثابت في خزانتك. مغسول بالصبغة لإعطاء لون أسود معاش لا يبدو وكأنه خرج للتو من العبوة.",
        "Un fijo del armario. Lavado a pigmento para un negro vivido que nunca parece recién sacado de la bolsa.",
      ),
      [
        tr(
          "240gsm GOTS-certified organic cotton",
          "قطن عضوي معتمد GOTS بوزن 240غ/م²",
          "Algodón orgánico certificado GOTS de 240 g/m²",
        ),
        tr(
          "Pigment garment-wash for a soft, faded black",
          "غسيل صبغي للقطعة لإظهار أسود ناعم وباهت",
          "Lavado a pigmento para un negro suave y desvaído",
        ),
        tr(
          "Boxy, slightly cropped fit",
          "قصّة واسعة وقصيرة قليلاً",
          "Corte holgado y ligeramente corto",
        ),
        tr(
          "Machine wash cold, inside out",
          "غسيل بماء بارد، اقلبه للداخل",
          "Lavar en frío, del revés",
        ),
      ],
    ),
    images: [
      img(
        "1576871337622-98d48d1cf531",
        tr(
          "Washed black tees on a rail",
          "تيشيرتات سوداء مغسولة على رفّ",
          "Camisetas negras lavadas en un perchero",
        ),
      ),
      img(
        "1503342217505-b0a15ec3261c",
        tr(
          "Model wearing the washed black tee",
          "عارضة ترتدي التيشيرت الأسود المغسول",
          "Modelo con la camiseta negra lavada",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: sizeVariants(4500),
  },
  {
    name: "Essential Hoodie — Heather Grey",
    slug: "essential-hoodie-grey",
    category: "sweats" as const,
    featured: true,
    priceInUSD: 9500,
    description: tr(
      "A 400gsm brushed-back hoodie with a double-layer hood and a heavyweight drawcord. Quietly premium, endlessly wearable.",
      "هودي بوزن 400غ/م² مفروش من الداخل بقبعة مزدوجة الطبقة ورباط ثقيل. فاخر بهدوء، يُرتدى بلا حدود.",
      "Una sudadera de 400 g/m² con interior cepillado, capucha de doble capa y cordón de gramaje alto. Discretamente premium, infinitamente vestible.",
    ),
    longDescription: long(
      tr(
        "The hoodie you'll live in from September to May. Brushed-back fleece that keeps its loft wash after wash.",
        "الهودي الذي ستعيش فيه من سبتمبر إلى مايو. صوف مفروش من الداخل يحافظ على انتفاخه غسلة بعد غسلة.",
        "La sudadera en la que vivirás de septiembre a mayo. Felpa cepillada por dentro que mantiene su volumen lavado tras lavado.",
      ),
      [
        tr(
          "400gsm brushed-back organic cotton fleece",
          "صوف قطني عضوي مفروش بوزن 400غ/م²",
          "Felpa de algodón orgánico cepillada de 400 g/m²",
        ),
        tr(
          "Double-layer hood, metal-tipped drawcord",
          "قبعة مزدوجة الطبقة، رباط بأطراف معدنية",
          "Capucha de doble capa, cordón con remates metálicos",
        ),
        tr(
          "Relaxed fit with dropped shoulders",
          "قصّة مريحة بأكتاف منسدلة",
          "Corte relajado con hombros caídos",
        ),
        tr(
          "Machine wash cold, dry flat",
          "غسيل بماء بارد، تجفيف مسطّح",
          "Lavar en frío, secar en plano",
        ),
      ],
    ),
    images: [
      img(
        "1556821840-3a63f95609a7",
        tr(
          "Back view of the heather grey hoodie",
          "منظر خلفي للهودي الرمادي",
          "Vista trasera de la sudadera gris jaspeado",
        ),
      ),
      img(
        "1492288991661-058aa541ff43",
        tr(
          "Model wearing the heather grey hoodie",
          "عارض يرتدي الهودي الرمادي",
          "Modelo con la sudadera gris jaspeado",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: sizeVariants(9500),
  },
  {
    name: "Friends Crewneck — Off White",
    slug: "friends-crewneck-off-white",
    category: "sweats" as const,
    featured: true,
    priceInUSD: 8500,
    description: tr(
      "A mid-weight crewneck with a boxy, modern cut. The layer that finishes every fit — clean, soft, understated.",
      "كنزة بوزن متوسط بقصّة عصرية واسعة. الطبقة التي تُكمل كل إطلالة — نظيفة وناعمة وأنيقة بهدوء.",
      "Una sudadera de cuello redondo de peso medio con corte moderno y holgado. La capa que remata cualquier look — limpia, suave, sobria.",
    ),
    longDescription: long(
      tr(
        "Cut from a 340gsm loopback so it sits clean under a jacket or stands alone. The off-white you'll wear with everything.",
        "مقصوصة من نسيج لوبباك بوزن 340غ/م² لتبدو أنيقة تحت الجاكيت أو بمفردها. لون أبيض مكسور ترتديه مع كل شيء.",
        "Confeccionada en rizo francés de 340 g/m² para verse limpia bajo una chaqueta o por sí sola. El blanco roto que llevarás con todo.",
      ),
      [
        tr(
          "340gsm organic cotton loopback",
          "نسيج لوبباك قطني عضوي بوزن 340غ/م²",
          "Rizo francés de algodón orgánico de 340 g/m²",
        ),
        tr(
          "Boxy mid-weight fit, ribbed collar & cuffs",
          "قصّة واسعة بوزن متوسط، ياقة وأساور مضلّعة",
          "Corte holgado de peso medio, cuello y puños acanalados",
        ),
        tr(
          "Tonal embroidered logo at the hem",
          "شعار مطرّز بنفس اللون عند الحاشية",
          "Logo bordado en tono sobre el dobladillo",
        ),
        tr(
          "Machine wash cold, dry flat",
          "غسيل بماء بارد، تجفيف مسطّح",
          "Lavar en frío, secar en plano",
        ),
      ],
    ),
    images: [
      img(
        "1620799140408-edc6dcb6d633",
        tr(
          "Off-white crewneck flat-lay with sneakers",
          "كنزة بيضاء مكسورة مع حذاء رياضي",
          "Sudadera blanco roto en plano con zapatillas",
        ),
      ),
      img(
        "1517841905240-472988babdf9",
        tr(
          "Model layering the off-white crewneck",
          "عارض يرتدي الكنزة البيضاء المكسورة بطبقات",
          "Modelo combinando la sudadera blanco roto",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: sizeVariants(8500),
  },
  {
    name: "The Touchline Jacket — Black",
    slug: "touchline-jacket-black",
    category: "outerwear" as const,
    featured: false,
    priceInUSD: 14500,
    description: tr(
      "A water-repellent overshirt-jacket built for the walk to the ground and back. Minimal hardware, maximum cover.",
      "جاكيت قميصي طارد للماء صُمّم للمشي إلى الملعب والعودة. تفاصيل معدنية بسيطة، تغطية قصوى.",
      "Una sobrecamisa-chaqueta repelente al agua hecha para el camino al estadio y la vuelta. Mínimos herrajes, máxima cobertura.",
    ),
    longDescription: long(
      tr(
        "The piece that pulls a fit together when the weather turns. Recycled shell, clean lines, zero noise.",
        "القطعة التي تجمع الإطلالة عندما يتغيّر الطقس. قشرة معاد تدويرها، خطوط أنيقة، بلا ضجيج.",
        "La pieza que une un look cuando cambia el tiempo. Carcasa reciclada, líneas limpias, cero ruido.",
      ),
      [
        tr(
          "Water-repellent recycled polyester shell",
          "قشرة بوليستر معاد تدويره طاردة للماء",
          "Carcasa de poliéster reciclado repelente al agua",
        ),
        tr(
          "Snap placket, twin chest pockets",
          "إغلاق بأزرار كبس، جيبان على الصدر",
          "Cierre a presión, dos bolsillos en el pecho",
        ),
        tr(
          "Relaxed overshirt fit, layers over a hoodie",
          "قصّة قميص فضفاضة، تُلبس فوق الهودي",
          "Corte de sobrecamisa relajado, se superpone a una sudadera",
        ),
        tr(
          "Wipe clean, do not tumble dry",
          "نظّفه بالمسح، لا تجففه آليًا",
          "Limpiar con paño, no usar secadora",
        ),
      ],
    ),
    images: [
      img(
        "1529139574466-a303027c1d8b",
        tr(
          "Model wearing the black touchline jacket",
          "عارضة ترتدي جاكيت الخط الجانبي الأسود",
          "Modelo con la chaqueta touchline negra",
        ),
      ),
      img(
        "1539109136881-3be0616acf4b",
        tr(
          "Touchline jacket styled on the street",
          "جاكيت الخط الجانبي بإطلالة في الشارع",
          "Chaqueta touchline con estilo callejero",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: sizeVariants(14500),
  },
  {
    name: "Matchday Cap — Stone",
    slug: "matchday-cap-stone",
    category: "headwear" as const,
    featured: true,
    priceInUSD: 3500,
    description: tr(
      "An unstructured six-panel cap in washed stone cotton twill with a tonal embroidered crest and a brass buckle strap.",
      "كاب من ستة ألواح غير مبطّن من قماش قطني تويل مغسول بلون حجري، مع شعار مطرّز بنفس اللون وحزام بإبزيم نحاسي.",
      "Una gorra de seis paneles sin estructura en sarga de algodón lavado color piedra, con escudo bordado en tono y correa con hebilla de latón.",
    ),
    longDescription: long(
      tr(
        "Soft-crown, low-profile, broken in from day one. The cap that finishes every off-season fit.",
        "تاج ناعم، تصميم منخفض، مريح من اليوم الأول. الكاب الذي يُكمل كل إطلالة خارج الموسم.",
        "Copa blanda, perfil bajo, domada desde el primer día. La gorra que remata cualquier look de temporada baja.",
      ),
      [
        tr(
          "100% washed cotton twill",
          "قماش تويل قطني مغسول 100%",
          "Sarga de algodón lavado 100%",
        ),
        tr(
          "Unstructured six-panel, curved brim",
          "ستة ألواح غير مبطّنة، حافة منحنية",
          "Seis paneles sin estructura, visera curva",
        ),
        tr(
          "Adjustable strap with brass buckle",
          "حزام قابل للتعديل بإبزيم نحاسي",
          "Correa ajustable con hebilla de latón",
        ),
        tr("Spot clean only", "تنظيف موضعي فقط", "Solo limpieza localizada"),
      ],
    ),
    images: [
      img(
        "1534215754734-18e55d13e346",
        tr(
          "Back view of the stone matchday cap",
          "منظر خلفي لكاب يوم المباراة الحجري",
          "Vista trasera de la gorra de partido color piedra",
        ),
      ),
      img(
        "1492707892479-7bc8d5a4ee93",
        tr(
          "Matchday cap with everyday accessories",
          "كاب يوم المباراة مع إكسسوارات يومية",
          "Gorra de partido con accesorios de diario",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: oneSize(3500),
  },
  {
    name: "Club Tote — Natural Canvas",
    slug: "club-tote-canvas",
    category: "accessories" as const,
    featured: false,
    priceInUSD: 2500,
    description: tr(
      "A heavyweight natural-canvas tote with reinforced handles and a screen-printed club mark. Carries the weekly shop or the matchday kit.",
      "حقيبة توت من قماش كانفاس طبيعي ثقيل بمقابض مقوّاة وشعار النادي مطبوع. تحمل تسوّق الأسبوع أو عُدّة يوم المباراة.",
      "Un tote de lona natural de gramaje alto con asas reforzadas y el sello del club serigrafiado. Lleva la compra de la semana o el kit del partido.",
    ),
    longDescription: long(
      tr(
        "Built to be overloaded. 16oz canvas with boxed corners and bar-tacked stress points.",
        "مصممة لتُحمَّل بإفراط. كانفاس بوزن 16 أونصة بزوايا مربّعة ونقاط ضغط مدعّمة.",
        "Hecho para sobrecargarse. Lona de 16oz con esquinas en caja y puntos de tensión reforzados.",
      ),
      [
        tr(
          "16oz natural cotton canvas",
          "كانفاس قطني طبيعي 16 أونصة",
          "Lona de algodón natural de 16oz",
        ),
        tr(
          "Reinforced 70cm handles, internal pocket",
          "مقابض مقوّاة 70 سم، جيب داخلي",
          "Asas reforzadas de 70 cm, bolsillo interior",
        ),
        tr(
          "Screen-printed club mark",
          "شعار النادي مطبوع بالشاشة الحريرية",
          "Sello del club serigrafiado",
        ),
        tr("Machine wash cold", "غسيل بماء بارد", "Lavar en frío"),
      ],
    ),
    images: [
      img(
        "1544816155-12df9643f363",
        tr(
          "Natural canvas club tote",
          "حقيبة توت كانفاس طبيعية",
          "Tote de lona natural del club",
        ),
      ),
      img(
        "1495121605193-b116b5b9c5fe",
        tr(
          "Club tote with the collection on a rail",
          "حقيبة التوت مع المجموعة على رفّ",
          "Tote del club con la colección en un perchero",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: oneSize(2500),
  },
  {
    name: "The Off-Season Knit — Stone",
    slug: "off-season-knit-stone",
    category: "sweats" as const,
    featured: false,
    priceInUSD: 11000,
    description: tr(
      "A chunky cotton knit with a relaxed drop-shoulder. Texture and warmth without the bulk — the considered layer of the range.",
      "كنزة محبوكة من قطن سميك بأكتاف منسدلة مريحة. ملمس ودفء بلا ثِقل — الطبقة المدروسة في المجموعة.",
      "Un punto de algodón grueso con hombro caído relajado. Textura y calidez sin volumen — la capa más cuidada de la gama.",
    ),
    longDescription: long(
      tr(
        "Heavy-gauge cotton knit that reads premium up close. The piece that makes a simple fit look considered.",
        "كنزة قطنية محبوكة بكثافة تبدو فاخرة عن قرب. القطعة التي تجعل الإطلالة البسيطة تبدو مدروسة.",
        "Punto de algodón de galga gruesa que se ve premium de cerca. La pieza que hace que un look simple parezca pensado.",
      ),
      [
        tr(
          "Heavy-gauge organic cotton knit",
          "كنزة محبوكة من قطن عضوي عالي الكثافة",
          "Punto de algodón orgánico de galga gruesa",
        ),
        tr(
          "Relaxed drop-shoulder, ribbed trims",
          "أكتاف منسدلة مريحة، حواف مضلّعة",
          "Hombro caído relajado, acabados acanalados",
        ),
        tr(
          "Mid-weight — layers over a tee",
          "وزن متوسط — يُلبس فوق التيشيرت",
          "Peso medio — se superpone a una camiseta",
        ),
        tr(
          "Hand wash, dry flat",
          "غسيل يدوي، تجفيف مسطّح",
          "Lavar a mano, secar en plano",
        ),
      ],
    ),
    images: [
      img(
        "1485231183945-fffde7cc051e",
        tr(
          "Model wearing the stone off-season knit",
          "عارضة ترتدي كنزة ما بعد الموسم الحجرية",
          "Modelo con el punto de temporada baja color piedra",
        ),
      ),
      img(
        "1509631179647-0177331693ae",
        tr(
          "Off-season knit styled full-length",
          "كنزة ما بعد الموسم بإطلالة كاملة",
          "Punto de temporada baja con estilo de cuerpo entero",
        ),
      ),
    ],
    variantType: { label: "Size", name: "size" },
    variants: sizeVariants(11000),
  },
];

export default products;
