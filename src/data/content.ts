// src/data/content.ts
// Centraliza todo el contenido del sitio.

// ─── NAVEGACIÓN ──────────────────────────────────────────────────────────────

// Secciones del sitio: cada una es una página con su propio path.
// Para sumar una sección nueva: crear la página en src/app/(secciones)/<path>
// y agregarla acá (aparece sola en el menú y la home).
export const secciones = [
  {
    label: "Sesiones",
    href: "/sesiones",
    eyebrow: "Individuales · Mentoring",
    resumen:
      "Reiki, Registros Akáshicos, Tarot Evolutivo, Constelaciones, Biodescodificación, Limpiezas Energéticas y Coaching Holístico para integrar lo que no termina de acomodarse.",
  },
  {
    label: "Yoga",
    href: "/yoga",
    eyebrow: "Yoga Dinámico · Presencial",
    resumen:
      "Clases semanales presenciales. Una práctica de reconexión con el cuerpo y la respiración.",
  },
  {
    label: "Formaciones",
    href: "/formaciones",
    eyebrow: "Reiki · Registros · Tarot Evolutivo",
    resumen:
      "Programas para quienes sienten el llamado a acompañar a otras personas desde estas herramientas.",
  },
  {
    label: "Membresía",
    href: "/membresias",
    eyebrow: "Metanoia",
    resumen:
      "El espacio para sostener el proceso entre encuentros, con contenido, práctica y comunidad.",
  },
];

// Menú: las secciones + "Quién soy", que baja a esa parte de la home.
export const navLinks = [
  ...secciones.map(({ label, href }) => ({ label, href })),
  { label: "Quién soy", href: "/#quien-soy" },
];

// ─── HERO ────────────────────────────────────────────────────────────────────

export const hero = {
  eyebrow: "Ingeniería Holística",
  titulo: ["Tu vida puede cambiar", "cuando decidís ", "hacerte responsable", " de\u00A0ella"],
  // índice 2 es la frase en itálico/color de acento
  subtitulo:
    "Acompaño a personas que ya hicieron mucho y aún sienten que algo no termina de integrarse.",
  ctaPrimario: { label: "Quiero acompañamiento", href: "/sesiones" },
  ctaSecundario: { label: "Conocer el proceso", href: "/#propuesta" },
};

// ─── QUIÉN SOY ────────────────────────────────────────────────────────────────

export const quienSoy = {
  eyebrow: "Quién soy",
  titulo: ["Una ingeniera que", "aprendió a ", "integrar"],
  parrafos: [
    "Soy Jimena Navarro, y fundé este espacio desde la ingeniería industrial y mi propio proceso de transformación personal — ese largo camino donde las herramientas técnicas se encontraron con las espirituales y, en vez de contradecirse, se completaron y fusionaron.",
    "Creé el Método Ingeniería Holística para acompañar a personas que buscan y saben que algo tiene que cambiar y transformarse, pero que todavía no encontraron el proceso que sostenga ese cambio de verdad.",
  ],
  valores: [
    "No te vendo herramientas — te acompaño en un proceso.",
    "Integramos lo que vivís, lo que sentís y lo que repetís.",
    "El cambio real no es un momento — es una nueva forma de habitarte.",
  ],
};

// ─── SESIONES ─────────────────────────────────────────────────────────────────

export const sesionesHeader = {
  eyebrow: "Sesiones individuales",
  titulo: ["Trabajo profundo,", "a tu ", "ritmo"],
  texto:
    "Cada sesión es un espacio para integrar lo que no termina de acomodarse. Trabajamos desde múltiples planos según lo que el proceso pida.",
};

// duracion: se muestra junto al precio (opcional).
// precio: null muestra un botón "Consultar valor" que abre WhatsApp.
export const sesiones = [
  {
    numero: "01",
    nombre: "Reiki Usui",
    desc: "Armonizamos tu cuerpo, liberando bloqueos, restaurando el flujo de la energía y acompañando todo el proceso de integración.",
    precio: "$80.000",
    duracion: "1 hora",
  },
  {
    numero: "02",
    nombre: "Registros Akáshicos",
    desc: "Accedemos al libro de tu alma para obtener la información correcta y perfecta para tu evolución hoy. Nos conectamos con tu ángel de la guarda y le hacemos todas las preguntas que necesites y sientas.",
    precio: "$80.000",
    duracion: "1 hora",
  },
  {
    numero: "03",
    nombre: "Tarot Evolutivo",
    desc: "A través de las cartas, usamos el tarot como herramienta para ver con más claridad eso que hoy no estás pudiendo ver, para poder integrar y avanzar.",
    precio: null,
  },
  {
    numero: "04",
    nombre: "Constelaciones Familiares",
    desc: "Con el tema que más energía te consume hoy, buscamos traer a la consciencia eso que nos muestra el campo cuántico disponible para sanar e integrar, practicando el asentimiento y la aceptación.",
    precio: "$80.000",
    duracion: "1 hora",
  },
  {
    numero: "05",
    nombre: "Biodescodificación",
    desc: "Tratamos el tema, emoción o conflicto que más energía te consuma hoy, yendo desde ese conflicto desencadenante al programante.",
    precio: "$80.000",
    duracion: "1 hora",
  },
  {
    numero: "06",
    nombre: "Limpiezas Energéticas",
    desc: "Pueden realizarse a personas, vehículos, vínculos, relaciones, negocios, casas, espacios y trámites. Vamos a limpiar lo que hoy esté generando un bloqueo o impedimento para avanzar.",
    precio: null,
  },
  {
    numero: "07",
    nombre: "Coaching Holístico",
    desc: "Integramos cuerpo, mente, alma, lo espiritual, las emociones y la energía para trabajar el tema que hoy más te preocupa, en sesiones individuales que combinan distintas técnicas y herramientas.",
    precio: "$55.000",
    duracion: "1 hora",
  },
];

