/* ==========================================================================
   Proyectos del portafolio
   --------------------------------------------------------------------------
   Para añadir un proyecto, copia uno de los bloques de PROJECTS, cambia los
   datos y guarda. No hay que tocar el HTML ni el CSS. El orden de la lista es
   el orden en que aparecen.

   Campos de cada proyecto:
     id           identificador único (sin espacios)
     name         nombre visible
     featured     true → tarjeta grande a todo el ancho
     kind         tipo de proyecto, en { es, en }
     description  texto en { es, en }
     points       (opcional) puntos destacados, en { es: [], en: [] }
     note         (opcional) aclaración en { es, en }
     tech         tecnologías que se muestran en la tarjeta
     filters      con qué opciones del filtro aparece (ids de FILTERS)
     repo         URL del repositorio
     demo         (opcional) URL de una demo en vivo
     media        'desktop' → capturas de ventana con miniaturas
                  'phone'   → una o dos capturas verticales de móvil
                  'none'    → sin capturas: se muestra un boceto ilustrativo
     images       capturas, en assets/img/projects/:
                  { src, thumb, width, height, alt: {es,en}, caption: {es,en} }

   En los textos no uses comillas dobles rectas ("); usa « » o “ ”.
   ========================================================================== */

/* Opciones del filtro por tecnología (además de «Todos»).
   Una opción sin proyectos aparece con un 0 hasta que publiques alguno. */
const FILTERS = [
  { id: 'kotlin', label: 'Kotlin' },
  { id: 'java',   label: 'Java' },
  { id: 'oracle', label: 'Oracle / PL/SQL' },
  { id: 'php',    label: 'PHP' },
  { id: 'web',    label: 'Web' }
];

