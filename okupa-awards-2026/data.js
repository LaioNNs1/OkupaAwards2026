/**
 * OKUPA AWARDS 2026 - Configuración y Datos de Ejemplo
 * Puedes personalizar las categorías, amigos, fotos y fecha límite aquí.
 */

// Los 8 integrantes del grupo
const OKUPAS = [
  { id: "lautaro_leones", name: "Lautaro Leones" },
  { id: "augusto_costantini", name: "Augusto Costantini" },
  { id: "lautaro_ferrero", name: "Lautaro Ferrero" },
  { id: "santiago_reinaldi", name: "Santiago Reinaldi" },
  { id: "tomas_fernandez", name: "Tomas Fernández" },
  { id: "tomas_garbellotto", name: "Tomas Garbellotto" },
  { id: "nacho_pages", name: "Nacho Pages" },
  { id: "joaquin_darsie", name: "Joaquín Darsie" }
];

// Opciones para las categorías en las que se puede votar a cualquiera de los 8
const TODOS_LOS_OKUPAS = OKUPAS.map(o => ({ id: o.id, name: o.name, profiles: [o.id] }));

const OKUPA_DATA = {
  config: {
    editionYear: 2026,
    votingDeadline: "2026-12-31T23:59:59", // Fecha y hora límite para la cuenta regresiva
    // Endpoint que manda cada boleta por mail (función serverless en /api/vote, ver README).
    // Si se deja vacío, no se envía mail y el voto solo queda guardado en el navegador.
    voteEmailEndpoint: "/api/vote",
    // Webhook URL opcional ADICIONAL (Google Sheets Apps Script, Formspree, Make, Zapier, etc.)
    webhookUrl: "",
    storageKeyVoted: "okupa_awards_2026_voted",
    storageKeyVotes: "okupa_awards_2026_user_votes",
    storageKeyVoter: "okupa_awards_2026_voter_name"
  },

  // Lista de amigos del grupo para el selector rápido (también se puede escribir un apodo)
  friends: OKUPAS,

  // Categorías y nominados
  // type: "terna" (premio principal) o "mencion" (mención honorífica)
  // nominees: TODOS_LOS_OKUPAS para votar a cualquiera de los 8, o una lista propia de opciones.
  // En cada opción, subtitle (etiqueta sobre la foto) y desc (texto) son opcionales.
  // Cada nominado puede mostrar su foto de 3 formas (en este orden de prioridad):
  //   1. image: "assets/nominados/mi-foto.jpg"   -> una foto nueva subida a esa carpeta (o una URL)
  //   2. profiles: ["joaquin_darsie"]             -> usa la foto de perfil de ese integrante
  //      profiles: ["agus_id", "lauti_id"]        -> si son varios, arma un collage con sus fotos
  //   3. sin image ni profiles                    -> muestra las iniciales del nominado
  categories: [
    {
      id: "simp",
      type: "terna",
      title: "Simp del Año",
      icon: "heart",
      badgeColor: "gold",
      description: "El que más se arrastró por una mina en todo el 2026.",
      nominees: [
        {
          id: "simp_nacho",
          name: "Nacho Pages",
          desc: "Desviándose \"un poco\" por Altamira.",
          profiles: ["nacho_pages"]
        },
        {
          id: "simp_augusto",
          name: "Augusto Costantini",
          desc: "Dejando tirados a Tomi y Lauti por irse a culear al centro.",
          profiles: ["augusto_costantini"]
        },
        {
          id: "simp_joaco",
          name: "Joaquín Darsie",
          desc: "Por ponerse a culear con la Gordovich a unos metros de donde dormía la mamá.",
          profiles: ["joaquin_darsie"]
        }
      ]
    },
    {
      id: "shippeo",
      type: "mencion",
      title: "Shippeo del Año",
      icon: "heart-handshake",
      badgeColor: "gold",
      description: "La pareja que el grupo más bancó este año.",
      nominees: [
        { id: "shippeo_garbe_pato", name: "Garbe / Pato", profiles: ["tomas_garbellotto"] },
        { id: "shippeo_nacho_altamira", name: "Nacho / Altamira", profiles: ["nacho_pages"] },
        { id: "shippeo_joaco_espanolita", name: "Joaco / La Españolita", profiles: ["joaquin_darsie"] }
      ]
    },
    {
      id: "laburante",
      type: "terna",
      title: "Laburante del Año",
      icon: "briefcase",
      badgeColor: "gold",
      description: "El que más laburó en todo el 2026.",
      nominees: TODOS_LOS_OKUPAS
    },
    {
      id: "pajero",
      type: "terna",
      title: "Pajero del Año",
      icon: "flame",
      badgeColor: "gold",
      description: "Un clásico de los Okupa Awards que vuelve a buscar dueño.",
      nominees: TODOS_LOS_OKUPAS
    },
    {
      id: "juego_de_mesa",
      type: "mencion",
      title: "Juego de Mesa del Año",
      icon: "dice-5",
      badgeColor: "gold",
      description: "El juego que más disfrutamos en las juntadas.",
      nominees: [
        { id: "juego_munchkin", name: "Munchkin" },
        { id: "juego_magical_athlete", name: "Magical Athlete" },
        { id: "juego_monkey_palace", name: "Monkey Palace" },
        { id: "juego_nunatak", name: "Nunatak" }
      ]
    },
    {
      id: "impuntual",
      type: "terna",
      title: "Impuntual del Año",
      icon: "alarm-clock",
      badgeColor: "gold",
      description: "El que siempre está \"llegando en 5\".",
      nominees: TODOS_LOS_OKUPAS
    },
    {
      id: "virgen",
      type: "mencion",
      title: "Virgen del Año",
      icon: "shield",
      badgeColor: "gold",
      description: "Un trofeo que nunca se repitió. ¿Quién hereda la corona?",
      nominees: TODOS_LOS_OKUPAS
    },
    {
      id: "revelacion",
      type: "terna",
      title: "Revelación del Año",
      icon: "sparkles",
      badgeColor: "gold",
      description: "El que más nos sorprendió este año.",
      nominees: TODOS_LOS_OKUPAS
    },
    {
      id: "okupa",
      type: "terna",
      title: "Okupa del Año",
      icon: "crown",
      badgeColor: "gold",
      description: "El premio máximo de la noche.",
      nominees: TODOS_LOS_OKUPAS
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
      avatar: "assets/perfiles/joaquin_darsie.jpg",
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
      avatar: "assets/perfiles/augusto_costantini.jpg",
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
      avatar: "assets/perfiles/tomas_garbellotto.jpg",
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
      avatar: "assets/perfiles/santiago_reinaldi.jpg",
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
      avatar: "assets/perfiles/lautaro_ferrero.jpg",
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
      avatar: "assets/perfiles/nacho_pages.jpg",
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
      avatar: "assets/perfiles/lautaro_leones.jpg",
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
      avatar: "assets/perfiles/tomas_fernandez.jpg",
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