export const alquimia = {
  sub: "Mentoring · 3 meses",
  titulo: "Programa Alquimia",
  texto:
    "Para quienes ya saben que los cambios de fondo no se hacen solos ni en una sesión. Seis encuentros de 90 minutos para trabajar en profundidad y con continuidad real.",
  cta: { label: "Quiero saber más", href: "/alquimia" },
};

// ─── ALQUIMIA (página /alquimia) ─────────────────────────────────────────────
// Contenido tomado del Canva "Mentoría Alquimia" (páginas 1 a 8).

export const alquimiaPagina = {
  hero: {
    eyebrow: "Mentoría · 3 meses",
    titulo: "Alquimia",
    bajada: "Mentoría para personas responsables",
    frase: "Un programa diseñado para guiarte en tu expansión total.",
    ctaPrimario: "Quiero vivir mi Alquimia",
    ctaSecundario: { label: "Ver el valor", href: "#valor" },
    fondo: "https://odxbwxmixquriirb.public.blob.vercel-storage.com/Mentoria%20Alquimia.png",
  },
  paraVos: {
    eyebrow: "Para quién es",
    titulo: ["Este espacio", "es para ", "vos si…"],
    texto:
      "Alquimia es un programa de acompañamiento y transformación para vos que estás buscando un compromiso real y verdadero, para potenciar tus capacidades y brillar al máximo.",
    items: [
      "Ya conocés tus dolores, traumas y heridas, y querés profundizar más en tu proceso de sanación.",
      "Ya probaste muchas terapias y llegó la hora de comprometerte con un proceso real.",
      "Querés trabajar desde lo energético y lo espiritual, buscando un cambio de mindset.",
      "Estás buscando hacer las cosas diferentes a tu clan familiar, honrándolos y decidiendo por vos.",
    ],
  },
  deQueSeTrata: {
    eyebrow: "La mentoría",
    titulo: ["¿De qué se trata", "esta ", "mentoría?"],
    parrafos: [
      "Son seis encuentros 1:1, uno cada quince días —es decir, durante 3 meses—, de 1 hora y 30 minutos cada uno, donde vamos a trabajar en vos al 100%.",
      "Descubriremos tus creencias limitantes, qué te está condicionando para avanzar, cuáles son tus miedos, qué valor personal tenés para con vos y qué historias te estás contando (y comprando) que limitan tu realidad.",
      "Vamos a trabajar con herramientas holísticas como Reiki, movimientos de Constelaciones Familiares, Biodescodificación, Limpiezas Energéticas, Coaching Holístico y Registros Akáshicos. Además, integramos lo holístico con lo técnico para que tu proceso sea único e integral. El cambio es total.",
    ],
    datos: [
      { valor: "6", label: "encuentros 1:1" },
      { valor: "90", label: "minutos cada uno" },
      { valor: "3", label: "meses, uno cada 15 días" },
    ],
  },
  comoTrabajamos: {
    eyebrow: "El proceso",
    titulo: ["¿Cómo", "", "trabajamos?"],
    pasos: [
      {
        numero: "01",
        nombre: "Tu situación actual",
        desc: "Empezamos viendo cómo estás hoy, qué te está pasando, qué estás sintiendo y hacia dónde querés llegar, sin vergüenza ni limitaciones (los límites están en la mente nomás).",
      },
      {
        numero: "02",
        nombre: "Un plan de acción",
        desc: "Desde ahí, juntos trazamos un plan para pasar de tu situación actual a tu situación deseada: qué vamos a concretar y a manifestar.",
      },
      {
        numero: "03",
        nombre: "Cambios que se sostienen",
        desc: "Para que puedas ver manifestados los cambios e incorporar esos nuevos hábitos en tu rutina diaria.",
      },
    ],
  },
  incluye: {
    eyebrow: "Qué incluye",
    titulo: ["¿Qué incluye", "", "Alquimia?"],
    items: [
      "6 sesiones 1:1 de 90 minutos, online o presencial en Córdoba, Argentina.",
      "Material interactivo que te queda para siempre, ideal para aplicar a diario.",
      "Acompañamiento diario, de lunes a viernes.",
      "Ejercicios de profundización: tapping y técnicas de respiración.",
      "Armonización energética de todos tus cuerpos.",
      "Audio de afirmación y subliminal hecho para vos, según la temática a trabajar.",
    ],
  },
  acompana: {
    eyebrow: "Quién te acompaña",
    titulo: ["¿Quién", "te ", "acompaña?"],
    parrafos: [
      "Soy Jimena Navarro, Ingeniera Industrial, profesora de Yoga y Terapeuta Holística. Acompaño procesos de transformación desde una mirada integral: cuerpo, mente, alma, emoción y energía.",
      "Este espacio nace del deseo de acompañar procesos profundos, con herramientas que se pueden aplicar en el día a día, generando los cambios deseados, para que puedas tomar las riendas y ser protagonista de tu propia vida.",
    ],
    link: { label: "Conocer más sobre mí", href: "/#quien-soy" },
  },
  valor: {
    eyebrow: "Valor de la transformación",
    nombre: "Mentoría Alquimia",
    precio: "$550.000",
    precioUsd: "500 USD",
    cuotas: "O en dos pagos de 275 USD",
    medios: "Se abona por transferencia bancaria, Mercado Pago, Wise o PayPal.",
    notas: [
      "En caso de abonar en 2 pagos, el primero se abona como seña de la mentoría y el segundo antes de cumplir los 30 días del pago de la seña.",
      "También se puede abonar en más cuotas según la financiación de Mercado Pago.",
    ],
    pregunta:
      "¿Te animás a vivir el proceso de transformación que cambia tu forma de pensar, de sentir, de ser y de vivir?",
    cta: "Quiero vivir mi Alquimia",
  },
  // Mensaje con el que se abre WhatsApp desde esta página.
  whatsappMensaje:
    "Hola Jimena! Quiero vivir mi Alquimia 🌿 Me gustaría saber más sobre la mentoría.",
};

