// Nebula: companion script for the Nebula Spicetify theme.
// Publishes the current cover/colors/playback state as CSS variables and data
// attributes on <html>, and adds the welcome screen, card tilt, settings and lyrics.
(function nebula() {
  const VERSION = "2.0.0";
  const root = document.documentElement;
  // Loaded late (e.g. by the Marketplace, after the UI is already visible):
  // the welcome then covers the screen itself instead of hiding the panels.
  const lateLoad = performance.now() > 6000;

  const safe = (name, fn) => {
    try { return fn(); } catch (err) { console.warn(`[Nebula] ${name} failed:`, err); }
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  // ---------- Locale ----------
  const spotifyLocale = () => {
    const raw = window.Spicetify?.Locale?.getLocale?.() || root.lang || navigator.language || "en";
    return String(raw).toLowerCase();
  };
  const lang = () => spotifyLocale().split(/[-_]/)[0];

  const GREETINGS = {
    en: ["Good night", "Good morning", "Good afternoon", "Good evening"],
    es: ["Buenas noches", "Buenos días", "Buenas tardes", "Buenas noches"],
    pt: ["Boa noite", "Bom dia", "Boa tarde", "Boa noite"],
    fr: ["Bonne nuit", "Bonjour", "Bon après-midi", "Bonsoir"],
    de: ["Gute Nacht", "Guten Morgen", "Guten Tag", "Guten Abend"],
    it: ["Buonanotte", "Buongiorno", "Buon pomeriggio", "Buonasera"],
    nl: ["Goedenacht", "Goedemorgen", "Goedemiddag", "Goedenavond"],
    sv: ["God natt", "God morgon", "God eftermiddag", "God kväll"],
    pl: ["Dobranoc", "Dzień dobry", "Dzień dobry", "Dobry wieczór"],
    tr: ["İyi geceler", "Günaydın", "Tünaydın", "İyi akşamlar"],
    ru: ["Доброй ночи", "Доброе утро", "Добрый день", "Добрый вечер"],
    uk: ["Доброї ночі", "Доброго ранку", "Добрий день", "Добрий вечір"],
    id: ["Selamat malam", "Selamat pagi", "Selamat siang", "Selamat malam"],
    ja: ["おやすみなさい", "おはようございます", "こんにちは", "こんばんは"],
    ko: ["좋은 밤 되세요", "좋은 아침이에요", "좋은 오후예요", "좋은 저녁이에요"],
    zh: ["晚安", "早上好", "下午好", "晚上好"],
    hi: ["शुभ रात्रि", "सुप्रभात", "नमस्कार", "शुभ संध्या"],
    ar: ["تصبح على خير", "صباح الخير", "مساء الخير", "مساء الخير"],
  };

  const TEXT = {
    en: {
      lyrics: "Lyrics", expand: "Full screen", close: "Close", none: "No lyrics for this song",
      loading: "Loading lyrics…", unsynced: "These lyrics aren't synced", save: "Save to Liked Songs",
      settings: "Nebula settings",
      secLook: "Appearance", secHome: "Home", secBg: "Background", secPanel: "Right panel", secLyrics: "Lyrics",
      style: "Style", styleHint: "Aurora v1: purple glass, violet aurora, gradient titles and a glowing player line.",
      styleNebula: "Nebula", styleAurora: "Aurora v1",
      tone: "Tone", toneHint: "How dark the background and panels are.",
      toneNormal: "Normal", toneDark: "Dark", toneBlack: "OLED", toneFrost: "Frost", artist: "Artist",
      welcome: "Welcome", welcomeHint: "A greeting with your name when Spotify opens.",
      calm: "Respect reduced motion", calmHint: "Turn animations off when the system asks for reduced motion.",
      homeHero: "Home header", homeHeroHint: "Your profile photo and greeting at the top of Home.",
      bg: "Background", bgHint: "Dynamic: moving cover, breathing aurora and twinkling stars (like v1).",
      bgStatic: "Static", bgDynamic: "Dynamic",
      meteors: "Shooting stars", meteorsHint: "Now and then a star crosses the screen.",
      fx: "Extra effects", fxHint: "Breathing halo and slow zoom on artist photos.",
      npv: "Now playing", npvHint: "Cover with progress ring, or Spotify's video/canvas when the song has one.",
      npvRing: "Cover + ring", npvVideo: "Video / canvas",
      useLyrics: "Nebula lyrics", useLyricsHint: "Turn off to use Spotify's or another extension's lyrics.",
      panelLyrics: "Lyrics in right panel", panelLyricsHint: "Synced lyrics under the cover.",
      karaoke: "Karaoke", karaokeHint: "How the current line fills up while it's sung.",
      kLetter: "By letter", kWord: "By word", kOff: "Off",
      accent: "Accent color", accentHint: "White, or a color taken from the cover for bars, ring and highlights.",
      accentWhite: "White", accentCover: "From cover",
      lyricsSize: "Lyrics size", lyricsSizeHint: "Text size of Nebula lyrics.",
      focus: 'Focused panel', focusHint: 'Under the cover and lyrics, keeps only what plays next: hides related videos, About the artist and credits.',
      volume: "Volume",
      upNext: "Up next", textSize: "Text size", like: "Save to Liked Songs", shuffle: "Shuffle", repeat: "Repeat",
      clean: "Hide promotions", cleanHint: "Hides the Jam invite, the recommendations notice and upgrade or install buttons.",
      sizeS: "Small", sizeM: "Medium", sizeL: "Large",
      layout: "Layout", layoutHint: "Studio: navigation in the sidebar, rounder panels and cards, a bigger player.",
      layoutClassic: "Classic", layoutStudio: "Studio",
      navHome: "Home", navSearch: "Search", navLiked: "Liked Songs", navRecents: "Recents",
      reset: "Reset to defaults", fullscreen: "Full screen (F)",
    },
    es: {
      lyrics: "Letras", expand: "Pantalla completa", close: "Cerrar", none: "Esta canción no tiene letra",
      loading: "Cargando letra…", unsynced: "Esta letra no está sincronizada", save: "Guardar en Tus me gusta",
      settings: "Ajustes de Nebula",
      secLook: "Apariencia", secHome: "Inicio", secBg: "Fondo", secPanel: "Panel derecho", secLyrics: "Letras",
      style: "Estilo", styleHint: "Aurora v1: cristal morado, aurora violeta, títulos con degradado y línea brillante en el reproductor.",
      styleNebula: "Nebula", styleAurora: "Aurora v1",
      tone: "Tono", toneHint: "Qué tan oscuros son el fondo y los paneles.",
      toneNormal: "Normal", toneDark: "Oscuro", toneBlack: "OLED", toneFrost: "Esmerilado", artist: "Artista",
      welcome: "Bienvenida", welcomeHint: "Un saludo con tu nombre al abrir Spotify.",
      calm: "Respetar movimiento reducido", calmHint: "Desactiva las animaciones si el sistema pide reducir el movimiento.",
      homeHero: "Cabecera de inicio", homeHeroHint: "Tu foto de perfil y un saludo arriba en Inicio.",
      bg: "Fondo", bgHint: "Dinámico: portada en movimiento, aurora que respira y estrellas que titilan (como la v1).",
      bgStatic: "Estático", bgDynamic: "Dinámico",
      meteors: "Estrellas fugaces", meteorsHint: "De vez en cuando una estrella cruza la pantalla.",
      fx: "Efectos extra", fxHint: "Halo que respira y zoom lento en fotos de artista.",
      npv: "Reproduciendo", npvHint: "Portada con anillo de progreso, o el vídeo/canvas de Spotify si la canción lo tiene.",
      npvRing: "Portada + anillo", npvVideo: "Vídeo / canvas",
      useLyrics: "Letras Nebula", useLyricsHint: "Desactívalo para usar las letras de Spotify u otra extensión.",
      panelLyrics: "Letras en el panel derecho", panelLyricsHint: "Letra sincronizada bajo la portada.",
      karaoke: "Karaoke", karaokeHint: "Cómo se llena la línea actual mientras se canta.",
      kLetter: "Por letra", kWord: "Por palabra", kOff: "Desactivado",
      accent: "Color de acento", accentHint: "Blanco, o un color sacado de la portada para barras, anillo y resaltados.",
      accentWhite: "Blanco", accentCover: "De la portada",
      lyricsSize: "Tamaño de la letra", lyricsSizeHint: "Tamaño del texto en las letras Nebula.",
      focus: 'Panel enfocado', focusHint: 'Bajo la portada y la letra deja solo lo que suena después: oculta vídeos relacionados, Sobre el artista y créditos.',
      volume: "Volumen",
      upNext: "A continuación", textSize: "Tamaño del texto", like: "Guardar en Tus me gusta", shuffle: "Aleatorio", repeat: "Repetir",
      clean: "Ocultar promociones", cleanHint: "Oculta la invitación a Jam, el aviso de recomendaciones y los botones de mejorar plan o instalar.",
      sizeS: "Pequeño", sizeM: "Mediano", sizeL: "Grande",
      layout: "Diseño", layoutHint: "Studio: navegación en la barra lateral, paneles y tarjetas más redondos y un reproductor más grande.",
      layoutClassic: "Clásico", layoutStudio: "Studio",
      navHome: "Inicio", navSearch: "Buscar", navLiked: "Tus me gusta", navRecents: "Recientes",
      reset: "Restablecer ajustes", fullscreen: "Pantalla completa (F)",
    },
    pt: {
      lyrics: "Letras", expand: "Tela cheia", close: "Fechar", none: "Esta música não tem letra",
      loading: "Carregando letra…", unsynced: "Esta letra não está sincronizada", save: "Salvar em Músicas Curtidas",
      settings: "Ajustes do Nebula",
      secLook: "Aparência", secHome: "Início", secBg: "Fundo", secPanel: "Painel direito", secLyrics: "Letras",
      style: "Estilo", styleHint: "Aurora v1: vidro roxo, aurora violeta, títulos em degradê e linha brilhante no player.",
      styleNebula: "Nebula", styleAurora: "Aurora v1",
      tone: "Tom", toneHint: "O quão escuros são o fundo e os painéis.",
      toneNormal: "Normal", toneDark: "Escuro", toneBlack: "OLED", toneFrost: "Fosco", artist: "Artista",
      welcome: "Boas-vindas", welcomeHint: "Uma saudação com seu nome ao abrir o Spotify.",
      calm: "Respeitar movimento reduzido", calmHint: "Desliga as animações quando o sistema pede menos movimento.",
      homeHero: "Cabeçalho do início", homeHeroHint: "Sua foto de perfil e uma saudação no topo do Início.",
      bg: "Fundo", bgHint: "Dinâmico: capa em movimento, aurora pulsando e estrelas cintilando (como a v1).",
      bgStatic: "Estático", bgDynamic: "Dinâmico",
      meteors: "Estrelas cadentes", meteorsHint: "De vez em quando uma estrela cruza a tela.",
      fx: "Efeitos extras", fxHint: "Halo pulsando e zoom lento nas fotos de artista.",
      npv: "Tocando agora", npvHint: "Capa com anel de progresso, ou o vídeo/canvas do Spotify quando houver.",
      npvRing: "Capa + anel", npvVideo: "Vídeo / canvas",
      useLyrics: "Letras Nebula", useLyricsHint: "Desative para usar as letras do Spotify ou de outra extensão.",
      panelLyrics: "Letras no painel direito", panelLyricsHint: "Letra sincronizada sob a capa.",
      karaoke: "Karaokê", karaokeHint: "Como a linha atual se preenche enquanto é cantada.",
      kLetter: "Por letra", kWord: "Por palavra", kOff: "Desligado",
      accent: "Cor de destaque", accentHint: "Branco, ou uma cor tirada da capa para barras, anel e destaques.",
      accentWhite: "Branco", accentCover: "Da capa",
      lyricsSize: "Tamanho da letra", lyricsSizeHint: "Tamanho do texto nas letras Nebula.",
      focus: 'Painel focado', focusHint: 'Abaixo da capa e da letra, mantém só o que toca a seguir: oculta vídeos relacionados, Sobre o artista e créditos.',
      volume: "Volume",
      upNext: "A seguir", textSize: "Tamanho do texto", like: "Salvar em Músicas Curtidas", shuffle: "Aleatório", repeat: "Repetir",
      clean: "Ocultar promoções", cleanHint: "Oculta o convite para Jam, o aviso de recomendações e os botões de upgrade ou instalação.",
      sizeS: "Pequeno", sizeM: "Médio", sizeL: "Grande",
      layout: "Layout", layoutHint: "Studio: navegação na barra lateral, painéis e cartões mais arredondados e um player maior.",
      layoutClassic: "Clássico", layoutStudio: "Studio",
      navHome: "Início", navSearch: "Buscar", navLiked: "Músicas Curtidas", navRecents: "Recentes",
      reset: "Restaurar padrões", fullscreen: "Tela cheia (F)",
    },
    fr: {
      lyrics: "Paroles", expand: "Plein écran", close: "Fermer", none: "Pas de paroles pour ce titre",
      loading: "Chargement des paroles…", unsynced: "Ces paroles ne sont pas synchronisées", save: "Ajouter aux Titres likés",
      settings: "Réglages Nebula",
      secLook: "Apparence", secHome: "Accueil", secBg: "Arrière-plan", secPanel: "Panneau de droite", secLyrics: "Paroles",
      style: "Style", styleHint: "Aurora v1 : verre violet, aurore violette, titres en dégradé et ligne lumineuse sur le lecteur.",
      styleNebula: "Nebula", styleAurora: "Aurora v1",
      tone: "Ton", toneHint: "Obscurité de l'arrière-plan et des panneaux.",
      toneNormal: "Normal", toneDark: "Sombre", toneBlack: "OLED", toneFrost: "Givré", artist: "Artiste",
      welcome: "Bienvenue", welcomeHint: "Un message avec votre nom à l'ouverture de Spotify.",
      calm: "Respecter la réduction des animations", calmHint: "Désactive les animations quand le système demande moins de mouvement.",
      homeHero: "En-tête de l'accueil", homeHeroHint: "Votre photo de profil et un message en haut de l'accueil.",
      bg: "Arrière-plan", bgHint: "Dynamique : pochette en mouvement, aurore qui respire et étoiles qui scintillent (comme la v1).",
      bgStatic: "Statique", bgDynamic: "Dynamique",
      meteors: "Étoiles filantes", meteorsHint: "De temps en temps, une étoile traverse l'écran.",
      fx: "Effets supplémentaires", fxHint: "Halo qui respire et zoom lent sur les photos d'artiste.",
      npv: "En cours de lecture", npvHint: "Pochette avec anneau de progression, ou la vidéo/canvas de Spotify si le titre en a une.",
      npvRing: "Pochette + anneau", npvVideo: "Vidéo / canvas",
      useLyrics: "Paroles Nebula", useLyricsHint: "Désactivez pour utiliser les paroles de Spotify ou d'une autre extension.",
      panelLyrics: "Paroles dans le panneau de droite", panelLyricsHint: "Paroles synchronisées sous la pochette.",
      karaoke: "Karaoké", karaokeHint: "Comment la ligne en cours se remplit pendant qu'elle est chantée.",
      kLetter: "Par lettre", kWord: "Par mot", kOff: "Désactivé",
      accent: "Couleur d'accent", accentHint: "Blanc, ou une couleur tirée de la pochette pour les barres, l'anneau et les mises en avant.",
      accentWhite: "Blanc", accentCover: "De la pochette",
      lyricsSize: "Taille des paroles", lyricsSizeHint: "Taille du texte des paroles Nebula.",
      focus: 'Panneau épuré', focusHint: 'Sous la pochette et les paroles, ne garde que la suite : masque les clips associés, À propos de l\'artiste et les crédits.',
      volume: "Volume",
      upNext: "À suivre", textSize: "Taille du texte", like: "Ajouter aux Titres likés", shuffle: "Aléatoire", repeat: "Répéter",
      clean: "Masquer les promotions", cleanHint: "Masque l'invitation Jam, l'avis sur les recommandations et les boutons d'abonnement ou d'installation.",
      sizeS: "Petite", sizeM: "Moyenne", sizeL: "Grande",
      layout: "Disposition", layoutHint: "Studio : navigation dans la barre latérale, panneaux et cartes plus arrondis et un lecteur plus grand.",
      layoutClassic: "Classique", layoutStudio: "Studio",
      navHome: "Accueil", navSearch: "Rechercher", navLiked: "Titres likés", navRecents: "Récents",
      reset: "Réinitialiser les réglages", fullscreen: "Plein écran (F)",
    },
    de: {
      lyrics: "Songtext", expand: "Vollbild", close: "Schließen", none: "Kein Songtext für diesen Titel",
      loading: "Songtext wird geladen…", unsynced: "Dieser Songtext ist nicht synchronisiert", save: "Zu Lieblingssongs hinzufügen",
      settings: "Nebula-Einstellungen",
      secLook: "Aussehen", secHome: "Start", secBg: "Hintergrund", secPanel: "Rechte Seitenleiste", secLyrics: "Songtext",
      style: "Stil", styleHint: "Aurora v1: violettes Glas, violettes Polarlicht, Titel mit Farbverlauf und leuchtende Linie am Player.",
      styleNebula: "Nebula", styleAurora: "Aurora v1",
      tone: "Ton", toneHint: "Wie dunkel Hintergrund und Bereiche sind.",
      toneNormal: "Normal", toneDark: "Dunkel", toneBlack: "OLED", toneFrost: "Frost", artist: "Künstler",
      welcome: "Begrüßung", welcomeHint: "Ein Gruß mit deinem Namen, wenn Spotify startet.",
      calm: "Reduzierte Bewegung beachten", calmHint: "Schaltet Animationen ab, wenn das System weniger Bewegung verlangt.",
      homeHero: "Start-Kopfbereich", homeHeroHint: "Dein Profilbild und ein Gruß oben auf der Startseite.",
      bg: "Hintergrund", bgHint: "Dynamisch: bewegtes Cover, atmendes Polarlicht und funkelnde Sterne (wie in v1).",
      bgStatic: "Statisch", bgDynamic: "Dynamisch",
      meteors: "Sternschnuppen", meteorsHint: "Ab und zu zieht ein Stern über den Bildschirm.",
      fx: "Zusätzliche Effekte", fxHint: "Atmender Lichtschein und langsamer Zoom auf Künstlerfotos.",
      npv: "Aktuelle Wiedergabe", npvHint: "Cover mit Fortschrittsring oder Spotifys Video/Canvas, wenn der Titel eines hat.",
      npvRing: "Cover + Ring", npvVideo: "Video / Canvas",
      useLyrics: "Nebula-Songtext", useLyricsHint: "Ausschalten, um den Songtext von Spotify oder einer anderen Erweiterung zu nutzen.",
      panelLyrics: "Songtext in der rechten Seitenleiste", panelLyricsHint: "Synchronisierter Songtext unter dem Cover.",
      karaoke: "Karaoke", karaokeHint: "Wie sich die aktuelle Zeile beim Singen füllt.",
      kLetter: "Buchstabe", kWord: "Wort", kOff: "Aus",
      accent: "Akzentfarbe", accentHint: "Weiß oder eine Farbe aus dem Cover für Leisten, Ring und Hervorhebungen.",
      accentWhite: "Weiß", accentCover: "Vom Cover",
      lyricsSize: "Songtext-Größe", lyricsSizeHint: "Textgröße des Nebula-Songtexts.",
      focus: 'Fokussierte Seitenleiste', focusHint: 'Unter Cover und Songtext bleibt nur, was als Nächstes läuft: blendet ähnliche Videos, Künstlerinfo und Credits aus.',
      volume: "Lautstärke",
      upNext: "Als Nächstes", textSize: "Textgröße", like: "Zu Lieblingssongs hinzufügen", shuffle: "Zufallswiedergabe", repeat: "Wiederholen",
      clean: "Werbung ausblenden", cleanHint: "Blendet die Jam-Einladung, den Empfehlungshinweis und Upgrade- oder Installationsbuttons aus.",
      sizeS: "Klein", sizeM: "Mittel", sizeL: "Groß",
      layout: "Layout", layoutHint: "Studio: Navigation in der Seitenleiste, rundere Bereiche und Karten und ein größerer Player.",
      layoutClassic: "Klassisch", layoutStudio: "Studio",
      navHome: "Start", navSearch: "Suche", navLiked: "Lieblingssongs", navRecents: "Zuletzt gehört",
      reset: "Einstellungen zurücksetzen", fullscreen: "Vollbild (F)",
    },
    it: {
      lyrics: "Testo", expand: "Schermo intero", close: "Chiudi", none: "Nessun testo per questo brano",
      loading: "Caricamento del testo…", unsynced: "Questo testo non è sincronizzato", save: "Salva in Brani che ti piacciono",
      settings: "Impostazioni di Nebula",
      secLook: "Aspetto", secHome: "Home", secBg: "Sfondo", secPanel: "Pannello destro", secLyrics: "Testo",
      style: "Stile", styleHint: "Aurora v1: vetro viola, aurora violetta, titoli sfumati e linea luminosa sul player.",
      styleNebula: "Nebula", styleAurora: "Aurora v1",
      tone: "Tono", toneHint: "Quanto sono scuri lo sfondo e i pannelli.",
      toneNormal: "Normale", toneDark: "Scuro", toneBlack: "OLED", toneFrost: "Satinato", artist: "Artista",
      welcome: "Benvenuto", welcomeHint: "Un saluto con il tuo nome all'apertura di Spotify.",
      calm: "Rispetta la riduzione del movimento", calmHint: "Disattiva le animazioni quando il sistema chiede meno movimento.",
      homeHero: "Intestazione della Home", homeHeroHint: "La tua foto profilo e un saluto in cima alla Home.",
      bg: "Sfondo", bgHint: "Dinamico: copertina in movimento, aurora che respira e stelle che brillano (come la v1).",
      bgStatic: "Statico", bgDynamic: "Dinamico",
      meteors: "Stelle cadenti", meteorsHint: "Ogni tanto una stella attraversa lo schermo.",
      fx: "Effetti extra", fxHint: "Alone che respira e zoom lento sulle foto degli artisti.",
      npv: "In riproduzione", npvHint: "Copertina con anello di avanzamento, oppure il video/canvas di Spotify se il brano ne ha uno.",
      npvRing: "Copertina + anello", npvVideo: "Video / canvas",
      useLyrics: "Testi Nebula", useLyricsHint: "Disattiva per usare i testi di Spotify o di un'altra estensione.",
      panelLyrics: "Testo nel pannello destro", panelLyricsHint: "Testo sincronizzato sotto la copertina.",
      karaoke: "Karaoke", karaokeHint: "Come si riempie la riga corrente mentre viene cantata.",
      kLetter: "Per lettera", kWord: "Per parola", kOff: "Disattivato",
      accent: "Colore d'accento", accentHint: "Bianco, oppure un colore preso dalla copertina per barre, anello ed evidenziazioni.",
      accentWhite: "Bianco", accentCover: "Dalla copertina",
      lyricsSize: "Dimensione del testo", lyricsSizeHint: "Dimensione dei testi Nebula.",
      focus: 'Pannello essenziale', focusHint: 'Sotto copertina e testo resta solo ciò che viene dopo: nasconde video correlati, Informazioni sull\'artista e crediti.',
      volume: "Volume",
      upNext: "A seguire", textSize: "Dimensione del testo", like: "Salva in Brani che ti piacciono", shuffle: "Casuale", repeat: "Ripeti",
      clean: "Nascondi promozioni", cleanHint: "Nasconde l'invito a Jam, l'avviso sui consigli e i pulsanti di upgrade o installazione.",
      sizeS: "Piccola", sizeM: "Media", sizeL: "Grande",
      layout: "Layout", layoutHint: "Studio: navigazione nella barra laterale, pannelli e schede più arrotondati e un player più grande.",
      layoutClassic: "Classico", layoutStudio: "Studio",
      navHome: "Home", navSearch: "Cerca", navLiked: "Brani che ti piacciono", navRecents: "Recenti",
      reset: "Ripristina impostazioni", fullscreen: "Schermo intero (F)",
    },
  };
  const t = (key) => TEXT[lang()]?.[key] ?? TEXT.en[key];

  // ---------- Settings ----------
  const DEFAULTS = {
    layout: "studio",    // "studio" (sidebar navigation, rounder shapes) | "classic"
    style: "nebula",     // "nebula" | "aurora"
    tone: "normal",      // "normal" | "dark" | "black" | "frost"
    accent: "white",     // "white" | "cover"
    welcome: true,
    homeHero: true,
    bg: "dynamic",       // "static" | "dynamic"
    fx: "full",          // "lite" | "full" (extra effects)
    meteors: true,
    npv: "ring",         // "ring" | "video"
    lyrics: true,        // Nebula lyrics instead of Spotify's
    panelLyrics: true,   // lyrics in the right panel
    karaoke: "letter",   // "letter" | "word" | "off"
    lyricsSize: "m",     // "s" | "m" | "l"
    clean: true,         // hide Spotify's promotions
    focus: true,         // right panel: only cover, lyrics and what plays next
    calm: false,         // follow the system "reduce motion" preference
  };
  const settings = (() => {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem("nebula:settings") || "{}"); } catch {}
    if (!saved || typeof saved !== "object" || Array.isArray(saved)) saved = {};
    try { if (localStorage.getItem("nebula:fx") === "full") saved.fx = "full"; } catch {}
    if (saved.karaoke === true) saved.karaoke = "letter";
    if (saved.karaoke === false) saved.karaoke = "off";
    if (saved.fx === "full" && !saved.bg) saved.bg = "dynamic";
    // A hand-edited or damaged entry must not leave the theme in a state no
    // rule matches: unknown keys and values fall back to the defaults.
    const CHOICES = {
      layout: ["classic", "studio"], style: ["nebula", "aurora"], tone: ["normal", "dark", "black", "frost"],
      accent: ["white", "cover"], bg: ["static", "dynamic"], fx: ["lite", "full"], npv: ["ring", "video"],
      karaoke: ["letter", "word", "off"], lyricsSize: ["s", "m", "l"],
    };
    const clean = {};
    Object.keys(DEFAULTS).forEach((key) => {
      const value = saved[key];
      const ok = CHOICES[key] ? CHOICES[key].includes(value) : typeof value === typeof DEFAULTS[key];
      if (ok) clean[key] = value;
    });
    return { ...DEFAULTS, ...clean };
  })();

  const settingListeners = [];
  const saveSetting = (key, value) => {
    settings[key] = value;
    try {
      localStorage.setItem("nebula:settings", JSON.stringify(settings));
      localStorage.removeItem("nebula:fx");
    } catch {}
    applySettings();
    settingListeners.forEach((fn) => fn(key));
  };
  const applySettings = () => {
    root.dataset.nebulaLayout = settings.layout;
    root.dataset.nebulaStyle = settings.style;
    root.dataset.nebulaTone = settings.tone;
    root.dataset.nebulaAccent = settings.accent;
    root.dataset.nebulaLsize = settings.lyricsSize;
    root.dataset.nebulaBg = settings.bg;
    root.dataset.nebulaFx = settings.fx;
    root.dataset.nebulaKaraoke = settings.karaoke;
    if (settings.clean) root.dataset.nebulaClean = "";
    else delete root.dataset.nebulaClean;
    if (settings.focus) root.dataset.nebulaFocus = "";
    else delete root.dataset.nebulaFocus;
    if (calm()) root.dataset.nebulaCalm = "";
    else delete root.dataset.nebulaCalm;
  };
  // Windows often reports "reduce motion" system-wide, so it only applies when the user opts in.
  function calm() { return settings.calm && reduceMotion.matches; }
  applySettings();

  // ---------- Shared DOM watcher ----------
  // One observer for everything that has to re-mount itself when Spotify
  // rebuilds a panel. Runs at most once per frame, and ignores the lyrics'
  // own line changes and the full-screen block's clock.
  const domWatchers = [];
  let domFrame = 0;
  const flushDom = () => {
    domFrame = 0;
    domWatchers.forEach((fn) => safe("mount", fn));
  };
  const ownMutation = (record) => record.target.nodeType === 1 && !!record.target.closest(".nl-viewport, .nl-seek, .nebula-cine");
  const onDomChange = (fn) => {
    if (!domWatchers.length) {
      new MutationObserver((records) => {
        if (domFrame || records.every(ownMutation)) return;
        domFrame = requestAnimationFrame(flushDom);
      }).observe(document.body, { childList: true, subtree: true });
    }
    domWatchers.push(fn);
  };

  // ---------- Background window ----------
  // The slow decorative loops pause while Spotify is not the focused window.
  const setAway = (away) => {
    if (away) root.dataset.nebulaAway = "";
    else delete root.dataset.nebulaAway;
  };
  window.addEventListener("blur", () => setAway(true));
  window.addEventListener("focus", () => setAway(false));

  // ---------- Material 3 shapes ----------
  const SVG_NS = "http://www.w3.org/2000/svg";
  const wavyPath = (cx, cy, r, amp, waves, steps = 240) => {
    let d = "";
    for (let i = 0; i <= steps; i++) {
      const th = -Math.PI / 2 + (i / steps) * Math.PI * 2;
      const rr = r + amp * Math.sin(waves * th);
      d += `${i ? "L" : "M"}${(cx + rr * Math.cos(th)).toFixed(2)} ${(cy + rr * Math.sin(th)).toFixed(2)}`;
    }
    return d + "Z";
  };
  const ring = ({ progress = false } = {}) => {
    const svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("viewBox", "0 0 120 120");
    svg.classList.add("nebula-ring");
    const track = document.createElementNS(SVG_NS, "circle");
    Object.entries({ cx: 60, cy: 60, r: 56, class: "nr-track" }).forEach(([k, v]) => track.setAttribute(k, v));
    const wave = document.createElementNS(SVG_NS, "path");
    wave.setAttribute("d", wavyPath(60, 60, 56.5, 1.1, 18));
    wave.setAttribute("pathLength", "100");
    wave.setAttribute("class", progress ? "nr-progress" : "nr-wave");
    svg.append(track, wave);
    return { svg, wave };
  };

  // ---------- Welcome and entrance ----------
  const greeting = () => {
    const lines = GREETINGS[lang()] ?? GREETINGS.en;
    const h = new Date().getHours();
    return lines[h < 5 ? 0 : h < 12 ? 1 : h < 19 ? 2 : 3];
  };

  const displayName = async () => {
    try {
      const user = await Promise.race([
        window.Spicetify?.Platform?.UserAPI?.getUser?.(),
        new Promise((resolve) => setTimeout(resolve, 700)),
      ]);
      return user?.displayName || user?.username || "";
    } catch {
      return "";
    }
  };

  const welcome = async () => {
    const name = await displayName();
    const el = document.createElement("div");
    el.id = "nebula-welcome";
    if (lateLoad) el.classList.add("is-cover");
    el.lang = spotifyLocale();
    el.dir = "auto";
    el.style.cssText = "position:fixed;inset:0;pointer-events:none";
    el.innerHTML = '<div class="nw-greet"></div><div class="nw-name"></div><div class="nw-wave"></div>';
    el.querySelector(".nw-greet").textContent = greeting();
    el.querySelector(".nw-name").textContent = name || "Nebula";
    document.body.append(el);
    // The UI is hidden only while the welcome is on screen.
    if (!lateLoad) root.dataset.nebulaIntro = "";
    setTimeout(() => { root.dataset.nebulaReady = ""; }, 2200);
    setTimeout(() => { el.remove(); delete root.dataset.nebulaIntro; }, 3000);
  };

  const uiWaitStart = Date.now();
  (function waitForUi() {
    if (!document.querySelector(".Root__main-view") && Date.now() - uiWaitStart < 10000) {
      setTimeout(waitForUi, 100);
      return;
    }
    if (calm() || !settings.welcome) {
      root.dataset.nebulaReady = "";
      return;
    }
    // welcome is async: if it fails, the app must still be revealed.
    const greet = () => welcome().catch((err) => {
      console.warn("[Nebula] welcome failed:", err);
      root.dataset.nebulaReady = "";
      delete root.dataset.nebulaIntro;
    });
    if (document.visibilityState !== "visible") {
      document.addEventListener("visibilitychange", () => requestAnimationFrame(greet), { once: true });
      return;
    }
    requestAnimationFrame(greet);
  })();

  // ---------- Shooting stars ----------
  // Only animates while a star is flying: a looping transform animation would keep
  // Spotify's IntersectionObservers busy every frame.
  const launchMeteor = () => {
    const playing = root.dataset.npState !== "paused";
    if (settings.meteors && settings.tone !== "frost" && !calm() && playing && document.visibilityState === "visible") {
      root.dataset.nebulaMeteor = Math.random() < 0.5 ? "a" : "b";
      setTimeout(() => delete root.dataset.nebulaMeteor, 1300);
    }
    const lively = settings.bg === "dynamic" && !calm();
    const wait = lively ? 8000 + Math.random() * 6000 : 20000 + Math.random() * 10000;
    setTimeout(launchMeteor, wait);
  };
  setTimeout(launchMeteor, 8000);

  // ---------- Card tilt ----------
  const CARD = ".main-card-cardContainer, .main-card-card";
  let card = null;
  let art = null;
  let pointer = null;
  let tiltFrame = 0;

  // Per-frame values go into a <style> in <head>: Spotify's scrollbars re-measure
  // the page on every mutation inside it, so the card itself is only touched twice.
  const tiltSheet = document.createElement("style");
  document.head.append(tiltSheet);

  const releaseCard = () => {
    if (!art) return;
    art.classList.remove("nebula-tilt");
    tiltSheet.textContent = "";
    art = null;
  };

  const tilt = () => {
    tiltFrame = 0;
    const next = pointer.target.closest?.(CARD) ?? null;
    if (next !== card) {
      releaseCard();
      card = next;
      art = card?.querySelector(".main-cardImage-imageWrapper") ?? null;
      art?.classList.add("nebula-tilt");
    }
    if (!art) return;
    const r = card.getBoundingClientRect();
    const x = (pointer.clientX - r.left) / r.width - 0.5;
    const y = (pointer.clientY - r.top) / r.height - 0.5;
    tiltSheet.textContent = `.main-cardImage-imageWrapper.nebula-tilt{` +
      `transform:perspective(700px) rotateX(${(-y * 10).toFixed(2)}deg) rotateY(${(x * 12).toFixed(2)}deg);` +
      `--glare-x:${x.toFixed(3)};--glare-y:${y.toFixed(3)}}`;
  };

  document.addEventListener("pointermove", (event) => {
    if (calm()) return;
    pointer = event;
    tiltFrame ||= requestAnimationFrame(tilt);
  }, { passive: true });
  document.addEventListener("pointerleave", () => { releaseCard(); card = null; });

  // ---------- Spicetify-dependent setup ----------
  (function boot(tries = 0) {
    const S = window.Spicetify;
    // Player.data only exists once something has played, so it is not required here.
    // On some platforms this script runs before Spicetify has loaded the player,
    // so wait for it. Only the player and platform are required: everything
    // else (menus, modal, CosmosAsync) is optional and checked where it is used,
    // so a Spotify update that drops one of them can't stop the whole theme.
    if (!S?.Player?.addEventListener || !S.Platform) {
      if (tries === 60) console.warn("[Nebula] still waiting for Spicetify.Player / Spicetify.Platform");
      setTimeout(() => boot(tries + 1), 300);
      return;
    }

    // --- Settings: profile menu entry, plus Ctrl+Alt+N as a fallback
    // Registering before the UI is painted is silently lost, so wait for it.
    (function registerSettings(tries = 0) {
      if (!S.Menu?.Item || !S.PopupModal?.display || !document.querySelector(".Root__main-view")) {
        if (tries < 120) setTimeout(() => registerSettings(tries + 1), 500);
        return;
      }
      try {
        new S.Menu.Item(t("settings"), false, () => openSettings(S)).register();
      } catch (err) {
        if (tries < 120) setTimeout(() => registerSettings(tries + 1), 500);
        else console.warn("[Nebula] settings menu failed:", err);
      }
    })();
    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.altKey && !e.getModifierState?.("AltGraph") && e.key.toLowerCase() === "n" && S.PopupModal?.display) {
        e.preventDefault();
        openSettings(S);
      }
    });

    const setVar = (name, value) => value && root.style.setProperty(name, value);
    // The player getters throw until playback state exists.
    const playerPos = () => { try { return S.Player.getProgress() || 0; } catch { return 0; } };
    const playerDur = () => { try { return S.Player.getDuration() || 0; } catch { return 0; } };

    const toUrl = (uri) =>
      uri?.startsWith("spotify:image:") ? "https://i.scdn.co/image/" + uri.slice(14) : uri || "";

    const imageOf = (item) => {
      const m = item?.metadata ?? {};
      return toUrl(
        m.image_xlarge_url || m.image_large_url || m.image_url ||
        item?.album?.images?.at(-1)?.url || item?.images?.[0]?.url
      );
    };

    const loadImage = (url, cors) => new Promise((resolve, reject) => {
      const img = new Image();
      if (cors) img.crossOrigin = "anonymous";
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = url;
    });

    // --- Cover, colors and playback state

    // Pre-blurred 64px cover: the browser upscales it smoothly, so the CSS needs no
    // full-screen blur (which would repaint on every animated frame).
    const ambientOf = (img) => {
      const size = 64;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const ctx = canvas.getContext("2d");
      const brightness = parseFloat(getComputedStyle(root).getPropertyValue("--cover-brightness")) || 0.56;
      ctx.filter = `blur(4px) saturate(1.6) brightness(${brightness})`;
      ctx.drawImage(img, -10, -10, size + 20, size + 20);
      return canvas;
    };

    // background-image cannot be interpolated: the previous cover stays
    // underneath and the new one fades in with an opacity-only animation.
    // A skip in the middle of a fade starts from what is on screen at that
    // moment (the two covers mixed), so quick skips never pop.
    const FADE_MS = 2600;
    const urlOf = (canvas) => `url("${canvas.toDataURL("image/png")}")`;
    let fade = null;
    let shown = null;      // canvas of the cover being faded in (or settled)
    let under = null;      // canvas underneath it
    const crossfadeTo = (next) => {
      const first = !shown;
      if (fade && under && shown) {
        // 0..1 while the fade runs, whatever the tone's resting opacity is.
        const alpha = Math.min(Math.max(parseFloat(getComputedStyle(document.body, "::before").opacity) || 0, 0), 1);
        const mix = document.createElement("canvas");
        mix.width = mix.height = under.width;
        const ctx = mix.getContext("2d");
        ctx.drawImage(under, 0, 0);
        ctx.globalAlpha = alpha;
        ctx.drawImage(shown, 0, 0);
        under = mix;
      } else {
        under = shown;
      }
      fade?.cancel();
      fade = null;
      shown = next;
      const nextUrl = urlOf(next);
      root.style.setProperty("--np-ambient", nextUrl);
      // OLED hides the cover completely: nothing to fade.
      if (first || calm() || settings.tone === "black") {
        root.style.setProperty("--np-ambient-prev", nextUrl);
        return;
      }
      root.style.setProperty("--np-ambient-prev", urlOf(under));
      // The old cover sits underneath at full strength, so the new one has to
      // reach full opacity too; a dimmer tone would otherwise jump at the end.
      const mine = document.body.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: FADE_MS,
        easing: "cubic-bezier(.45, 0, .25, 1)",
        pseudoElement: "::before",
        fill: "forwards",
      });
      fade = mine;
      mine.finished.then(() => {
        if (fade !== mine) return;
        // Same frame: the cover underneath becomes the new one, the layer on
        // top goes back to its resting opacity.
        root.style.setProperty("--np-ambient-prev", nextUrl);
        mine.cancel();
        fade = null;
      }).catch(() => {});
    };

    let generation = 0;

    async function applyTrack() {
      const item = S.Player.data?.item;
      if (!item) return;
      const current = ++generation;

      const url = imageOf(item);
      if (url) {
        let ambient = null;
        try {
          ambient = ambientOf(await loadImage(url, true));
        } catch {
          try { await loadImage(url, false); } catch {}
        }
        if (current !== generation) return;
        setVar("--np-image", `url("${url}")`);
        if (ambient) {
          crossfadeTo(ambient);
          root.dataset.npAmbient = "";
        } else {
          delete root.dataset.npAmbient;
        }
      }

      if (!S.colorExtractor) return;
      try {
        const c = await S.colorExtractor(item.uri);
        if (current !== generation || !c) return;
        setVar("--np-accent", c.VIBRANT || c.PROMINENT || c.LIGHT_VIBRANT);
        setVar("--np-c1", c.VIBRANT || c.PROMINENT);
        setVar("--np-c2", c.DARK_VIBRANT || c.DESATURATED || c.PROMINENT);
        setVar("--np-c3", c.LIGHT_VIBRANT || c.PROMINENT);
      } catch {}
    }

    const applyState = () => {
      root.dataset.npState = S.Player.data?.isPaused === false ? "playing" : "paused";
    };

    // applyTrack is async: safe() alone would let its rejections go unhandled.
    const refreshCover = () => { applyTrack().catch((err) => console.warn("[Nebula] cover failed:", err)); };
    S.Player.addEventListener("songchange", refreshCover);
    // The tone decides how bright the pre-blurred cover is baked.
    settingListeners.push((key) => { if (key === "tone") refreshCover(); });
    S.Player.addEventListener("onplaypause", applyState);
    refreshCover();
    // Spotify opens paused, and the player state can arrive after this script
    // without any play/pause event: wait for it instead of assuming "playing".
    (function firstState(tries = 0) {
      if (!S.Player.data && tries < 120) { setTimeout(() => firstState(tries + 1), 500); return; }
      safe("state", applyState);
    })();

    // --- Home header
    safe("home header", () => createHomeHero(S));

    // --- Studio layout: navigation in the sidebar
    safe("side nav", () => createSideNav(S));

    // --- Current library row, playing row and the Studio artist header
    safe("page marks", () => createPageMarks(S));

    // --- Lyrics and Now Playing panel
    const hero = safe("now playing", () => createNowPlaying(S, { imageOf, t, playerPos, playerDur }));
    // Lyrics must not depend on the ring: if the panel breaks on a new Spotify,
    // full-screen lyrics still replace the native ones.
    const lyrics = safe("lyrics", () => createLyrics(S, { imageOf, t, settings, settingListeners, hero, playerPos, playerDur }));

    // --- Spotify's own full screen: title and progress under the cover
    safe("full screen", () => createCinema(S, { t, playerPos, playerDur }));

    // Capture phase, before React handles Spotify's own lyrics button.
    document.addEventListener("click", (e) => {
      if (!settings.lyrics || !lyrics) return;
      if (!e.target.closest?.('[data-testid="lyrics-button"]')) return;
      e.preventDefault();
      e.stopPropagation();
      lyrics.toggle();
    }, true);

    // Anything else that opens Spotify's own lyrics page (the right panel's
    // expand button, shortcuts) goes to Nebula lyrics instead.
    // Spotify swaps its History object during startup, so listen once the UI is up.
    (function redirectLyrics(tries = 0) {
      if (!document.querySelector(".Root__main-view") || !S.Platform.History?.listen) {
        if (tries < 120) setTimeout(() => redirectLyrics(tries + 1), 500);
        return;
      }
      S.Platform.History.listen((location) => {
        if (!settings.lyrics || !lyrics || location?.pathname !== "/lyrics") return;
        S.Platform.History.goBack();
        lyrics.open();
      });
    })();
  })();

  function openSettings(S) {
    const panel = document.createElement("div");
    panel.className = "nebula-settings";
    const fill = () => {
      panel.textContent = "";

      const section = (title) => {
        const h = document.createElement("div");
        h.className = "ns-section";
        h.textContent = title;
        panel.append(h);
      };
      const row = (label, hint, control) => {
        const el = document.createElement("div");
        el.className = "ns-row";
        el.innerHTML = '<span class="ns-text"><span class="ns-label"></span><span class="ns-hint"></span></span>';
        el.querySelector(".ns-label").textContent = label;
        el.querySelector(".ns-hint").textContent = hint;
        el.append(control);
        panel.append(el);
      };
      const toggle = (key, on = true, off = false) => {
        const input = document.createElement("input");
        input.type = "checkbox";
        input.className = "ns-switch";
        input.checked = settings[key] === on;
        input.addEventListener("change", () => saveSetting(key, input.checked ? on : off));
        return input;
      };
      const choice = (key, options) => {
        const seg = document.createElement("div");
        seg.className = "ns-seg";
        options.forEach(([value, label]) => {
          const b = document.createElement("button");
          b.type = "button";
          b.textContent = label;
          b.classList.toggle("is-on", settings[key] === value);
          b.addEventListener("click", () => {
            saveSetting(key, value);
            seg.querySelectorAll("button").forEach((x) => x.classList.toggle("is-on", x === b));
          });
          seg.append(b);
        });
        return seg;
      };

      section(t("secLook"));
      row(t("layout"), t("layoutHint"), choice("layout", [["studio", t("layoutStudio")], ["classic", t("layoutClassic")]]));
      row(t("style"), t("styleHint"), choice("style", [["nebula", t("styleNebula")], ["aurora", t("styleAurora")]]));
      row(t("tone"), t("toneHint"), choice("tone", [["frost", t("toneFrost")], ["normal", t("toneNormal")], ["dark", t("toneDark")], ["black", t("toneBlack")]]));
      row(t("accent"), t("accentHint"), choice("accent", [["white", t("accentWhite")], ["cover", t("accentCover")]]));
      row(t("calm"), t("calmHint"), toggle("calm"));
      row(t("clean"), t("cleanHint"), toggle("clean"));
      section(t("secHome"));
      row(t("welcome"), t("welcomeHint"), toggle("welcome"));
      row(t("homeHero"), t("homeHeroHint"), toggle("homeHero"));
      section(t("secBg"));
      row(t("bg"), t("bgHint"), choice("bg", [["static", t("bgStatic")], ["dynamic", t("bgDynamic")]]));
      row(t("meteors"), t("meteorsHint"), toggle("meteors"));
      row(t("fx"), t("fxHint"), toggle("fx", "full", "lite"));
      section(t("secPanel"));
      row(t("npv"), t("npvHint"), choice("npv", [["ring", t("npvRing")], ["video", t("npvVideo")]]));
      row(t("panelLyrics"), t("panelLyricsHint"), toggle("panelLyrics"));
      row(t("focus"), t("focusHint"), toggle("focus"));
      section(t("secLyrics"));
      row(t("useLyrics"), t("useLyricsHint"), toggle("lyrics"));
      row(t("karaoke"), t("karaokeHint"), choice("karaoke", [["letter", t("kLetter")], ["word", t("kWord")], ["off", t("kOff")]]));
      row(t("lyricsSize"), t("lyricsSizeHint"), choice("lyricsSize", [["s", t("sizeS")], ["m", t("sizeM")], ["l", t("sizeL")]]));

      const foot = document.createElement("div");
      foot.className = "ns-foot";
      const version = document.createElement("span");
      version.textContent = `Nebula ${VERSION}`;
      const reset = document.createElement("button");
      reset.type = "button";
      reset.className = "ns-reset";
      reset.textContent = t("reset");
      reset.addEventListener("click", () => {
        Object.keys(DEFAULTS).forEach((key) => {
          if (settings[key] !== DEFAULTS[key]) saveSetting(key, DEFAULTS[key]);
        });
        fill();
      });
      foot.append(version, reset);
      panel.append(foot);
    };
    fill();

    S.PopupModal.display({ title: t("settings"), content: panel, isLarge: true });
  }

  // ---------- Home header ----------
  function createHomeHero(S) {
    let el = null;

    const build = async () => {
      el = document.createElement("section");
      el.className = "nebula-home-hero";
      el.lang = spotifyLocale();
      el.innerHTML = '<div class="nhh-avatar"><img alt=""></div><div class="nhh-text"><div class="nhh-greet"></div><div class="nhh-name"></div></div>';
      const { svg } = ring();
      el.querySelector(".nhh-avatar").prepend(svg);
      el.querySelector(".nhh-greet").textContent = greeting();
      const show = (user) => {
        el.querySelector(".nhh-name").textContent = user?.displayName || user?.username || "";
        const images = user?.images ?? [];
        const best = images.reduce((a, b) => ((b?.width ?? 0) > (a?.width ?? 0) ? b : a), images[0]);
        if (best?.url) el.querySelector(".nhh-avatar img").src = best.url;
        el.classList.toggle("no-avatar", !best?.url);
      };
      // initialUser is there right away; UserAPI can take a few seconds on 1.3+.
      if (S.Platform.initialUser) show(S.Platform.initialUser);
      try {
        show(await S.Platform.UserAPI.getUser());
      } catch {
        if (!S.Platform.initialUser) el.classList.add("no-avatar");
      }
    };

    const mount = () => {
      if (!settings.homeHero) {
        el?.remove();
        return;
      }
      const home = document.querySelector('[data-testid="home-page"] .main-home-content') ||
        document.querySelector('[data-testid="home-page"] > .contentSpacing');
      if (!home) return;
      if (el?.isConnected && el.parentElement === home) return;
      if (!el) build();
      el.querySelector(".nhh-greet").textContent = greeting();
      home.prepend(el);
    };

    onDomChange(mount);
    settingListeners.push((key) => { if (key === "homeHero") mount(); });
    mount();
  }

  // ---------- Studio layout: sidebar navigation ----------
  // Home, Search and friends as labelled entries above the library, and the
  // Nebula settings at the bottom. Only mounted while the Studio layout is on.
  function createSideNav(S) {
    const icon = (body) =>
      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${body}</svg>`;
    const ITEMS = [
      { id: "home", path: "/", label: "navHome", icon: '<path d="M4 10.6 12 4l8 6.6V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z"/>' },
      { id: "search", path: "/search", label: "navSearch", icon: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>' },
      { id: "liked", path: "/collection/tracks", label: "navLiked", icon: '<path d="M12 20s-7.5-4.7-7.5-10.3A4.2 4.2 0 0 1 12 7.2a4.2 4.2 0 0 1 7.5 2.5C19.5 15.3 12 20 12 20z"/>' },
      { id: "recents", path: "/genre/recently-played", label: "navRecents", icon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>' },
    ];
    const SETTINGS_ICON = '<path d="M5 7h8M18 7h1M5 17h1M11 17h8"/><circle cx="15.5" cy="7" r="2.3"/><circle cx="8.5" cy="17" r="2.3"/>';

    const button = (id, label, body) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "nn-item";
      b.dataset.id = id;
      b.title = label;
      b.innerHTML = `${icon(body)}<span class="nn-label"></span>`;
      b.querySelector(".nn-label").textContent = label;
      return b;
    };

    let nav = null;
    let foot = null;
    const build = () => {
      nav = document.createElement("div");
      nav.className = "nebula-nav";
      ITEMS.forEach((item) => {
        const b = button(item.id, t(item.label), item.icon);
        b.addEventListener("click", () => {
          S.Platform.History.push(item.path);
          if (item.id === "search") {
            setTimeout(() => document.querySelector(".Root__globalNav form input")?.focus(), 60);
          }
        });
        nav.append(b);
      });
      foot = document.createElement("div");
      foot.className = "nebula-nav-foot";
      const b = button("settings", t("settings"), SETTINGS_ICON);
      b.addEventListener("click", () => { if (S.PopupModal?.display) openSettings(S); });
      foot.append(b);
    };

    const activeId = () => {
      const path = S.Platform.History?.location?.pathname ?? "";
      if (path === "/") return "home";
      return ITEMS.find((item) => item.path !== "/" && path.startsWith(item.path))?.id ?? "";
    };

    let shownActive = null;
    let shownNarrow = null;
    // The width is watched, not read on every DOM change: reading it there
    // forced a layout in each frame Spotify touched the page (every scroll).
    let watched = null;
    const sizer = new ResizeObserver((entries) => {
      const narrow = entries.at(-1).contentRect.width < 140;
      if (narrow === shownNarrow || !nav) return;
      shownNarrow = narrow;
      nav.classList.toggle("is-narrow", narrow);
      foot.classList.toggle("is-narrow", narrow);
    });
    const mount = () => {
      if (settings.layout !== "studio") {
        nav?.remove();
        foot?.remove();
        sizer.disconnect();
        watched = null;
        return;
      }
      const host = document.querySelector(".Root__nav-bar .main-navBar-mainNav");
      if (!host) return;
      if (!nav) build();
      if (host !== watched) {
        sizer.disconnect();
        sizer.observe(host);
        watched = host;
      }
      if (nav.parentElement !== host || host.firstElementChild !== nav) host.prepend(nav);
      if (foot.parentElement !== host || host.lastElementChild !== foot) host.append(foot);
      // Classes only change when the value does: this runs on every DOM change.
      const active = activeId();
      if (active !== shownActive) {
        shownActive = active;
        nav.querySelectorAll(".nn-item").forEach((b) => b.classList.toggle("is-active", b.dataset.id === active));
      }
    };

    onDomChange(mount);
    settingListeners.push((key) => { if (key === "layout") mount(); });
    mount();
  }

  // ---------- Page marks ----------
  // Spotify 1.3 no longer says which library row is the open page or which
  // track row is playing, so the theme marks them itself with attributes
  // (attributes never wake the DOM watcher). In the Studio layout the artist
  // page also gets a round photo and a label.
  function createPageMarks(S) {
    const avatars = new Map();
    const avatarOf = async (uri) => {
      if (avatars.has(uri)) return avatars.get(uri);
      let url = "";
      try {
        const def = S.GraphQL?.Definitions?.fetchExtractedColorAndImageForArtistEntity;
        const res = def && await S.GraphQL.Request(def, { uri });
        const sources = res?.data?.artistUnion?.visuals?.avatarImage?.sources ?? [];
        url = sources.reduce((a, b) => ((b?.width ?? 0) > (a?.width ?? 0) ? b : a), sources[0])?.url ?? "";
      } catch {}
      avatars.set(uri, url);
      return url;
    };

    const pageUri = () => {
      const path = S.Platform.History?.location?.pathname ?? "";
      if (path === "/collection/tracks") return "spotify:collection:tracks";
      const m = path.match(/^\/(playlist|album|artist|show)\/([A-Za-z0-9]+)/);
      return m ? `spotify:${m[1]}:${m[2]}` : "";
    };

    const markLibrary = () => {
      const nav = document.querySelector(".Root__nav-bar");
      if (!nav) return;
      const uri = pageUri();
      // Liked Songs has a per-account pseudo id, so it is found by its artwork.
      const title = uri === "spotify:collection:tracks"
        ? nav.querySelector('[role="row"] img[src*="liked-songs"]')
        : uri && nav.querySelector(`[id="listrow-title-${uri}"]`);
      const want = title?.closest?.('[role="row"]') ?? null;
      nav.querySelectorAll("[data-nebula-current]").forEach((row) => { if (row !== want) row.removeAttribute("data-nebula-current"); });
      if (want && !want.hasAttribute("data-nebula-current")) want.setAttribute("data-nebula-current", "");
    };

    const markPlaying = () => {
      const item = S.Player.data?.item;
      const name = item?.name;
      const artist = item?.artists?.[0]?.name;
      document.querySelectorAll(".Root__main-view .main-trackList-trackListRow").forEach((row) => {
        let on = !!name && row.querySelector(".main-trackList-rowTitle")?.textContent === name;
        if (on && artist) {
          const links = row.querySelectorAll('a[href^="/artist/"]');
          if (links.length) on = [...links].some((a) => a.textContent === artist);
        }
        if (on !== row.hasAttribute("data-nebula-playing")) row.toggleAttribute("data-nebula-playing", on);
      });
    };

    // Nothing is inserted here: nodes added inside a container React manages
    // crash the page on the next navigation. The photo is a CSS variable that
    // user.css paints as the wrapper's ::before.
    const artistHeader = () => {
      const wrapper = document.querySelector('[data-testid="artist-page"] [data-testid="entity-header"] .main-entityHeader-contentWrapper');
      if (!wrapper) return;
      if (settings.layout !== "studio") {
        if (wrapper.dataset.nebulaAvatar) {
          delete wrapper.dataset.nebulaAvatar;
          wrapper.style.removeProperty("--nebula-avatar");
        }
        return;
      }
      const uri = pageUri();
      if (!uri.startsWith("spotify:artist:")) return;
      const text = wrapper.querySelector(".main-entityHeader-headerText");
      if (text && text.dataset.nebulaLabel !== t("artist")) text.dataset.nebulaLabel = t("artist");
      if (wrapper.dataset.nebulaAvatar === uri) return;
      wrapper.dataset.nebulaAvatar = uri;
      const show = (url) => wrapper.style.setProperty("--nebula-avatar", `url("${url}")`);
      // The banner is there at once; the real profile photo replaces it.
      const banner = document.querySelector('.before-scroll-node [data-testid="background-image"]')?.style.backgroundImage.match(/url\("?(.*?)"?\)/)?.[1];
      if (banner) show(banner); else wrapper.style.removeProperty("--nebula-avatar");
      avatarOf(uri).then((url) => { if (url && wrapper.dataset.nebulaAvatar === uri) show(url); });
    };

    const run = () => {
      markLibrary();
      markPlaying();
      artistHeader();
    };
    onDomChange(run);
    S.Player.addEventListener("songchange", () => setTimeout(markPlaying, 300));
    settingListeners.push((key) => { if (key === "layout") run(); });
    run();
  }

  // ---------- Now Playing panel ----------
  function createNowPlaying(S, { imageOf, t, playerPos, playerDur }) {
    const el = document.createElement("section");
    el.className = "nebula-np";
    el.innerHTML = `
      <div class="nnp-art"><img class="nnp-cover" alt=""></div>
      <div class="nnp-row">
        <div class="nnp-meta"><div class="nnp-title"></div><button class="nnp-artist" type="button"></button></div>
        <button class="nnp-heart" type="button"></button>
      </div>`;
    const { svg } = ring({ progress: true });
    el.querySelector(".nnp-art").prepend(svg);
    const q = (sel) => el.querySelector(sel);
    const heart = q(".nnp-heart");
    heart.setAttribute("aria-label", t("save"));

    let shownLiked = null;
    const renderHeart = () => {
      const liked = !!S.Player.getHeart?.();
      shownLiked = liked;
      heart.classList.toggle("is-liked", liked);
      heart.innerHTML = `<svg viewBox="0 0 16 16" fill="currentColor">${S.SVGIcons?.[liked ? "heart-active" : "heart"] ?? ""}</svg>`;
    };
    const render = () => {
      const item = S.Player.data?.item;
      if (!item) return;
      q(".nnp-cover").src = imageOf(item);
      q(".nnp-title").textContent = item.name || item.metadata?.title || "";
      q(".nnp-artist").textContent = item.artists?.map((a) => a.name).join(", ") || item.metadata?.artist_name || "";
      q(".nnp-artist").dataset.uri = item.artists?.[0]?.uri || "";
      renderHeart();
    };
    // The ring is one Web Animation over the whole song; it is only re-anchored
    // on song changes, seeks and play/pause, never per progress tick, and it
    // never touches the DOM (Spotify's scrollbars re-measure on every mutation).
    let fill = null;
    const progress = (force = false) => {
      if (!el.isConnected) return;
      const dur = playerDur();
      if (!dur) return;
      const pos = playerPos();
      const bar = svg.querySelector(".nr-progress");
      if (!bar) return;
      if (!fill || fill.effect.target !== bar || fill.effect.getTiming().duration !== dur) {
        fill?.cancel();
        fill = bar.animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: dur, fill: "both" });
        force = true;
      }
      if (force || Math.abs(pos - fill.currentTime) > 1500) fill.currentTime = pos;
      // play() on a finished animation would rewind it, so only resume a paused one.
      if (S.Player.data?.isPaused) fill.pause(); else if (fill.playState === "paused") fill.play();
    };

    heart.addEventListener("click", () => { S.Player.toggleHeart?.(); setTimeout(renderHeart, 300); });
    q(".nnp-artist").addEventListener("click", (e) => {
      const id = e.currentTarget.dataset.uri?.split(":")[2];
      if (id) S.Platform.History.push(`/artist/${id}`);
    });
    S.Player.addEventListener("songchange", () => { render(); progress(true); });
    S.Player.addEventListener("onplaypause", () => progress(true));
    S.Player.addEventListener("onprogress", () => {
      progress();
      // Liked from the player bar or a menu: there is no event for it.
      if (el.isConnected && !!S.Player.getHeart?.() !== shownLiked) renderHeart();
    });
    render();
    return { el, render, progress };
  }

  // ---------- Spotify's full screen ----------
  // Spotify's full-screen view shows the title only while idle, in a corner,
  // and reflows when the pointer moves. The CSS pins the view; this adds a
  // block that stays put under the cover: title, artist and a seek bar. It is
  // appended to <body>, outside React's tree, and placed with CSS anchors.
  function createCinema(S, { t, playerPos, playerDur }) {
    let el = null;
    let timer = 0;
    let shown = "";
    let shownLiked = null;
    const icon = (name) => `<svg viewBox="0 0 16 16" fill="currentColor">${S.SVGIcons?.[name] ?? ""}</svg>`;
    const clock = (ms) => {
      const s = Math.max(0, Math.floor(ms / 1000));
      return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
    };
    const build = () => {
      el = document.createElement("section");
      el.className = "nebula-cine";
      el.innerHTML = `
        <div class="nc-head">
          <div class="nc-names"><div class="nc-title"></div><div class="nc-artist"></div></div>
          <button class="nc-heart" type="button"></button>
        </div>
        <div class="nc-seek">
          <span class="nc-time nc-now"></span>
          <div class="nc-track" role="slider" tabindex="-1"><i class="nc-fill"></i></div>
          <span class="nc-time nc-left"></span>
        </div>
        <div class="nc-next"><span class="nc-next-label"></span><span class="nc-next-title"></span></div>`;
      el.querySelector(".nc-next-label").textContent = t("upNext");
      const heart = el.querySelector(".nc-heart");
      heart.setAttribute("aria-label", t("like"));
      heart.addEventListener("click", () => { safe("like", () => S.Player.toggleHeart?.()); setTimeout(paintHeart, 300); });
      el.querySelector(".nc-track").addEventListener("click", (e) => {
        const box = e.currentTarget.getBoundingClientRect();
        const dur = playerDur();
        if (!dur || !box.width) return;
        const ratio = Math.min(1, Math.max(0, (e.clientX - box.left) / box.width));
        safe("seek", () => S.Player.seek(Math.round(ratio * dur)));
        setTimeout(tick, 120);
      });
    };
    const paintHeart = () => {
      if (!el) return;
      const liked = !!S.Player.getHeart?.();
      if (liked === shownLiked) return;
      shownLiked = liked;
      const heart = el.querySelector(".nc-heart");
      heart.innerHTML = icon(liked ? "heart-active" : "heart");
      heart.classList.toggle("is-on", liked);
    };
    // The queue settles a moment after the track changes.
    const paintNext = () => {
      if (!el) return;
      const md = S.Queue?.nextTracks?.find((n) => !n.removed?.length && !n.blocked?.length)?.contextTrack?.metadata;
      const line = md?.title ? [md.title, md.artist_name].filter(Boolean).join(" · ") : "";
      el.querySelector(".nc-next-title").textContent = line;
      el.querySelector(".nc-next").hidden = !line;
    };
    const paint = () => {
      const item = S.Player.data?.item;
      const key = item?.uri || "";
      if (!el || key === shown) return;
      shown = key;
      shownLiked = null;
      paintHeart();
      paintNext();
      setTimeout(paintNext, 900);
      el.querySelector(".nc-title").textContent = item?.name || item?.metadata?.title || "";
      el.querySelector(".nc-artist").textContent =
        (item?.artists || []).map((a) => a.name).filter(Boolean).join(", ") || item?.metadata?.artist_name || "";
    };
    const tick = () => {
      if (!el?.isConnected) return;
      const dur = playerDur();
      const pos = Math.min(playerPos(), dur || 0);
      el.querySelector(".nc-fill").style.transform = `scaleX(${dur ? pos / dur : 0})`;
      el.querySelector(".nc-now").textContent = clock(pos);
      el.querySelector(".nc-left").textContent = `-${clock(dur - pos)}`;
      paintHeart();
    };
    const mount = () => {
      const view = document.querySelector(".Root__top-container > div > .over-cinema-scroll")?.parentElement;
      if (!view) {
        if (el?.isConnected) {
          el.remove();
          clearInterval(timer);
          timer = 0;
          delete root.dataset.nebulaCine;
        }
        return;
      }
      // Artwork mode has a cover to sit under. Video, artist photo and lyrics
      // fill the stage, so there the block moves to a corner or steps aside.
      const mode = view.querySelector('[style*="rotateX"]') ? "art"
        : view.querySelector('[data-testid*="lyrics"]') ? "lyrics" : "wide";
      if (root.dataset.nebulaCine !== mode) root.dataset.nebulaCine = mode;
      if (!el) build();
      if (!el.isConnected) {
        document.body.append(el);
        el.classList.remove("is-away");
        shown = "";
        paint();
        tick();
        if (!timer) timer = setInterval(tick, 1000);
      }
    };
    S.Player.addEventListener("songchange", () => { paint(); tick(); });
    S.Player.addEventListener("onplaypause", tick);
    // The cards below the fold slide up over the cover: the block steps aside
    // as soon as the view scrolls. Scroll events do not bubble, hence capture.
    document.addEventListener("scroll", (e) => {
      if (!el?.isConnected || !(e.target instanceof Element) || !e.target.closest(".Root__top-container > div:has(> .over-cinema-scroll)")) return;
      el.classList.toggle("is-away", e.target.scrollTop > 24);
    }, { capture: true, passive: true });
    onDomChange(mount);
    mount();
  }

  // ---------- Lyrics ----------
  function createLyrics(S, { imageOf, t, settings, settingListeners, hero, playerPos, playerDur }) {
    const cache = new Map();
    const visibility = [];
    const views = new Set();
    let data = null;          // { synced, lines: [{ start, end, text, words: [{ text, start, end, held }] }] }
    let trackUri = "";
    let loaded = false;       // the request for trackUri has finished
    let timer = 0;

    // --- Monotonic clock
    // Never goes backwards; only jumps on real seeks, so karaoke never rewinds.
    const clock = { pos: 0, at: 0, shown: 0, running: false };
    const paused = () => !!S.Player.data?.isPaused;
    const resync = (hard) => {
      const p = playerPos();
      clock.pos = p;
      clock.at = performance.now();
      clock.running = !paused();
      if (hard) clock.shown = p;
    };
    const estimate = () => clock.pos + (clock.running ? performance.now() - clock.at : 0);
    const now = () => {
      clock.shown = Math.max(clock.shown, estimate());
      return clock.shown;
    };
    // Right after a seek made from the lyrics, any jump is taken at once.
    let seekUntil = 0;
    const seekTo = (ms) => {
      S.Player.seek(Math.round(ms));
      seekUntil = performance.now() + 2000;
      setTimeout(() => { resync(true); views.forEach((v) => v.reset()); run(); }, 120);
    };

    // --- Lyrics data and word timings
    // Spotify usually only has line timestamps: estimate word timings by length,
    // weighting the last word (usually held). Real syllable timings win when present.
    const wordsOf = (text, start, end, syllables) => {
      if (syllables?.length) {
        let offset = 0;
        const parts = syllables.map((syl, i) => {
          const n = Number(syl.numChars || 0);
          const piece = text.slice(offset, offset + n);
          offset += n;
          return {
            text: piece,
            start: Number(syl.startTimeMs) || start,
            end: Number(syllables[i + 1]?.startTimeMs) || end,
          };
        }).filter((p) => p.text);
        return mergeIntoWords(parts);
      }
      const tokens = text.split(/(\s+)/).filter(Boolean);
      const wordIdx = tokens.map((tk, i) => (/^\s+$/.test(tk) ? -1 : i)).filter((i) => i >= 0);
      const last = wordIdx.at(-1);
      const weight = (i) => (/^\s+$/.test(tokens[i]) ? 0 : (tokens[i].length + 1.5) * (i === last ? 2 : 1));
      const total = tokens.reduce((sum, _, i) => sum + weight(i), 0) || 1;
      let cursor = start;
      return tokens.map((tk, i) => {
        const dur = ((end - start) * weight(i)) / total;
        const w = { text: tk, start: cursor, end: cursor + dur, space: /^\s+$/.test(tk) };
        cursor += dur;
        w.held = !w.space && dur / Math.max(tk.length, 1) > 170 && dur > 650;
        return w;
      });
    };
    const mergeIntoWords = (parts) => {
      const out = [];
      parts.forEach((p) => {
        p.text.split(/(\s+)/).filter(Boolean).forEach((tk) => {
          const space = /^\s+$/.test(tk);
          const prev = out.at(-1);
          if (!space && prev && !prev.space) { prev.text += tk; prev.end = p.end; }
          else out.push({ text: tk, start: p.start, end: p.end, space });
        });
      });
      out.forEach((w) => { w.held = !w.space && (w.end - w.start) / Math.max(w.text.length, 1) > 170 && w.end - w.start > 650; });
      return out;
    };

    const LYRICS_HOST = "https://spclient.wg.spotify.com/color-lyrics/v2";

    // Same request Spotify's own lyrics use (authenticated transport, cover in the path).
    const nativeLyrics = async (id, image) => {
      const res = await S.Platform.RequestBuilder.build()
        .withHost(LYRICS_HOST)
        .withPath(`/track/${encodeURIComponent(id)}/image/${encodeURIComponent(image)}`)
        .withQueryParameters({ format: "json", vocalRemoval: false })
        .withEndpointIdentifier("/track/{trackId}")
        .send();
      if (res?.status === 404) return { missing: true };
      if (res?.status >= 400) throw Object.assign(new Error(`lyrics HTTP ${res.status}`), { status: res.status });
      return res?.body;
    };
    // Fallback for clients without RequestBuilder.
    const cosmosLyrics = (id) =>
      S.CosmosAsync?.get(`${LYRICS_HOST}/track/${encodeURIComponent(id)}?format=json&vocalRemoval=false&market=from_token`, null, { "app-platform": "WebPlayer" });

    const fetchLyrics = async (item) => {
      const uri = item?.uri;
      if (cache.has(uri)) return cache.get(uri);
      const id = uri?.split(":")[2];
      if (!id || !uri.startsWith("spotify:track:")) return null;
      const m = item.metadata ?? {};
      const image = m.image_xlarge_url || m.image_large_url || m.image_url || "";
      let res = null;
      let failed = true;
      const sources = [];
      if (S.Platform?.RequestBuilder?.build) sources.push(() => nativeLyrics(id, image));
      sources.push(() => cosmosLyrics(id));
      for (const source of sources) {
        try {
          res = await source();
          if (res != null) failed = false;
          if (res?.lyrics || res?.missing) break;
        } catch (err) {
          // 404 means the track has no lyrics; anything else is worth retrying later.
          if (err?.status === 404 || /404/.test(String(err?.message ?? err))) failed = false;
          else console.warn("[Nebula] lyrics request failed:", err);
        }
      }
      let result = null;
      {
        const raw = res?.lyrics;
        if (raw?.lines?.length) {
          const synced = raw.syncType !== "UNSYNCED";
          const lines = raw.lines.map((l) => ({
            start: Number(l.startTimeMs) || 0,
            text: (l.words || "").replace(/^♪$/, "").trim(),
            syllables: l.syllables,
          }));
          lines.forEach((l, i) => {
            const next = lines[i + 1]?.start ?? l.start + 6000;
            // Instrumental breaks last until the next line; sung lines are capped
            // because the rest until the next line is usually silence.
            l.end = l.text
              ? Math.min(next - 80, l.start + Math.max(1400, l.text.length * 95 + 900))
              : next - 150;
            // Two lines on the same timestamp would give a negative length.
            l.end = Math.max(l.end, l.start + 200);
            l.words = synced && l.text ? wordsOf(l.text, l.start, l.end, l.syllables) : [];
          });
          result = { synced, lines };
        }
      }
      if (!failed) {
        cache.set(uri, result);
        if (cache.size > 60) cache.delete(cache.keys().next().value);
      }
      return result;
    };

    const indexAt = (ms) => {
      const lines = data?.lines ?? [];
      let lo = 0, hi = lines.length - 1, res = -1;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (lines[mid].start <= ms) { res = mid; lo = mid + 1; } else hi = mid - 1;
      }
      return res;
    };

    // --- Engine
    const karaokeOn = () => settings.karaoke !== "off" && !calm();

    // Line changes are timer-driven; the karaoke fill itself is pure CSS.
    function run() {
      clearTimeout(timer);
      if (!views.size || !data?.synced) return;
      const pos = now();
      views.forEach((v) => v.tick(pos));
      if (paused()) return;
      const next = data.lines[indexAt(pos) + 1];
      if (next) timer = setTimeout(run, Math.max(20, next.start - pos));
    }

    const onProgress = () => {
      if (!views.size) return;
      const p = playerPos();
      views.forEach((v) => v.progress?.(p));
      const drift = p - estimate();
      const jump = performance.now() < seekUntil ? 200 : 1200;
      if (Math.abs(drift) > jump) { resync(true); views.forEach((v) => v.reset()); run(); }
      // Playback is ahead of us: catch up and re-time the line being sung.
      else if (drift > 200) { resync(false); views.forEach((v) => v.reset()); run(); }
      // We ran ahead (the track stalled or started late): the clock holds still
      // until playback catches up, so nothing rewinds and the next line is on time.
      else if (drift < -200) { resync(false); run(); }
    };

    const onPlayPause = () => {
      // A seek made while paused only shows up here.
      const jumped = Math.abs(playerPos() - estimate()) > 1200;
      resync(jumped);
      if (jumped) views.forEach((v) => v.reset());
      views.forEach((v) => v.playState?.());
      run();
    };

    const loadTrack = async () => {
      const item = S.Player.data?.item;
      if (!item || !views.size) return;
      trackUri = item.uri;
      data = null;
      loaded = false;
      resync(true);
      views.forEach((v) => {
        // One view failing must not keep the others on the previous song.
        try { v.meta?.(item); } catch (err) { console.warn("[Nebula] lyrics view:", err); }
        v.loading();
      });
      let result = await fetchLyrics(item);
      // A failed request is not cached (only real answers are): try twice
      // more before settling on "no lyrics" for a song that may have them.
      for (let attempt = 0; attempt < 2 && !result && !cache.has(item.uri) && item.uri?.startsWith("spotify:track:"); attempt++) {
        await new Promise((done) => setTimeout(done, 2500));
        if (trackUri !== item.uri || !views.size) return;
        result = await fetchLyrics(item);
      }
      if (trackUri !== item.uri || !views.size) return;
      data = result;
      loaded = true;
      views.forEach((v) => v.render(data));
      resync(true);
      run();
    };

    const attach = (view) => {
      if (views.has(view)) return;
      const first = !views.size;
      views.add(view);
      if (first) {
        S.Player.addEventListener("songchange", loadTrack);
        S.Player.addEventListener("onplaypause", onPlayPause);
        S.Player.addEventListener("onprogress", onProgress);
        loadTrack();
        return;
      }
      const item = S.Player.data?.item;
      view.meta?.(item);
      if (loaded) { view.render(data); run(); } else view.loading();
    };

    const detach = (view) => {
      if (!views.delete(view) || views.size) return;
      clearTimeout(timer);
      S.Player.removeEventListener("songchange", loadTrack);
      S.Player.removeEventListener("onplaypause", onPlayPause);
      S.Player.removeEventListener("onprogress", onProgress);
      trackUri = "";
    };

    settingListeners.push((key) => {
      if (key === "karaoke") { views.forEach((v) => v.render(data)); run(); }
      if (key === "lyricsSize") requestAnimationFrame(() => views.forEach((v) => v.refresh()));
      if (["lyrics", "panelLyrics", "npv"].includes(key)) panel.update();
      if (key === "lyrics" && !settings.lyrics) closeFull();
    });

    // --- View: line list (shared)
    function createLines(viewport, { anchorRatio }) {
      const list = document.createElement("div");
      list.className = "nl-lines";
      const status = document.createElement("div");
      status.className = "nl-status";
      viewport.append(list, status);
      let els = [];
      let current = -2;
      let manual = 0;
      let manualTimer = 0;

      const place = () => {
        if (!els.length) return;
        const target = els[Math.max(current, 0)];
        const ratio = current < 0 ? 0 : anchorRatio;
        const base = -(target.offsetTop - viewport.clientHeight * ratio);
        const shift = Math.max(Math.min(base + manual, 0), -els.at(-1).offsetTop);
        if (manual) manual = shift - base;
        list.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0)`;
      };

      const plain = (index) => {
        const el = els[index];
        const line = data?.lines[index];
        if (!el || !line) return;
        el.classList.remove("is-karaoke");
        if (line.text) {
          if (el.childElementCount) el.textContent = line.text;
          return;
        }
        el.querySelectorAll("span").forEach((dot) => dot.removeAttribute("style"));
      };

      // Karaoke timing is handed to CSS once per line (delay + duration per
      // letter/word). Spotify's scrollbars re-measure the whole panel on every
      // DOM mutation, so nothing here may change per frame.
      const timing = (el, start, dur, pos) => {
        el.style.setProperty("--ws", `${Math.round(start - pos)}ms`);
        el.style.setProperty("--wd", `${Math.max(Math.round(dur), 60)}ms`);
      };

      const split = (index, pos) => {
        const line = data?.lines[index];
        const el = els[index];
        if (!line || !el || !karaokeOn()) return;
        if (!line.text) {
          const dots = [...el.querySelectorAll("span")];
          const step = (line.end - line.start) / dots.length;
          dots.forEach((dot, i) => timing(dot, line.start + step * i, step, pos));
          el.classList.add("is-karaoke");
          return;
        }
        if (!line.words.length) return;
        const byLetter = settings.karaoke === "letter";
        const sung = line.words.filter((w) => !w.space);
        const lineEnd = data.lines[index + 1]?.start ?? line.end;
        const frag = document.createDocumentFragment();
        line.words.forEach((w) => {
          if (w.space) { frag.append(document.createTextNode(w.text)); return; }
          const word = document.createElement("span");
          word.className = "nl-word";
          // held words stay zoomed until the next word starts (or the line ends)
          const nextStart = sung[sung.indexOf(w) + 1]?.start ?? lineEnd;
          word.style.setProperty("--ws", `${Math.round(w.start - pos)}ms`);
          word.style.setProperty("--wh", `${Math.max(Math.round(nextStart - w.start), 300)}ms`);
          if (w.held) word.classList.add("is-held");
          word.dataset.t = w.text;
          const chars = byLetter ? [...w.text] : [w.text];
          const step = (w.end - w.start) / chars.length;
          chars.forEach((ch, i) => {
            const c = document.createElement("span");
            c.className = "nl-ch";
            c.textContent = ch;
            timing(c, w.start + step * i, step, pos);
            word.append(c);
          });
          frag.append(word);
        });
        el.textContent = "";
        el.append(frag);
        el.classList.add("is-karaoke");
      };

      // Far lines all look the same (distance is capped), so a line change only
      // has to restyle the few lines around the old and the new position.
      const REACH = 5;
      const style = (i, index) => {
        const el = els[i];
        if (!el) return;
        el.classList.toggle("is-active", i === index);
        el.classList.toggle("is-past", i < index);
        el.style.setProperty("--nl-dist", Math.min(Math.abs(i - index), 4));
      };
      const setActive = (index, pos) => {
        if (current >= 0 && current !== index) plain(current);
        const from = current;
        current = index;
        if (from < -1 || Math.abs(from - index) > 40) {
          els.forEach((_, i) => style(i, index));
        } else {
          const lo = Math.min(from, index) - REACH;
          const hi = Math.max(from, index) + REACH;
          for (let i = Math.max(lo, 0); i <= Math.min(hi, els.length - 1); i++) style(i, index);
        }
        split(index, pos);
        if (manual === 0) place();
      };

      // The anchor depends on the viewport height and on where lines wrap.
      let sized = "";
      const resized = new ResizeObserver(() => {
        const size = `${viewport.clientWidth}x${viewport.clientHeight}`;
        if (size === sized) return;
        sized = size;
        place();
      });
      resized.observe(viewport);

      viewport.addEventListener("wheel", (e) => {
        e.preventDefault();
        manual -= e.deltaY;
        place();
        clearTimeout(manualTimer);
        // Unsynced lyrics are read by hand: they stay where they were scrolled to.
        if (data?.synced) manualTimer = setTimeout(() => { manual = 0; place(); }, 3000);
      }, { passive: false });

      list.addEventListener("click", (e) => {
        const el = e.target.closest(".nl-line");
        if (!el || !data?.synced) return;
        manual = 0;
        seekTo(data.lines[Number(el.dataset.i)].start);
      });

      return {
        loading() {
          list.textContent = "";
          els = [];
          current = -2;
          status.textContent = t("loading");
        },
        render(d) {
          list.textContent = "";
          els = [];
          current = -2;
          manual = 0;
          viewport.dataset.synced = String(!!d?.synced);
          status.textContent = d ? (d.synced ? "" : t("unsynced")) : t("none");
          if (!d) return;
          const frag = document.createDocumentFragment();
          d.lines.forEach((l, i) => {
            const el = document.createElement("div");
            el.className = "nl-line";
            el.dataset.i = i;
            el.dir = "auto";
            if (!l.text) {
              el.classList.add("is-interlude");
              el.innerHTML = "<span></span><span></span><span></span>";
            } else {
              el.textContent = l.text;
            }
            frag.append(el);
            els.push(el);
          });
          list.append(frag);
          requestAnimationFrame(place);
        },
        tick(pos) {
          if (!data?.synced || !els.length) return;
          const index = indexAt(pos);
          if (index !== current) setActive(index, pos);
        },
        reset() {
          if (current >= 0) plain(current);
          current = -2;
        },
        refresh: place,
      };
    }

    // --- View: full screen
    const svg = (name) => `<svg viewBox="0 0 16 16" fill="currentColor">${S.SVGIcons?.[name] ?? ""}</svg>`;
    let full = null;

    // Linux draws its "..." app menu natively on top of the page, so CSS cannot
    // cover it. Elsewhere this call owns the window buttons: leave those alone.
    const nativeMenu = (show) => {
      if (S.Platform?.PlatformData?.app_platform !== "Linux") return;
      try {
        S.Platform?.ControlMessageAPI?._updateUiClient?.setButtonsVisibility?.({ showButtons: show })?.catch?.(() => {});
      } catch {}
    };
    nativeMenu(true);
    const openFull = () => {
      if (full) return;
      const el = document.createElement("div");
      el.id = "nebula-lyrics";
      el.setAttribute("role", "dialog");
      el.lang = spotifyLocale();
      el.innerHTML = `
        <button class="nl-close" type="button"></button>
        <button class="nl-fs" type="button"></button>
        <button class="nl-size" type="button"><span>A</span><span>A</span></button>
        <div class="nl-stage">
          <aside class="nl-now">
            <div class="nl-cover"><img alt=""></div>
            <div class="nl-meta">
              <div class="nl-names"><div class="nl-title"></div><div class="nl-artist"></div></div>
              <button class="nl-btn nl-like" data-act="like" type="button"></button>
            </div>
            <div class="nl-seek">
              <div class="nl-progress"><div class="nl-progress-track"><div class="nl-progress-fill"></div></div><div class="nl-knob"><i></i></div></div>
              <div class="nl-times"><span class="nl-elapsed"></span><span class="nl-total"></span></div>
            </div>
            <div class="nl-controls">
              <button class="nl-btn nl-ghost" data-act="shuffle" type="button"></button>
              <button class="nl-btn" data-act="back" type="button"></button>
              <button class="nl-btn nl-play" data-act="play" type="button"></button>
              <button class="nl-btn" data-act="next" type="button"></button>
              <button class="nl-btn nl-ghost" data-act="repeat" type="button"></button>
            </div>
            <div class="nl-tray">
              <div class="nl-next" hidden><img alt=""><div><span class="nl-next-label"></span><span class="nl-next-title"></span></div></div>
              <div class="nl-vol">
                <button class="nl-btn nl-ghost" data-act="mute" type="button"></button>
                <div class="nl-vol-bar"><div class="nl-vol-track"><div class="nl-vol-fill"></div></div><div class="nl-knob"><i></i></div></div>
              </div>
            </div>
          </aside>
          <section class="nl-viewport"></section>
        </div>`;
      const q = (sel) => el.querySelector(sel);
      q(".nl-close").innerHTML = svg("x");
      q(".nl-close").setAttribute("aria-label", t("close"));
      q('[data-act="back"]').innerHTML = svg("skip-back");
      q('[data-act="next"]').innerHTML = svg("skip-forward");
      q(".nl-close").addEventListener("click", closeFull);
      q('[data-act="shuffle"]').innerHTML = svg("shuffle");
      q('[data-act="shuffle"]').setAttribute("aria-label", t("shuffle"));
      q('[data-act="repeat"]').setAttribute("aria-label", t("repeat"));
      q('[data-act="like"]').setAttribute("aria-label", t("like"));
      q(".nl-next-label").textContent = t("upNext");
      q('[data-act="mute"]').setAttribute("aria-label", t("volume"));

      // Volume: click or drag, applied while dragging.
      // Read once: the handles move the other way in right-to-left languages.
      const rtl = getComputedStyle(document.documentElement).direction === "rtl" ? -1 : 1;
      const rtlSign = () => rtl;
      const volBar = q(".nl-vol-bar");
      const volume = () => { try { return S.Player.getMute?.() ? 0 : S.Player.getVolume() ?? 1; } catch { return 1; } };
      const paintVolume = (v = volume()) => {
        const ratio = Math.min(Math.max(v, 0), 1);
        q(".nl-vol-fill").style.transform = `scaleX(${ratio.toFixed(3)})`;
        q(".nl-vol-bar .nl-knob").style.transform = `translateX(${(ratio * 100 * rtlSign()).toFixed(2)}%)`;
        q('[data-act="mute"]').innerHTML = svg(v === 0 ? "volume-off" : v < 0.5 ? "volume-one-wave" : "volume-two-wave");
      };
      let volDrag = false;
      const volAt = (e) => {
        const r = volBar.getBoundingClientRect();
        let ratio = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
        if (getComputedStyle(volBar).direction === "rtl") ratio = 1 - ratio;
        return ratio;
      };
      const setVolume = (v) => safe("volume", () => {
        if (v > 0 && S.Player.getMute?.()) S.Player.setMute?.(false);
        S.Player.setVolume(v);
        paintVolume(v);
      });
      volBar.addEventListener("pointerdown", (e) => {
        if (e.button !== 0) return;
        volBar.setPointerCapture(e.pointerId);
        volDrag = true;
        setVolume(volAt(e));
      });
      volBar.addEventListener("pointermove", (e) => { if (volDrag) setVolume(volAt(e)); });
      const volEnd = () => { volDrag = false; };
      volBar.addEventListener("pointerup", volEnd);
      volBar.addEventListener("pointercancel", volEnd);
      paintVolume();

      // Cover: the previous one stays behind while the new one fades in.
      const coverImg = q(".nl-cover img");
      let coverGen = 0;
      const setCover = (url) => {
        if (!url || coverImg.dataset.url === url) return;
        const mine = ++coverGen;
        const old = coverImg.dataset.url;
        coverImg.dataset.url = url;
        if (!old) { coverImg.src = url; return; }
        const pre = new Image();
        const ready = new Promise((done) => { pre.onload = pre.onerror = done; });
        pre.src = url;
        ready.then(() => {
          if (mine !== coverGen) return;
          q(".nl-cover").style.backgroundImage = `url("${old}")`;
          coverImg.src = url;
          if (!calm()) coverImg.animate([{ opacity: 0, scale: 1.04 }, { opacity: 1, scale: 1 }], { duration: 700, easing: "cubic-bezier(.22, 1, .36, 1)" });
        });
      };
      q(".nl-size").setAttribute("aria-label", t("textSize"));
      q(".nl-size").title = t("textSize");
      q(".nl-size").addEventListener("click", () => cycleSize(1));
      q(".nl-fs").setAttribute("aria-label", t("fullscreen"));
      q(".nl-fs").title = t("fullscreen");
      q(".nl-fs").addEventListener("click", toggleScreen);
      const screenIcon = () => { q(".nl-fs").innerHTML = svg(document.fullscreenElement ? "minimize" : "fullscreen"); };
      screenIcon();

      // Seek bar: click or drag. The player is only told once, on release.
      const bar = q(".nl-progress");
      const fillEl = q(".nl-progress-fill");
      const knobEl = q(".nl-progress .nl-knob");
      const clock2 = (ms) => {
        const s = Math.max(0, Math.floor(ms / 1000));
        return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
      };
      let shownTime = "";
      let paintedPos = -1e9;
      const paint = (pos, instant = false) => {
        const dur = playerDur() || 1;
        const label = `${clock2(pos)}|${clock2(dur)}`;
        if (!instant && label === shownTime) return;
        // A seek or a new song moves the handle at once instead of sliding.
        bar.classList.toggle("is-jump", instant || Math.abs(pos - paintedPos) > 2500);
        paintedPos = pos;
        const ratio = Math.min(Math.max(pos / dur, 0), 1);
        fillEl.style.transform = `scaleX(${ratio.toFixed(4)})`;
        knobEl.style.transform = `translateX(${(ratio * 100 * rtlSign()).toFixed(2)}%)`;
        if (label === shownTime) return;
        shownTime = label;
        q(".nl-elapsed").textContent = clock2(pos);
        q(".nl-total").textContent = clock2(dur);
      };
      let drag = null;
      const dragPos = (e) => {
        const r = bar.getBoundingClientRect();
        let ratio = Math.min(Math.max((e.clientX - r.left) / r.width, 0), 1);
        if (getComputedStyle(bar).direction === "rtl") ratio = 1 - ratio;
        return ratio * playerDur();
      };
      bar.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || !playerDur()) return;
        bar.setPointerCapture(e.pointerId);
        bar.classList.add("is-dragging");
        drag = dragPos(e);
        paint(drag, true);
      });
      bar.addEventListener("pointermove", (e) => {
        if (drag === null) return;
        drag = dragPos(e);
        paint(drag, true);
      });
      const drop = (commit) => {
        if (drag === null) return;
        const target = drag;
        drag = null;
        bar.classList.remove("is-dragging");
        if (!commit) return;
        seekTo(target);
      };
      bar.addEventListener("pointerup", () => drop(true));
      bar.addEventListener("pointercancel", () => drop(false));

      // Cinema mode: the pointer and corner buttons fade out after a pause.
      let idleTimer = 0;
      const wake = () => {
        el.classList.remove("is-idle");
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => el.classList.add("is-idle"), 3000);
      };
      el.addEventListener("pointermove", wake, { passive: true });
      el.addEventListener("pointerdown", wake, { passive: true });
      wake();
      // Shuffle, repeat, like and the next track are read back from the player
      // a moment after a click, because Spotify applies them asynchronously.
      const modes = () => safe("lyrics modes", () => {
        const repeat = S.Player.getRepeat?.() ?? 0;
        q('[data-act="shuffle"]').classList.toggle("is-on", !!S.Player.getShuffle?.());
        q('[data-act="repeat"]').classList.toggle("is-on", repeat > 0);
        q('[data-act="repeat"]').innerHTML = svg(repeat === 2 ? "repeat-once" : "repeat");
        if (!volDrag) paintVolume();
        const liked = !!S.Player.getHeart?.();
        q('[data-act="like"]').classList.toggle("is-on", liked);
        q('[data-act="like"]').innerHTML = svg(liked ? "heart-active" : "heart");
        const md = S.Queue?.nextTracks?.find((n) => !n.removed?.length && !n.blocked?.length)?.contextTrack?.metadata;
        const next = q(".nl-next");
        next.hidden = !md?.title;
        if (md?.title) {
          const title = md.artist_name ? `${md.title} · ${md.artist_name}` : md.title;
          if (q(".nl-next-title").textContent !== title) q(".nl-next-title").textContent = title;
          const img = (md.image_small_url || md.image_url || "").replace(/^spotify:image:/, "https://i.scdn.co/image/");
          q(".nl-next img").hidden = !img;
          if (img && q(".nl-next img").getAttribute("src") !== img) q(".nl-next img").src = img;
        }
      });
      let modesTimer = 0;
      const modesSoon = () => { clearTimeout(modesTimer); modesTimer = setTimeout(modes, 350); };
      q(".nl-now").addEventListener("click", (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (!act) return;
        if (act === "mute") { safe("mute", () => S.Player.toggleMute?.()); setTimeout(paintVolume, 150); }
        if (act === "back") S.Player.back();
        if (act === "next") S.Player.next();
        if (act === "play") S.Player.togglePlay();
        if (act === "shuffle") S.Player.toggleShuffle?.();
        if (act === "repeat") S.Player.toggleRepeat?.();
        if (act === "like") S.Player.toggleHeart?.();
        modesSoon();
      });

      const lines = createLines(q(".nl-viewport"), { anchorRatio: 0.34 });
      const playState = () => { q(".nl-play").innerHTML = svg(paused() ? "play" : "pause"); };
      full = {
        el,
        ...lines,
        meta(item) {
          if (!item) return;
          setCover(imageOf(item));
          const title = item.name || item.metadata?.title || "";
          const artists = item.artists?.map((a) => a.name).join(", ") || item.metadata?.artist_name || "";
          const album = item.album?.name || item.metadata?.album_title || "";
          q(".nl-title").textContent = title;
          // The album only adds something when it is not the song's own name.
          q(".nl-artist").textContent = album && album.toLowerCase() !== title.toLowerCase() ? `${artists} · ${album}` : artists;
          playState();
          modes();
          modesSoon();
        },
        playState() { playState(); modesSoon(); },
        progress(pos) { if (drag === null) paint(pos); },
        screenIcon,
        dispose() { clearTimeout(idleTimer); clearTimeout(modesTimer); },
      };
      document.body.append(el);
      root.dataset.nebulaLyrics = "";
      nativeMenu(false);
      document.addEventListener("keydown", onKey);
      document.addEventListener("fullscreenchange", screenIcon);
      paint(playerPos(), true);
      attach(full);
      visibility.forEach((fn) => fn(true));
    };

    function closeFull() {
      if (!full) return;
      const leaving = full;
      full = null;
      detach(leaving);
      leaving.dispose();
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", leaving.screenIcon);
      if (ownScreen && document.fullscreenElement) safe("exit fullscreen", () => document.exitFullscreen());
      ownScreen = false;
      delete root.dataset.nebulaLyrics;
      nativeMenu(true);
      leaving.el.classList.add("is-leaving");
      setTimeout(() => leaving.el.remove(), 280);
      visibility.forEach((fn) => fn(false));
    }

    // Real full screen (F or the corner button); left again when the lyrics close.
    let ownScreen = false;
    function toggleScreen() {
      safe("fullscreen", () => {
        if (document.fullscreenElement) {
          document.exitFullscreen();
          ownScreen = false;
        } else {
          ownScreen = true;
          document.documentElement.requestFullscreen()?.catch?.(() => { ownScreen = false; });
        }
      });
    }

    const SIZES = ["s", "m", "l"];
    const cycleSize = (step, wrap = true) => {
      const i = SIZES.indexOf(settings.lyricsSize);
      // The corner button wraps around; the + and - keys stop at the ends.
      const next = wrap ? (i + step + SIZES.length) % SIZES.length : Math.min(Math.max(i + step, 0), SIZES.length - 1);
      if (SIZES[next] !== settings.lyricsSize) saveSetting("lyricsSize", SIZES[next]);
    };
    const onKey = (e) => {
      if (e.key === "Escape") { closeFull(); return; }
      if (e.ctrlKey || e.altKey || e.metaKey || e.target.closest?.("input, textarea, [contenteditable]")) return;
      const key = e.key.toLowerCase();
      if (key === "f") { e.preventDefault(); toggleScreen(); }
      // Arrows jump five seconds; + and - change the text size.
      if (key === "arrowleft" || key === "arrowright") {
        e.preventDefault();
        const rtl = getComputedStyle(document.documentElement).direction === "rtl";
        const forward = (key === "arrowright") !== rtl;
        seekTo(Math.min(Math.max(estimate() + (forward ? 5000 : -5000), 0), Math.max(playerDur() - 500, 0)));
      }
      if (key === "+" || key === "=" || key === "-") {
        e.preventDefault();
        cycleSize(key === "-" ? -1 : 1, false);
      }
    };

    // --- View: right panel
    const panel = (() => {
      let card = null;
      let view = null;

      const build = () => {
        card = document.createElement("section");
        card.className = "nebula-lyrics-card";
        card.innerHTML = `
          <header class="nlc-head"><span class="nlc-title"></span><button class="nlc-expand" type="button"></button></header>
          <div class="nl-viewport nlc-viewport"></div>`;
        card.querySelector(".nlc-title").textContent = t("lyrics");
        const expand = card.querySelector(".nlc-expand");
        expand.innerHTML = svg("fullscreen");
        expand.setAttribute("aria-label", t("expand"));
        expand.addEventListener("click", openFull);
        view = createLines(card.querySelector(".nlc-viewport"), { anchorRatio: 0.3 });
      };

      const mount = () => {
        // Spotify serves two builds of this panel. The newer one has no named
        // widget: the cover (or a looping video) is the first block of the
        // scrolling list.
        const list = document.querySelector(".Root__right-sidebar #Desktop_PanelContainer_Id .main-actionBar-ActionBarContainer > div > div");
        const widget = document.querySelector(".Root__right-sidebar .main-nowPlayingView-nowPlayingWidget") ||
          document.querySelector('.Root__right-sidebar [data-testid="NPV_Panel_OpenDiv"] > div:first-child') ||
          (list && [...list.children].find((el) => {
            if (el.tagName !== "DIV") return false;
            // The queue and other panels reuse this container: only the Now
            // Playing list has the track title right after the cover. Our own
            // card can sit between the two (panel lyrics without the ring).
            let after = el.nextElementSibling;
            while (after && after.matches(".nebula-np, .nebula-lyrics-card")) after = after.nextElementSibling;
            return !!after?.querySelector(":scope > div > div > .main-trackInfo-overlay");
          }));
        if (!widget) {
          delete root.dataset.nebulaNpv;
          if (view) detach(view);
          return;
        }
        const useHero = !!hero && settings.npv === "ring";
        const showLyrics = settings.lyrics && settings.panelLyrics;

        if (useHero) {
          root.dataset.nebulaNpv = "";
          if (!hero.el.isConnected || hero.el.nextElementSibling !== (showLyrics && card ? card : widget)) {
            widget.before(hero.el);
            hero.render();
            hero.progress();
          }
        } else {
          delete root.dataset.nebulaNpv;
          if (hero?.el.isConnected) hero.el.remove();
        }

        if (!showLyrics) {
          if (card?.isConnected) { card.remove(); detach(view); }
          return;
        }
        if (!card) build();
        const anchor = useHero ? hero.el : widget;
        if (anchor.nextElementSibling !== card) anchor.after(card);
        attach(view);
      };

      onDomChange(mount);
      mount();
      return { update: mount };
    })();

    return {
      toggle: () => (full ? closeFull() : openFull()),
      open: () => { if (!full) openFull(); },
      onVisibility: (fn) => visibility.push(fn),
    };
  }
})();
