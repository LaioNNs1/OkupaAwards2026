/**
 * OKUPA AWARDS 2026 - Configuración y Datos de Ejemplo
 * Puedes personalizar las categorías, amigos, fotos y fecha límite aquí.
 */

const OKUPA_DATA = {
  config: {
    editionYear: 2026,
    votingDeadline: "2026-12-31T23:59:59", // Fecha y hora límite para la cuenta regresiva
    // Webhook URL opcional (Google Sheets Apps Script, Formspree, Make, Zapier, etc.)
    // Si se deja vacío, la app guardará los votos localmente y simulará el envío exitoso.
    webhookUrl: "", 
    storageKeyVoted: "okupa_awards_2026_voted",
    storageKeyVotes: "okupa_awards_2026_user_votes",
    storageKeyVoter: "okupa_awards_2026_voter_name"
  },

  // Lista de amigos del grupo para el selector rápido (también se puede escribir un apodo)
  friends: [
    { id: "lautaro_leones", name: "Lautaro Leones" },
    { id: "augusto_costantini", name: "Augusto Costantini" },
    { id: "lautaro_ferrero", name: "Lautaro Ferrero" },
    { id: "santiago_reinaldi", name: "Santiago Reinaldi" },
    { id: "tomas_fernandez", name: "Tomas Fernández" },
    { id: "tomas_garbellotto", name: "Tomas Garbellotto" },
    { id: "nacho_pages", name: "Nacho Pages" },
    { id: "joaquin_darsie", name: "Joaquín Darsie" }
  ],

  // Categorías y nominados
  categories: [
    {
      id: "cat_momento",
      title: "El Momento del Año",
      icon: "trophy",
      badgeColor: "gold",
      description: "Esa anécdota épica que definió nuestro 2026 y quedará en los libros de historia del grupo.",
      nominees: [
        {
          id: "momento_asado",
          name: "El Asado Épico bajo la Tormenta",
          subtitle: "Agus y Franco",
          desc: "Sostuvieron un paraguas sobre la parrilla durante 2 horas para salvar el costillar.",
          image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "momento_escapada",
          name: "La Escapada Relámpago a las 3 AM",
          subtitle: "Todo el grupo",
          desc: "Alguien dijo '¿y si vamos a la playa ya?' y a las 6 AM estábamos viendo el amanecer.",
          image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "momento_rescate",
          name: "El Rescate del Michi Okupa",
          subtitle: "Cami y Nico",
          desc: "Un gatito apareció en la previa, comió jamón, fue bautizado 'Okupita' y ahora es la mascota.",
          image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "momento_karaoke",
          name: "El Concierto Impensado de Karaoke",
          subtitle: "Lauti y Lucas",
          desc: "Cantando temas de Luis Miguel a todo pulmón con una cuchara de micrófono hasta que cayó la policía.",
          image: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=400&auto=format&fit=crop&q=80"
        }
      ]
    },
    {
      id: "cat_fail",
      title: "El Fail del Año",
      icon: "flame",
      badgeColor: "ruby",
      description: "El papelón, blooper o descuido más legendario que no podemos parar de recordar.",
      nominees: [
        {
          id: "fail_audio",
          name: "El Audio al Grupo Equivocado",
          subtitle: "Juani",
          desc: "Se quejó de los planes del finde mandando un audio de 3 minutos al mismo grupo donde estábamos todos.",
          image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "fail_dormido",
          name: "La Siesta en el Parlante del Boliche",
          subtitle: "Mati",
          desc: "Eran las 4:30 AM y se quedó profundamente dormido apoyado en un bafle de 500W con trap al palo.",
          image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "fail_torta",
          name: "Confundir Sal con Azúcar en el Postre",
          subtitle: "Valen",
          desc: "Cocinó unos brownies con sal fina creyendo que era azúcar impalpable. Los comimos igual por respeto.",
          image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "fail_gps",
          name: "El 'Atajo' que nos Mandó al Campo",
          subtitle: "Franco",
          desc: "Aseguró que conocía una calle sin semáforos y terminamos en un camino de tierra sin señal 40 min.",
          image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&auto=format&fit=crop&q=80"
        }
      ]
    },
    {
      id: "cat_mvp",
      title: "MVP del Grupo",
      icon: "award",
      badgeColor: "gold",
      description: "Esa persona que siempre salvó las papas, puso la casa, manejó o mantuvo el espíritu vivo.",
      nominees: [
        {
          id: "mvp_asador",
          name: "Nico (El Maestro Asador)",
          subtitle: "Fuego sagrado",
          desc: "Estuvo al frente de más de 15 asados este año, siempre con la carne a punto y el chimichurri listo.",
          image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "mvp_chofer",
          name: "Lauti (El Conductor Designado)",
          subtitle: "Ruedas de confianza",
          desc: "Manejó ida y vuelta a todos lados, toleró la música desastrosa de todos y nos devolvió sanos y salvos.",
          image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "mvp_casa",
          name: "Sofi (La Anfitriona Suprema)",
          subtitle: "La casa del pueblo",
          desc: "Abrió las puertas de su living para previas, mundiales, partidas de cartas y bajones sin quejarse jamás.",
          image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "mvp_botiquin",
          name: "Cami (La Mamá del Grupo)",
          subtitle: "Seguridad y logística",
          desc: "Lleva siempre ibuprofeno, cargador de celular, toallitas húmedas y agua mineral a todos lados.",
          image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80"
        }
      ]
    },
    {
      id: "cat_frase",
      title: "Frase Célebre del 2026",
      icon: "message-square-quote",
      badgeColor: "gold",
      description: "Citas que marcaron una época y ahora son stickers obligatorios en nuestro WhatsApp.",
      nominees: [
        {
          id: "frase_salgo",
          name: "«Salgo a dar una vuelta y ya vuelvo»",
          subtitle: "Dicha por: Lucas",
          desc: "Apareció 16 horas después desayunando medialunas en otra provincia.",
          image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "frase_copa",
          name: "«La última y nos vamos a dormir, palabra»",
          subtitle: "Dicha por: Nico",
          desc: "Eran las 12:30 AM. La juntada terminó a las 8 de la mañana viendo el noticiero.",
          image: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "frase_tranqui",
          name: "«Tranqui que entra, yo calculo bien el espacio»",
          subtitle: "Dicha por: Mati",
          desc: "Segundos antes de rayar una llanta contra el cordón de la vereda.",
          image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "frase_desenchufar",
          name: "«No toques nada que eso explota»",
          subtitle: "Dicha por: Juani",
          desc: "Refiriéndose a la cafetera eléctrica que simplemente estaba enchufada.",
          image: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=400&auto=format&fit=crop&q=80"
        }
      ]
    },
    {
      id: "cat_anfitrion",
      title: "Mejor Anfitrión / Bajón Legendario",
      icon: "utensils",
      badgeColor: "gold",
      description: "El momento culinario que salvó la noche y alimentó a la manada okupa.",
      nominees: [
        {
          id: "bajon_pizzas",
          name: "Las Pizzas Caseras de la Madrugada",
          subtitle: "Cocina de Sofi",
          desc: "Masa fermentada a mano y 4 variedades recién salidas del horno a las 3:45 AM.",
          image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "bajon_hamburguesas",
          name: "Torneo de Smash Burgers al Disco",
          subtitle: "Parrillada de Lauti",
          desc: "Doble carne, cheddar derretido y panceta crocante para 12 personas sin parar.",
          image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "bajon_picada",
          name: "La Tabla Gigante de Quesos y Salames",
          subtitle: "Aporte de Cami y Valen",
          desc: "Más de un metro de tabla con quesos de campo, aceitunas y panes caseros.",
          image: "https://images.unsplash.com/photo-1621996346565-e3d5d6281744?w=400&auto=format&fit=crop&q=80"
        },
        {
          id: "bajon_helado",
          name: "El Rescate de 3 Kilos de Helado Artesanal",
          subtitle: "Comprado por Juani",
          desc: "Cuando parecía que la noche moría, cayó con pistacho, dulce de leche granizado y sambayón.",
          image: "https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&auto=format&fit=crop&q=80"
        }
      ]
    }
  ],

  // Archivo Histórico / Salón de la Fama
  // Archivo Histórico / Salón de la Fama Oficial (2023, 2024, 2025)
  nostalgiaHistory: [
    {
      year: 2023,
      title: "I Edición - 2023",
      subtitle: "El Nacimiento de la Leyenda Okupa",
      categories: [
        { award: "Okupa del año", winner: "Augusto Costantini", icon: "crown" },
        { award: "Fail del año", winner: "Augusto Costantini", icon: "flame" },
        { award: "Rata del año", winner: "Augusto Costantini", icon: "coins" },
        { award: "Video del año", winner: "Augusto Costantini", icon: "video" },
        { award: "Desaparecido del año", winner: "Lautaro Ferrero", icon: "ghost" },
        { award: "Pollera del año", winner: "Lautaro Ferrero", icon: "heart-crack" },
        { award: "Alcohólico del año", winner: "Tomas Fernández", icon: "beer" },
        { award: "Virgen del año", winner: "Joaquín Darsie", icon: "shield" }
      ],
      mentions: [
        { award: "Lolero del año", winner: "Lautaro Leones" },
        { award: "Pedo del año", winner: "Lautaro Ferrero" },
        { award: "Enano del año", winner: "Tomas Garbellotto" },
        { award: "Darsiada del año", winner: "Joaquín Darsie" },
        { award: "Pajero del año", winner: "Nacho Pages" }
      ]
    },
    {
      year: 2024,
      title: "II Edición - 2024",
      subtitle: "La Consagración de la Tradición",
      categories: [
        { award: "Okupa del año", winner: "Lautaro Leones", icon: "crown" },
        { award: "Fail del año", winner: "Augusto Costantini", icon: "flame" },
        { award: "Desaparecido del año", winner: "Lautaro Ferrero", icon: "ghost" },
        { award: "Pollera del año", winner: "Nacho Pages", icon: "heart-crack" },
        { award: "Virgen del año", winner: "Tomas Garbellotto", icon: "shield" },
        { award: "Revelación del año", winner: "Joaquín Darsie", icon: "sparkles" },
        { award: "Multimedia del año", winner: "Santiago Reinaldi & Joaquín Darsie", icon: "clapperboard" },
        { award: "Jugador de juegos de mesa del año", winner: "Tomas Fernández", icon: "dice-5" }
      ],
      mentions: [
        { award: "Más funable del año", winner: "Augusto Costantini" },
        { award: "Estudioso del año", winner: "Lautaro Ferrero" },
        { award: "Organizador del año", winner: "Santiago Reinaldi" },
        { award: "Llorón del año", winner: "Santiago Reinaldi" },
        { award: "Busca Excusas del año", winner: "Nacho Pages" },
        { award: "Pajero del año", winner: "Joaquín Darsie" },
        { award: "Enano del año", winner: "Joaquín Darsie" }
      ]
    },
    {
      year: 2025,
      title: "III Edición - 2025",
      subtitle: "La Noche de Oro",
      categories: [
        { award: "Okupa del año", winner: "Santiago Reinaldi", icon: "crown" },
        { award: "Pollera del año", winner: "Santiago Reinaldi & Nacho Pages (Empate)", icon: "heart-crack" },
        { award: "Virgen del año", winner: "Lautaro Leones", icon: "shield" },
        { award: "Revelación del año", winner: "Tomas Garbellotto", icon: "sparkles" },
        { award: "Enano definitivo", winner: "Tomas Garbellotto", icon: "ruler" },
        { award: "Shippeo del año", winner: "Tomas Garbellotto", icon: "heart-handshake" },
        { award: "Fail / Momento del año", winner: "Joaquín Darsie", icon: "flame" },
        { award: "Desaparecido del año", winner: "Joaquín Darsie", icon: "ghost" }
      ],
      mentions: [
        { award: "Quejoso del año", winner: "Santiago Reinaldi" },
        { award: "Audio del año", winner: "Tomas Fernández" },
        { award: "Pajero del año", winner: "Joaquín Darsie" }
      ]
    }
  ],

  // Perfiles de los 8 integrantes del grupo con sus hitos oficiales
  profiles: [
    {
      id: "joaquin_darsie",
      name: "Joaquín Darsie",
      alias: "El Rey del Palmarés",
      role: "Líder histórico en reconocimientos (9 galardones)",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 5,
      mentionsCount: 4,
      totalAwards: 9,
      awards: [
        { title: "Virgen del año 2023", isMention: false },
        { title: "Multimedia del año 2024", isMention: false },
        { title: "Revelación del año 2024", isMention: false },
        { title: "Fail/Momento del año 2025", isMention: false },
        { title: "Desaparecido del año 2025", isMention: false },
        { title: "Darsiada del año 2023", isMention: true },
        { title: "Pajero del año 2024", isMention: true },
        { title: "Enano del año 2024", isMention: true },
        { title: "Pajero del año 2025", isMention: true }
      ],
      bio: "Récord absoluto de distinciones en la historia de los Okupa. Dueño de su propio término oficial ('Darsiada') y bicampeón de Pajero."
    },
    {
      id: "augusto_costantini",
      name: "Augusto Costantini",
      alias: "El Cuadruplete 2023",
      role: "Récord histórico de premios en una misma noche",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 5,
      mentionsCount: 1,
      totalAwards: 6,
      awards: [
        { title: "Okupa del año 2023", isMention: false },
        { title: "Fail del año 2023", isMention: false },
        { title: "Rata del año 2023", isMention: false },
        { title: "Video del año 2023", isMention: false },
        { title: "Fail del año 2024", isMention: false },
        { title: "Más funable del año 2024", isMention: true }
      ],
      bio: "Consagrado primer Okupa del Año en 2023 barriendo con 4 categorías en una sola gala. Bicampeón invicto del Fail del Año."
    },
    {
      id: "tomas_garbellotto",
      name: "Tomas Garbellotto",
      alias: "El Enano Definitivo",
      role: "Tetracampeón de Categorías",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 4,
      mentionsCount: 1,
      totalAwards: 5,
      awards: [
        { title: "Virgen del año 2024", isMention: false },
        { title: "Revelación del año 2025", isMention: false },
        { title: "Enano definitivo 2025", isMention: false },
        { title: "Shippeo del año 2025", isMention: false },
        { title: "Enano del año 2023", isMention: true }
      ],
      bio: "Ganó la legendaria batalla de alturas consagrándose 'Enano Definitivo 2025', sumando además Revelación y Shippeo del Año."
    },
    {
      id: "santiago_reinaldi",
      name: "Santiago Reinaldi",
      alias: "El Organizador Supremo",
      role: "Okupa del Año 2025",
      avatar: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 3,
      mentionsCount: 3,
      totalAwards: 6,
      awards: [
        { title: "Multimedia del año 2024", isMention: false },
        { title: "Pollera del año 2025 (empate)", isMention: false },
        { title: "Okupa del año 2025", isMention: false },
        { title: "Organizador del año 2024", isMention: true },
        { title: "Llorón del año 2024", isMention: true },
        { title: "Quejoso del año 2025", isMention: true }
      ],
      bio: "Vigente Okupa del Año 2025. Pone orden, organiza las fechas y aunque se queje y llore, mantiene viva la maquinaria del grupo."
    },
    {
      id: "lautaro_ferrero",
      name: "Lautaro Ferrero",
      alias: "El Fantasma Pollera",
      role: "Bicampeón de Desaparecido",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 3,
      mentionsCount: 2,
      totalAwards: 5,
      awards: [
        { title: "Desaparecido del año 2023", isMention: false },
        { title: "Pollera del año 2023", isMention: false },
        { title: "Desaparecido del año 2024", isMention: false },
        { title: "Pedo del año 2023", isMention: true },
        { title: "Estudioso del año 2024", isMention: true }
      ],
      bio: "Récord histórico de ausencias consecutivas ganando Desaparecido 2023 y 2024. Cuando no estudia, desaparece por causas del corazón."
    },
    {
      id: "nacho_pages",
      name: "Nacho Pages",
      alias: "El Rey de la Pollera",
      role: "Bicampeón de Pollera (2024 & 2025)",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 2,
      mentionsCount: 2,
      totalAwards: 4,
      awards: [
        { title: "Pollera del año 2024", isMention: false },
        { title: "Pollera del año 2025 (empate)", isMention: false },
        { title: "Pajero del año 2023", isMention: true },
        { title: "Busca Excusas del año 2024", isMention: true }
      ],
      bio: "Monarca absoluto de la categoría Pollera del Año con dos coronaciones consecutivas y un máster en buscar excusas para no salir."
    },
    {
      id: "lautaro_leones",
      name: "Lautaro Leones",
      alias: "El Okupa Gamer",
      role: "Okupa del Año 2024",
      avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 2,
      mentionsCount: 1,
      totalAwards: 3,
      awards: [
        { title: "Okupa del año 2024", isMention: false },
        { title: "Virgen del año 2025", isMention: false },
        { title: "Lolero del año 2023", isMention: true }
      ],
      bio: "Coronado Okupa del Año en 2024 tras pasar de Lolero empedernido a consagrarse en la gala. Heredero de la Virginidad 2025."
    },
    {
      id: "tomas_fernandez",
      name: "Tomas Fernández",
      alias: "El Estratega de Copas",
      role: "Maestro de Juegos de Mesa",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
      categoriesCount: 2,
      mentionsCount: 1,
      totalAwards: 3,
      awards: [
        { title: "Alcohólico del año 2023", isMention: false },
        { title: "Jugador de juegos de mesa del año 2024", isMention: false },
        { title: "Audio del año 2025", isMention: true }
      ],
      bio: "Ganador inaugural de Alcohólico 2023 que reconvirtió su talento para coronarse estratega de juegos de mesa y rey de audios bizarros."
    }
  ],

  // Rankings y Estadísticas Generales Consolidadas
  rankings: {
    stats: [
      { label: "Ediciones Celebradas", value: "3", sub: "2023, 2024, 2025", icon: "calendar" },
      { label: "Integrantes Oficiales", value: "8", sub: "La Manada Okupa", icon: "users" },
      { label: "Categorías Consagradas", value: "24", sub: "Estatillas oficiales", icon: "trophy" },
      { label: "Menciones Honoríficas", value: "15", sub: "Distinciones históricas", icon: "medal" }
    ],
    leaderboard: [
      { rank: 1, name: "Joaquín Darsie", categories: 5, mentions: 4, total: 9, badge: "Líder Absoluto", medal: "gold" },
      { rank: 2, name: "Augusto Costantini", categories: 5, mentions: 1, total: 6, badge: "Cuadruplete 2023", medal: "silver" },
      { rank: 3, name: "Tomas Garbellotto", categories: 4, mentions: 1, total: 5, badge: "Enano Definitivo", medal: "bronze" },
      { rank: 4, name: "Santiago Reinaldi", categories: 3, mentions: 3, total: 6, badge: "Okupa 2025", medal: "#4" },
      { rank: 5, name: "Lautaro Ferrero", categories: 3, mentions: 2, total: 5, badge: "Bicampeón Desaparecido", medal: "#5" },
      { rank: 6, name: "Nacho Pages", categories: 2, mentions: 2, total: 4, badge: "Bicampeón Pollera", medal: "#6" },
      { rank: 7, name: "Lautaro Leones", categories: 2, mentions: 1, total: 3, badge: "Okupa 2024", medal: "#7" },
      { rank: 8, name: "Tomas Fernández", categories: 2, mentions: 1, total: 3, badge: "Estratega Alcohólico", medal: "#8" }
    ],
    curiosities: [
      {
        title: "👑 La Corona del 'Okupa del Año'",
        desc: "El premio máximo ha cambiado de manos en cada edición: Augusto Costantini (2023), Lautaro Leones (2024) y Santiago Reinaldi (2025). ¿Quién se coronará en 2026?"
      },
      {
        title: "👗 La Dinastía Pollera",
        desc: "Inaugurada por Lautaro Ferrero en 2023, dominada por Nacho Pages en 2024, y sellada con un empate histórico entre Nacho Pages y Santiago Reinaldi en 2025."
      },
      {
        title: "👻 El Misterio de los Desaparecidos",
        desc: "Lautaro Ferrero ganó dos años consecutivos (2023 y 2024). En 2025 cedió el trono a Joaquín Darsie, quien desapareció con honores."
      },
      {
        title: "👶 La Sagrada Virginidad",
        desc: "Un trofeo que no se repite: Joaquín Darsie (2023) -> Tomas Garbellotto (2024) -> Lautaro Leones (2025)."
      },
      {
        title: "📏 La Batalla de los Enanos",
        desc: "Tomas Garbellotto ganó la mención en 2023, Joaquín Darsie se la robó en 2024, pero Tomas Garbellotto se consagró como 'Enano Definitivo' en 2025."
      }
    ]
  }
};

if (typeof window !== "undefined") {
  window.OKUPA_DATA = OKUPA_DATA;
}