// ─── YOGA ────────────────────────────────────────────────────────────────────

export const yoga = {
  eyebrow: "Método Ingeniería Holística",
  titulo: ["Yoga que trabaja", "desde ", "adentro"],
  texto:
    "Las clases no son solo movimiento. Son una práctica de reconexión — con el cuerpo, con la respiración y con lo que estás viviendo.",
  items: [
    {
      modalidad: "Presencial",
      titulo: "Yoga Dinámico",
      desc: "Grupos pequeños para trabajar con presencia real. Práctica física, respiración y espacio para integrar.",
    },
  ],
  // Horarios de las clases semanales.
  horarios: [
    { dia: "Lunes y Miércoles", hora: "18:30 y 20 hs" },
    { dia: "Martes y Jueves", hora: "17 hs" },
  ],
  // Valores del pack mensual.
  packs: [
    { nombre: "Pack x 4 clases", precio: "$52.000" },
    { nombre: "Pack x 8 clases", precio: "$62.000" },
  ],
};

// ─── FORMACIONES ─────────────────────────────────────────────────────────────

export const formacionesHeader = {
  eyebrow: "Formaciones",
  titulo: ["Para las que quieren", "transmitir lo que ", "transformaron"],
  texto:
    "Programas de formación para quienes sienten el llamado a acompañar a otras personas desde estas herramientas.",
};

// Tipos de las formaciones: cada formación tiene uno o más niveles.
// Un dato vacío o ausente no se muestra.
// valor: null muestra "Valor: próximamente 2027" y el botón "Consultar valor".
// Cuando estén los valores, se cargan acá (ej. valor: "$150.000").
export type NivelFormacion = {
  numero: string; // lo que va en el círculo del camino: "1", "2", "✦"…
  titulo: string;
  desc: string;
  temas?: string[];
  cursada?: string;
  requisito?: string;
  valor?: string | null;
  proximamente?: boolean;
  slug?: string; // página del programa: /formaciones/<slug>
  programa?: ProgramaNivel;
};

// Contenido de la página de cada nivel (/formaciones/<slug>), tomado de los Canva de Jimena.
export type ProgramaNivel = {
  eyebrow: string; // "Primer nivel de", "Formación"…
  titulo: string;
  frase: string;
  bajada: string[];
  queEs: { titulo: string[]; parrafos: string[] };
  requisito: string;
  paraQue: string[];
  temario: string[];
  cursada: string[];
  incluye: string[];
};

export type Formacion = {
  id: string; // ancla: /formaciones#<id>
  nombre: string;
  eyebrow: string;
  bajada: string;
  modalidad: string;
  incluye: string[];
  niveles: NivelFormacion[];
};