const PROJECTS = [
  {
    id: 'hunted',
    name: 'HUNTED',
    featured: true,
    kind: { es: 'Videojuego web multijugador · Proyecto de 2.º de DAM', en: 'Multiplayer web game · 2nd-year DAM project' },
    description: {
      es: 'Juego online de persecución e infección para navegador, en ordenador y móvil. Un jugador empieza como monstruo y cada superviviente que atrapa se une a la cacería; los supervivientes ganan si completan el Ritual del mapa antes de que acabe el tiempo.',
      en: 'Online chase-and-infection game for the browser, on desktop and mobile. One player starts as the monster and every survivor it catches joins the hunt; survivors win if they complete the map\'s Ritual before time runs out.'
    },
    points: {
      es: [
        'De 2 a 6 jugadores por sala, con bots de tres niveles y tres mapas generados al azar: bosque, instituto y ciudad.',
        'Servidor autoritativo en tiempo real: valida capturas y movimiento; el cliente usa predicción e interpolación.',
        'Objetos, habilidades, escondites, un sistema de logros y estadísticas guardadas en SQLite.',
        'Gráficos y sonidos generados por código, sin recursos con derechos de autor; con pruebas de integración y desplegado en la web.'
      ],
      en: [
        '2 to 6 players per room, bots at three levels and three randomly generated maps: forest, school and city.',
        'Authoritative real-time server: it validates captures and movement; the client uses prediction and interpolation.',
        'Items, abilities, hiding spots, an achievement system and stats stored in SQLite.',
        'Graphics and sounds generated in code, no copyrighted assets; with integration tests and deployed on the web.'
      ]
    },
    tech: ['JavaScript', 'Phaser 3', 'Node.js', 'Socket.IO', 'SQLite'],
    filters: ['web'],
    repo: 'https://github.com/madebydani/multiplayer-game-project',
    demo: 'https://hunted-game.onrender.com/',
    media: 'desktop',
    images: [
      {
        src: 'assets/img/projects/hunted-menu.webp',
        thumb: 'assets/img/projects/hunted-menu-800.webp',
        width: 1280, height: 720,
        caption: { es: 'Pantalla de título', en: 'Title screen' },
        alt: { es: 'Pantalla de título de HUNTED con el monstruo de cornamenta ante la luna roja y el menú de juego.', en: 'HUNTED title screen with the antlered monster in front of the red moon and the game menu.' }
      },
      {
        src: 'assets/img/projects/hunted-sala.webp',
        thumb: 'assets/img/projects/hunted-sala-800.webp',
        width: 1280, height: 720,
        caption: { es: 'Partida rápida', en: 'Quick match' },
        alt: { es: 'Sala de espera de una partida rápida con el código de sala, la lista de jugadores y los ajustes de bots, mapa y duración.', en: 'Quick match lobby with the room code, player list and bot, map and duration settings.' }
      },
      {
        src: 'assets/img/projects/hunted-unirse.webp',
        thumb: 'assets/img/projects/hunted-unirse-800.webp',
        width: 1600, height: 900,
        caption: { es: 'Unirse a partida', en: 'Join a game' },
        alt: { es: 'Pantalla para unirse a una partida con el código de la sala, con el monstruo sosteniendo el cartel.', en: 'Join screen with the room code field, with the monster holding the sign.' }
      },
      {
        src: 'assets/img/projects/hunted-historia.webp',
        thumb: 'assets/img/projects/hunted-historia-800.webp',
        width: 1280, height: 720,
        caption: { es: 'Historia del monstruo', en: 'Monster story' },
        alt: { es: 'El superviviente sentado en un tocón junto a la hoguera, con el libro «Historia del monstruo» al lado.', en: 'The survivor sitting on a stump by the campfire, next to the book “Historia del monstruo”.' }
      },
      {
        src: 'assets/img/projects/hunted-cronicas.webp',
        thumb: 'assets/img/projects/hunted-cronicas-800.webp',
        width: 1280, height: 720,
        caption: { es: 'Logros', en: 'Achievements' },
        alt: { es: 'Pantalla de Crónicas del superviviente con las insignias de logros y el contador de progreso.', en: 'Survivor Chronicles screen with achievement badges and a progress counter.' }
      },
      {
        src: 'assets/img/projects/hunted-game.webp',
        thumb: 'assets/img/projects/hunted-game-800.webp',
        width: 1600, height: 899,
        caption: { es: 'Partida en el bosque', en: 'In the forest' },
        alt: { es: 'Vista cenital de un bosque oscuro con el monstruo junto a una hoguera, el marcador del Ritual, el minimapa y las habilidades.', en: 'Top-down view of a dark forest with the monster by a campfire, the Ritual tracker, minimap and abilities.' }
      },
      {
        src: 'assets/img/projects/hunted-ciudad.webp',
        thumb: 'assets/img/projects/hunted-ciudad-800.webp',
        width: 1600, height: 902,
        caption: { es: 'Partida en la ciudad', en: 'In the city' },
        alt: { es: 'Superviviente en la ciudad derrumbada, con la plaza, las flechas de evacuación y el círculo del Ritual.', en: 'Survivor in the ruined city, with the square, evacuation arrows and the Ritual circle.' }
      },
      {
        src: 'assets/img/projects/hunted-mergo.webp',
        thumb: 'assets/img/projects/hunted-mergo-800.webp',
        width: 1600, height: 1214,
        caption: { es: 'Combate secreto', en: 'Secret fight' },
        alt: { es: 'Combate contra Mergo en dificultad Hardcore, con la barra de vida del jefe, las manos y las balas.', en: 'Fight against Mergo on Hardcore difficulty, with the boss health bar, hands and bullets.' }
      }
    ]
  },

  {
    id: 'fitness-app',
    name: 'FitnessApp',
    kind: { es: 'App Android · En desarrollo', en: 'Android app · In progress' },
    description: {
      es: 'App de fitness con perfil de usuario editable, seguimiento del peso y cálculo del IMC. Navegación inferior entre secciones y datos guardados en el dispositivo.',
      en: 'Fitness app with an editable user profile, weight tracking and BMI calculation. Bottom navigation between sections, with data stored on the device.'
    },
    note: {
      es: 'La sección de entrenamientos todavía está en construcción.',
      en: 'The training section is still under construction.'
    },
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Navigation Compose'],
    filters: ['kotlin'],
    repo: 'https://github.com/madebydani/FitnessApp',
    media: 'phone',
    images: [
      {
        src: 'assets/img/projects/fitnessapp-perfil.webp',
        width: 540, height: 1200,
        caption: { es: 'Perfil', en: 'Profile' },
        alt: { es: 'Pantalla de perfil con foto, nombre, correo, edad, género, altura, peso y objetivo principal.', en: 'Profile screen with photo, name, email, age, gender, height, weight and main goal.' }
      },
      {
        src: 'assets/img/projects/fitnessapp-seguiment.webp',
        width: 540, height: 1200,
        caption: { es: 'Seguimiento', en: 'Tracking' },
        alt: { es: 'Pantalla de seguimiento con peso actual, peso objetivo, IMC y formulario para registrar un peso.', en: 'Tracking screen with current weight, target weight, BMI and a form to log a weight.' }
      }
    ]
  },

  {
    id: 'calculadora-imc',
    name: 'CalculadoraIMC',
    kind: { es: 'App Android · Proyecto de clase', en: 'Android app · Class project' },
    description: {
      es: 'Calculadora del Índice de Masa Corporal. El proyecto recoge la evolución de una interfaz Material 3 básica a un diseño propio más cuidado, con paleta personalizada e indicadores animados.',
      en: 'Body Mass Index calculator. The project shows the evolution from a basic Material 3 interface to a more polished custom design, with its own colour palette and animated indicators.'
    },
    tech: ['Kotlin', 'Jetpack Compose', 'Material 3'],
    filters: ['kotlin'],
    repo: 'https://github.com/madebydani/CalculadoraIMC',
    media: 'phone',
    images: [
      {
        src: 'assets/img/projects/calculadora-imc-basic.webp',
        width: 362, height: 783,
        caption: { es: 'Antes', en: 'Before' },
        alt: { es: 'Primera versión de la calculadora con una interfaz Material 3 básica.', en: 'First version of the calculator with a basic Material 3 interface.' }
      },
      {
        src: 'assets/img/projects/calculadora-imc-pro.webp',
        width: 381, height: 807,
        caption: { es: 'Después', en: 'After' },
        alt: { es: 'Versión rediseñada: tema oscuro, selector de peso circular y botón con degradado.', en: 'Redesigned version: dark theme, circular weight selector and a gradient button.' }
      }
    ]
  },

  {
    id: 'dado',
    name: 'Dado',
    kind: { es: 'App Android · Proyecto de aprendizaje', en: 'Android app · Learning project' },
    description: {
      es: 'Simulador de un dado de seis caras: un toque y sale un resultado al azar. Con gráficos propios para cada cara y un diseño que se adapta a cualquier pantalla.',
      en: 'A six-sided dice simulator: one tap and you get a random result. With custom graphics for each face and a layout that adapts to any screen.'
    },
    tech: ['Kotlin', 'XML', 'ConstraintLayout'],
    filters: ['kotlin'],
    repo: 'https://github.com/madebydani/Dado',
    media: 'phone',
    images: [
      {
        src: 'assets/img/projects/dado.webp',
        width: 375, height: 802,
        alt: { es: 'Pantalla de la app con un dado y el botón «Lanzar dado».', en: 'App screen with a dice and the “Lanzar dado” (roll) button.' }
      }
    ]
  }
];