export const formaciones: Formacion[] = [
  {
    id: "tarot-evolutivo",
    nombre: "Tarot Evolutivo",
    eyebrow: "Formación · 4 meses",
    bajada:
      "Una herramienta sagrada para tu propia evolución. Aprendés a leer las cartas de manera evolutiva y a usarlas para vos y con otras personas, con amor, respeto y responsabilidad.",
    modalidad: "Presencial en Córdoba Capital y online en vivo",
    incluye: [
      "Material teórico–práctico en PDF",
      "Clases grabadas de por vida",
      "Certificado digital de Tarot Evolutivo",
    ],
    niveles: [
      {
        numero: "✦",
        titulo: "Formación completa",
        desc: "Cuatro meses para aprender a leer el mazo Rider: la energía de cada arcano al derecho y al revés, la numerología, la interpretación del tiempo y distintas tiradas, con tips para leerle a otras personas.",
        temas: [
          "Historia del tarot y distintos mazos",
          "Arcanos mayores y menores",
          "Numerología y el tiempo",
          "Tiradas evolutivas para vos y para otros",
          "Rituales de conexión y limpieza de mazos",
        ],
        cursada: "16 encuentros",
        requisito: "No necesitás experiencia previa",
        valor: null,
        slug: "tarot-evolutivo",
        programa: {
          eyebrow: "Formación",
          titulo: "Tarot Evolutivo",
          frase: "Aprendé a usar esta herramienta sagrada para tu propia evolución.",
          bajada: [
            "Esta herramienta sagrada te va a servir como recurso diario para potenciar tus capacidades y tu canal de información.",
            "Vas a poder usarla para vos y también con las demás personas, con amor, respeto y responsabilidad."
          ],
          queEs: {
            titulo: [
              "¿De qué se trata",
              "la ",
              "formación?"
            ],
            parrafos: [
              "Durante cuatro meses vamos a sumergirnos en el mágico mundo del tarot, aprendiendo a leer las cartas del mazo Rider: la energía de cada arcano al derecho y al revés, la numerología, la interpretación del tiempo, las distintas lecturas y ejercicios diarios, y cómo podés aplicarlo en tu rutina.",
              "También vamos a ver tips y aspectos a tener en cuenta para hacerle lecturas a otras personas."
            ]
          },
          requisito: "No necesitás experiencia previa. Solo la intención de empezar.",
          paraQue: [
            "Autoconocimiento profundo",
            "Desarrollar tu intuición y la confianza en vos",
            "Incorporar prácticas a tu rutina diaria",
            "Conectar con tu energía y tu presencia"
          ],
          temario: [
            "Introducción al tarot, su historia y distintos mazos",
            "Técnicas y tiradas evolutivas: para vos y para otras personas",
            "Arcanos mayores: al derecho y al revés",
            "Numerología e interpretación de las cartas. El tiempo",
            "Arcanos menores: al derecho y al revés",
            "Ejercicios y rituales de conexión. Limpieza de mazos y espacios"
          ],
          cursada: [
            "16 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Clases grabadas de por vida"
          ],
          incluye: [
            "Material teórico–práctico en PDF",
            "Clases grabadas de por vida",
            "Certificado digital de Tarot Evolutivo"
          ]
        },
      },
    ],
  },
  {
    id: "registros-akashicos",
    nombre: "Registros Akáshicos",
    eyebrow: "Formación · Nivel I a III",
    bajada:
      "Aprendés a abrir el Libro del Alma: primero tus propios Registros, después los de otras personas y, por último, los Registros Universales.",
    modalidad: "Presencial en Córdoba Capital y online en vivo",
    incluye: [
      "Material teórico–práctico en PDF",
      "Meditaciones guiadas",
      "Certificado digital de cada nivel",
    ],
    niveles: [
      {
        numero: "1",
        titulo: "Nivel I",
        desc: "Abrís tus propios Registros para conocer a tus guías, maestros y ángel de la guarda, y empezás a trabajar los patrones y creencias que te limitan.",
        temas: [
          "Introducción al Akasha y los Registros",
          "Canalización, claris y meditación",
          "Chakras y sanación akáshica",
          "Arcángeles, ángeles, guías y guardianes",
        ],
        cursada: "4 encuentros",
        requisito: "No necesitás experiencia previa",
        valor: null,
        slug: "registros-akashicos-nivel-1",
        programa: {
          eyebrow: "Primer nivel de",
          titulo: "Registros Akáshicos",
          frase: "¿Te animás a leer tu propio libro del alma y recibir todas las señales disponibles para vos?",
          bajada: [
            "Conectá con esta práctica de sanación que te invita a recordar tu misión, fortaleciendo tu seguridad y confianza. Viví este proceso personal, descubriéndote y honrando todas tus capacidades.",
            "En este primer nivel vas a aprender a abrir tus propios Registros."
          ],
          queEs: {
            titulo: [
              "¿De qué se trata",
              "este ",
              "primer nivel?"
            ],
            parrafos: [
              "Aprendemos a ingresar al Libro de tu Alma, para conocer a tus Guías Espirituales, Maestros, Ángel de la Guarda y todos los seres de luz que te acompañan día a día.",
              "Abriendo tu mente y tu corazón, vas a poder acceder a toda la información disponible para tu evolución, aprendiendo a trabajar los patrones y creencias que nos limitan para empezar a experimentar la integración total de tu Ser."
            ]
          },
          requisito: "No necesitás experiencia previa. Solo la intención de empezar.",
          paraQue: [
            "Potenciar todo tu autoconocimiento",
            "Liberarte de patrones que te limitan",
            "Elevar tu consciencia y tu vibración",
            "Sentir la compañía de tus ángeles y guías"
          ],
          temario: [
            "Introducción al Akasha y los Registros",
            "Canalizar. Claris. Tubo de luz. Meditación",
            "Nuestros cuerpos. Los chakras. Sanación akáshica",
            "Técnicas para ingresar a los Registros",
            "Arcángeles, ángeles, guías y guardianes",
            "Ejercicio de liberación. Patrones de interferencia"
          ],
          cursada: [
            "4 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Clases grabadas para que las veas cuando quieras"
          ],
          incluye: [
            "Material teórico–práctico en PDF",
            "Meditaciones guiadas",
            "Certificado digital de Registros Akáshicos Nivel I"
          ]
        },
      },
      {
        numero: "2·3",
        titulo: "Nivel II y III",
        desc: "Con el Nivel II aprendés a abrir los Registros de otras personas y transmitir su información; con el Nivel III, los Registros Universales: de una casa, un negocio, un país.",
        temas: [
          "Cómo acompañar una consulta",
          "Técnicas para abrir los Registros de otros",
          "Puntos de gracia y proceso de sanación",
          "Registros universales y sintonización",
        ],
        cursada: "4 encuentros",
        requisito: "Tener el Nivel I",
        valor: null,
        slug: "registros-akashicos-nivel-2-y-3",
        programa: {
          eyebrow: "Segundo y tercer nivel de",
          titulo: "Registros Akáshicos",
          frase: "Aprendé a ser canal para otras personas y para el Universo entero.",
          bajada: [
            "Aprendé a leer y a abrir los Registros Akáshicos de otras personas y los Registros Universales.",
            "Una práctica de sanación que te invita a recordar tu misión, fortaleciendo tu seguridad y confianza."
          ],
          queEs: {
            titulo: [
              "¿De qué se trata",
              "esta ",
              "profundización?"
            ],
            parrafos: [
              "Aprendemos a ingresar al Libro del Alma de otras personas, para conocer a sus Guías Espirituales, Maestros, Ángel de la Guarda y todos los seres de luz que las acompañan.",
              "Con el segundo nivel, confiando en vos y en tus capacidades, vas a poder transmitir toda esa información a los demás. Con el tercer nivel aprendemos a abrir los Registros Universales: de una casa, un negocio, un país."
            ]
          },
          requisito: "Necesitás tener el Nivel I de Registros Akáshicos. Los cupos son limitados: la formación es personalizada.",
          paraQue: [
            "Potenciar aún más tu canal de luz",
            "Transmitir los mensajes necesarios para la evolución de otras personas, con amor",
            "Sentir más presentes a tus Guías y Ángeles, y profundizar tus claris",
            "Elevar tu consciencia y tu vibración"
          ],
          temario: [
            "Nivel II: cómo acompañar una consulta y sugerencias",
            "Nivel II: formas de limpieza personales y del espacio. Sanación akáshica",
            "Nivel II: técnicas A y B para ingresar a los Registros de otras personas",
            "Nivel II: proceso de sanación, puntos de gracia principales y avanzados",
            "Nivel II: ejercicio de liberación y patrones de interferencia",
            "Nivel III: técnica para ingresar a los Registros propios y universales",
            "Nivel III: preguntas orientativas, reflexiones y sintonización"
          ],
          cursada: [
            "4 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Cupos limitados"
          ],
          incluye: [
            "Manual digital",
            "Certificado digital"
          ]
        },
      },
    ],
  },
  {
    id: "reiki-usui",
    nombre: "Reiki Usui",
    eyebrow: "Formación · Nivel I a Maestría",
    bajada:
      "Técnica japonesa para canalizar la energía Universal a través de la imposición de manos. Un camino por niveles: primero para vos, después para otras personas, hasta la Maestría.",
    modalidad: "Presencial en Córdoba Capital y online en vivo",
    incluye: [
      "Material teórico–práctico en PDF",
      "Meditaciones guiadas",
      "Clases grabadas",
      "Certificado digital de cada nivel",
    ],
    niveles: [
      {
        numero: "1",
        titulo: "Nivel I",
        desc: "Aprendés a canalizar la energía Universal y a usarla con vos: para equilibrar cuerpo, mente y energía, y aliviar el estrés, la ansiedad y el dolor.",
        temas: [
          "Qué es Reiki, su historia y principios",
          "Energía, aura y chakras",
          "Autotratamiento y primer símbolo",
          "Limpiezas personales y de espacios",
          "Reiki para personas, animales y plantas",
        ],
        cursada: "4 encuentros",
        requisito: "No necesitás experiencia previa",
        valor: null,
        slug: "reiki-usui-nivel-1",
        programa: {
          eyebrow: "Primer nivel de",
          titulo: "Reiki Usui",
          frase: "Aprendé a conectar con esta energía Universal para poder sanar y canalizarla en vos.",
          bajada: [
            "Aprendé a canalizar la energía Universal a través de la imposición de manos. Esta herramienta japonesa te va a servir como recurso diario para equilibrar tu cuerpo, aliviar el estrés, la ansiedad y el dolor, y promover la relajación.",
            "En este primer nivel vas a aprender a usarlo con vos misma/o."
          ],
          queEs: {
            titulo: [
              "¿Qué es",
              "el ",
              "Nivel I?"
            ],
            parrafos: [
              "Reiki Nivel I es el inicio de un camino de autoconocimiento y bienestar.",
              "Aprendés a canalizar energía vital universal y a integrarla en tu rutina diaria de forma simple y consciente."
            ]
          },
          requisito: "No necesitás experiencia previa. Solo la intención de empezar.",
          paraQue: [
            "Equilibrar cuerpo, mente y energía",
            "Reducir estrés, ansiedad y tensión",
            "Incorporar prácticas de autocuidado",
            "Conectar con tu energía y tu presencia"
          ],
          temario: [
            "Introducción a la energía y el aura",
            "Qué es Reiki, su historia y principios",
            "Chakras y alineación energética",
            "Autotratamiento y primer símbolo",
            "Limpiezas energéticas personales y de espacios",
            "Reiki aplicado a personas, animales y plantas"
          ],
          cursada: [
            "4 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Clases grabadas para que las veas cuando quieras"
          ],
          incluye: [
            "Material teórico–práctico en PDF",
            "Meditaciones guiadas",
            "Certificado digital de Reiki Nivel I"
          ]
        },
      },
      {
        numero: "2",
        titulo: "Nivel II",
        desc: "Aprendés a hacerle Reiki a otras personas: nuevas técnicas de sanación, consultas 1:1, tratamientos de protección y a distancia.",
        temas: [
          "Teoría de los 5 elementos",
          "Técnicas de protección y limpieza",
          "Símbolos cósmicos y sintonización",
          "Curación a distancia",
          "Técnica del cuaderno y de la caja",
        ],
        cursada: "4 encuentros",
        requisito: "Tener Reiki Nivel I",
        valor: null,
        slug: "reiki-usui-nivel-2",
        programa: {
          eyebrow: "Segundo nivel de",
          titulo: "Reiki Usui",
          frase: "Aprendé a transmitir esta energía Universal para poder ayudar a otras personas en sus procesos.",
          bajada: [
            "Aprendé a armonizar a otras personas con la canalización de la energía Universal. Esta técnica japonesa te va a servir como herramienta para ayudar a otros a equilibrar sus cuerpos, aliviar el estrés, la ansiedad y el dolor.",
            "En este segundo nivel vas a aprender a hacerle Reiki a otras personas."
          ],
          queEs: {
            titulo: [
              "¿Qué es",
              "el ",
              "Nivel II?"
            ],
            parrafos: [
              "Reiki Nivel II es la profundización de un camino de autoconocimiento y bienestar, ampliando tu conocimiento para aplicarlo a las demás personas y colaborar con su armonización.",
              "Vas a aprender a canalizar energía vital universal para otros, distintas técnicas de sanación, cómo son las consultas 1:1 y tratamientos de protección."
            ]
          },
          requisito: "Necesitás tener Reiki Nivel I, y la intención de expandir tu canal y tus conocimientos.",
          paraQue: [
            "Profundizar y potenciar tu canal de energía",
            "Ayudar a la sanación emocional y mental de otros",
            "Incorporar nuevas técnicas de sanación y símbolos",
            "Hacer tratamientos a distancia"
          ],
          temario: [
            "Teoría de los 5 elementos",
            "Técnicas de protección y limpieza",
            "Reiki a otras personas y curación a distancia",
            "Símbolos cósmicos. Sintonización",
            "Tratamientos especiales",
            "Técnica del cuaderno y de la caja"
          ],
          cursada: [
            "4 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Clases grabadas para que las veas cuando quieras"
          ],
          incluye: [
            "Material teórico–práctico en PDF",
            "Meditaciones guiadas",
            "Certificado digital de Reiki Nivel II"
          ]
        },
      },
      {
        numero: "3",
        titulo: "Nivel III",
        desc: "El paso previo a la Maestría: potenciás la energía con el símbolo maestro y sumás el uso de cristales y nuevas técnicas energéticas.",
        temas: [
          "Símbolos maestros y sintonización",
          "Antahkarana, parrillas de Reiki y cruz cósmica",
          "Regresión e interpretación de sueños",
          "Cirugía y proyección astral",
          "Giro de chakras y gran llave",
        ],
        cursada: "8 encuentros",
        requisito: "Tener Reiki Nivel II",
        valor: null,
        slug: "reiki-usui-nivel-3",
        programa: {
          eyebrow: "Tercer nivel de",
          titulo: "Reiki Usui",
          frase: "Sumergite en este paso previo a la Maestría, para profundizar y potenciar la transmisión de la energía Universal.",
          bajada: [
            "Aprendé a potenciar la transmisión de la energía Universal. Esta técnica japonesa te va a servir para profundizar aún más tus conocimientos, disolviendo bloqueos energéticos y abriéndote al flujo de la energía.",
            "En este tercer nivel vas a potenciar la energía Reiki con su símbolo maestro."
          ],
          queEs: {
            titulo: [
              "¿Qué es",
              "el ",
              "Nivel III?"
            ],
            parrafos: [
              "Reiki Nivel III es el paso previo a la Maestría. Es un proceso de realización profundo, donde vas a empezar a reconocer tu poder ilimitado y a potenciar tu capacidad de transmitir esta hermosa energía Universal.",
              "Vas a aprender a potenciar la energía vital universal para vos y para otros, el uso de cristales y nuevas técnicas energéticas."
            ]
          },
          requisito: "Necesitás tener Reiki Nivel II, y la intención de expandir tu canal y tus conocimientos.",
          paraQue: [
            "Profundizar y potenciar aún más tu canal de energía",
            "Ayudar a sanar en el plano espiritual, no solo emocional y mental",
            "Incorporar nuevas técnicas de sanación y símbolos",
            "Sumar técnicas de limpieza y uso de cristales"
          ],
          temario: [
            "Técnicas de limpieza",
            "Símbolos maestros y su sintonización",
            "Antahkarana, parrillas de Reiki y cruz cósmica",
            "Regresión. Interpretación de sueños",
            "Cirugía astral. Proyección astral",
            "Giro de chakras, gran llave. Puntos de liberación de estrés"
          ],
          cursada: [
            "8 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Clases grabadas para que las veas cuando quieras"
          ],
          incluye: [
            "Material teórico–práctico en PDF",
            "Meditaciones guiadas",
            "Certificado digital de Reiki Nivel III"
          ]
        },
      },
      {
        numero: "✦",
        titulo: "Maestría",
        desc: "El último paso del camino de Reiki Usui.",
        proximamente: true,
      },
    ],
  },
  {
    id: "reiki-kundalini",
    nombre: "Reiki Kundalini",
    eyebrow: "Formación · Nivel 1 a Maestría",
    bajada:
      "Una técnica energética para conectar con el fuego de la Kundalini, en la base de tu columna: limpiar y desbloquear tus chakras y reconectar con la fuente divina y tu poder personal.",
    modalidad: "Presencial en Córdoba Capital y online en vivo",
    incluye: [
      "Material teórico–práctico en PDF",
      "Meditaciones guiadas",
      "Clases grabadas",
      "Certificado digital de Reiki Kundalini",
    ],
    niveles: [
      {
        numero: "✦",
        titulo: "Nivel 1, 2, 3 y Maestría",
        desc: "En una sola formación recorrés todos los niveles: limpiás tus chakras y cuerpos energéticos para despertar la energía Kundalini y elevarla desde la base de la columna hasta la coronilla.",
        temas: [
          "Qué es Reiki y Kundalini. Beneficios",
          "Nivel 1: autotratamiento y sanaciones",
          "Nivel 2: curación",
          "Nivel 3: Reiki al ADN, al nacimiento y más",
          "Maestría: activación del canal y sintonizaciones",
          "Limpiezas personales y de espacios",
        ],
        cursada: "4 encuentros",
        requisito: "No necesitás experiencia previa",
        valor: null,
        slug: "reiki-kundalini",
        programa: {
          eyebrow: "Formación",
          titulo: "Reiki Kundalini",
          frase: "Aprendé a conectar con la fuerza espiritual de la Kundalini, reconectando con la fuente divina y tu poder personal.",
          bajada: [
            "Aprendé a canalizar la energía de la Kundalini conectando directamente con el poder de la Tierra. Esta herramienta energética te va a servir para conectar con el fuego de la Kundalini, en la base de tu columna, para limpiar y desbloquear tus chakras.",
            "En esta formación vas a aprender Nivel 1, 2, 3 y Maestría."
          ],
          queEs: {
            titulo: [
              "¿Qué es",
              "el ",
              "Reiki Kundalini?"
            ],
            parrafos: [
              "El Reiki Kundalini es una técnica energética de curación que te ayuda a limpiar tus chakras y cuerpos energéticos, permitiendo el despertar y la elevación de la energía Kundalini desde la base de tu columna vertebral hasta la coronilla, el chakra corona."
            ]
          },
          requisito: "No necesitás experiencia previa. Solo la intención de despertar esta fuerza espiritual.",
          paraQue: [
            "Limpiar y desbloquear los chakras",
            "Rejuvenecimiento físico",
            "Claridad mental",
            "Desarrollo espiritual"
          ],
          temario: [
            "Qué es Reiki y Kundalini. Beneficios",
            "Nivel 1: autotratamiento y sanaciones",
            "Nivel 2: curación",
            "Nivel 3: Reiki al ADN, al nacimiento y más",
            "Maestría: activación del canal y sintonizaciones",
            "Limpiezas energéticas personales y de espacios"
          ],
          cursada: [
            "4 encuentros",
            "Presencial en Córdoba Capital y online, en vivo",
            "Clases grabadas para que las veas cuando quieras"
          ],
          incluye: [
            "Material teórico–práctico en PDF",
            "Meditaciones guiadas",
            "Certificado digital de Reiki Kundalini"
          ]
        },
      },
    ],
  },
];

// Niveles con página propia, en orden: /formaciones/<slug>.
export const programasFormacion = formaciones.flatMap((formacion) =>
  formacion.niveles
    .filter((nivel) => nivel.slug && nivel.programa)
    .map((nivel) => ({ formacion, nivel }))
);

// ─── MEMBRESÍA ────────────────────────────────────────────────────────────────

export const membresiaHeader = {
  eyebrow: "Membresía",
  titulo: ["El proceso no termina", "cuando termina la ", "sesión"],
  texto:
    "La membresía es el espacio para sostener el proceso entre encuentros — con contenido, práctica y comunidad.",
};

// Membresía única: Metanoia, en Klouser.
export const metanoia = {
  tipo: "Membresía de evolución personal",
  nombre: "Metanoia",
  precio: "$40.000",
  periodo: "ARS / mes",
  resumen:
    "Del griego: un cambio profundo en la forma de pensar, sentir y ver la vida. Un espacio para dejar de vivir en automático y aprender a habitar una nueva versión de vos.",
  items: [
    "Cada mes, un portal de evolución con un tema para trabajar",
    "Meditaciones guiadas, afirmaciones, journaling, respiraciones y movimientos suaves",
    "Un encuentro mensual en vivo",
    "Una comunidad que te acompaña y una biblioteca de prácticas recomendadas",
  ],
  nota: "Sin permanencia mínima: cancelás cuando quieras.",
  cta: { label: "Suscribirme", href: "https://klouser.app/group/metanoia-2" },
};

// ─── TESTIMONIOS ─────────────────────────────────────────────────────────────

export const testimoniosHeader = {
  eyebrow: "Testimonios",
  titulo: ["Lo que dicen las que", "ya ", "comenzaron"],
};

export const testimonios = [
  {
    nombre: "Valentina G.",
    cargo: "Sesiones individuales · Reiki & Registros",
    texto:
      "Llegué sin saber bien qué buscar. A las pocas sesiones empecé a ver patrones que venía repitiendo hace años. Jimena tiene una capacidad única para sostener sin invadir.",
  },
  {
    nombre: "Camila R.",
    cargo: "Programa Alquimia",
    texto:
      "El programa Alquimia fue un antes y un después. No solo trabajamos lo emocional — entendí cómo mi historia familiar se estaba expresando en mi cuerpo y en mis vínculos.",
  },
  {
    nombre: "Lucía M.",
    cargo: "Membresía · 6 meses",
    texto:
      "Lo que más valoro es la continuidad. Las clases semanales y el acompañamiento entre sesiones me ayudaron a sostener el proceso en lo cotidiano, no solo en los momentos de crisis.",
  },
  {
    nombre: "Sofía P.",
    cargo: "Tarot Evolutivo & Biodescodificación",
    texto:
      "Vine escéptica y me fui con herramientas reales. El tarot evolutivo me ayudó a ver mis propios movimientos con mucha más claridad.",
  },
  {
    nombre: "Martina D.",
    cargo: "Formación Reiki Nivel I y II",
    texto:
      "La formación fue intensa y profunda. Jimena enseña desde el cuerpo y desde la experiencia — no desde el manual. Aprendí a trabajar energéticamente de una forma que tiene sentido.",
  },
  {
    nombre: "Ana B.",
    cargo: "Constelaciones & Sesión Integradora",
    texto:
      "Después de la constelación entendí cosas de mi familia que cargaba sin saberlo. Fue una sesión que me cambió la perspectiva de manera muy concreta.",
  },
];

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export const faqHeader = {
  eyebrow: "Preguntas frecuentes",
  titulo: ["Todo lo que querés", "saber antes de ", "comenzar"],
};

export const faqs = [
  {
    pregunta: "¿Necesito tener experiencia previa en herramientas holísticas?",
    respuesta:
      "No. Trabajo con personas en distintos momentos del camino — desde quienes no saben nada del mundo holístico hasta quienes llevan años explorándolo. Lo que importa es que algo en vos está buscando un cambio real.",
  },
  {
    pregunta: "¿Las sesiones son presenciales u online?",
    respuesta:
      "Trabajo en ambas modalidades. Las sesiones de Reiki, Constelaciones y Tarot pueden hacerse de forma presencial en Córdoba o vía videollamada. Los Registros Akáshicos y la Biodescodificación funcionan igual de profundo en remoto.",
  },
  {
    pregunta: "¿Cómo sé qué tipo de sesión me conviene?",
    respuesta:
      "No es necesario que lo sepas antes de escribirme. En un primer intercambio te cuento cómo trabajo y juntas vemos qué herramienta tiene más sentido para lo que estás atravesando en este momento.",
  },
  {
    pregunta: "¿Cuánto dura cada sesión individual?",
    respuesta:
      "Las sesiones tienen una duración de entre 60 y 75 minutos, dependiendo del tipo de trabajo. El Programa Alquimia tiene encuentros de 90 minutos.",
  },
  {
    pregunta: "¿Qué incluye la membresía exactamente?",
    respuesta:
      "Metanoia es una membresía mensual: cada mes abrimos un portal de evolución con meditaciones guiadas, afirmaciones, journaling, respiraciones y movimientos suaves, más un encuentro mensual en vivo, una comunidad que te acompaña y una biblioteca de prácticas. No tiene permanencia mínima y podés cancelarla cuando quieras.",
  },
  {
    pregunta: "¿Hay algún compromiso mínimo de tiempo para las formaciones?",
    respuesta:
      "Las formaciones de Reiki (Nivel I y II) se dictan en formato intensivo de fin de semana. La formación de Registros Akáshicos tiene una estructura similar. Te paso el cronograma exacto cuando te contactás.",
  },
];

// ─── PROPUESTA (home) ─────────────────────────────────────────────────────────
// Bloque de la home que presenta la propuesta y lleva a cada sección.

export const propuestaHeader = {
  eyebrow: "La propuesta",
  titulo: ["Distintos caminos", "para un mismo ", "proceso"],
  texto:
    "Según el momento que estés atravesando, podemos trabajar en sesiones individuales, en la práctica de yoga, en una formación o sosteniendo el proceso en el tiempo.",
};

// ─── CIERRE ──────────────────────────────────────────────────────────────────
// Llamado a la acción al final de cada página de sección.

export const cierre = {
  titulo: ["¿Sentís que es ", "tu momento", "?"],
  cta: "Contactame",
};

// ─── WHATSAPP ─────────────────────────────────────────────────────────────────

export const whatsapp = {
  numero: "5493515171023",
  mensaje: "Hola Jimena! Me gustaría saber más sobre tus servicios 🌿",
};

export const whatsappLink = (mensaje: string) =>
  `https://wa.me/${whatsapp.numero}?text=${encodeURIComponent(mensaje)}`;

export const whatsappUrl = whatsappLink(whatsapp.mensaje);

// Mensaje de contacto según la página donde está la persona.
// Si la ruta no figura acá, se usa el mensaje general.
const whatsappMensajesPorSeccion: Record<string, string> = {
  "/sesiones": "Hola Jimena! Me gustaría consultar sobre las sesiones individuales 🌿",
  "/yoga": "Hola Jimena! Me gustaría consultar sobre las clases de yoga 🌿",
  "/formaciones": "Hola Jimena! Me gustaría consultar sobre las formaciones 🌿",
  "/membresias": "Hola Jimena! Me gustaría consultar sobre la membresía Metanoia 🌿",
  "/alquimia": alquimiaPagina.whatsappMensaje,
};

export const whatsappUrlPara = (pathname: string) => {
  const seccion = Object.keys(whatsappMensajesPorSeccion).find((ruta) =>
    pathname.startsWith(ruta)
  );
  return seccion ? whatsappLink(whatsappMensajesPorSeccion[seccion]) : whatsappUrl;
};

// ─── REDES ───────────────────────────────────────────────────────────────────
// Íconos del footer, a la derecha (WhatsApp se agrega siempre).
// Una red con url vacía no se muestra.

export const redes: { red: "instagram" | "facebook" | "youtube" | "tiktok"; label: string; url: string }[] = [
  { red: "instagram", label: "Instagram", url: "https://www.instagram.com/ingenieria.holistica" },
  { red: "facebook", label: "Facebook", url: "https://www.facebook.com/ingenieriaholistica1" },
  { red: "youtube", label: "YouTube", url: "https://www.youtube.com/@ingenieria.holistica" },
  { red: "tiktok", label: "TikTok", url: "https://www.tiktok.com/@ingenieria.holistica" },
];

