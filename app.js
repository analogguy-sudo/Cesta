'use strict';
// Cesta – gemeinsame Einkaufsliste mit Vorrat, Deutsch/Spanisch.
// Daten liegen in Supabase (Tabellen cesta_*); mit ?demo läuft die App ohne Konto nur im Browser.

const T = {
  de: {
    tagline: 'Einkaufsliste & Vorrat für den ganzen Haushalt', email: 'E-Mail', password: 'Passwort', login: 'Anmelden',
    forgot: 'Passwort vergessen?', forgotNeedEmail: 'Bitte zuerst die E-Mail eintragen.', forgotSent: 'Link zum Zurücksetzen ist unterwegs.',
    setPasswordHint: 'Lege dein Passwort fest.', newPassword: 'Neues Passwort', savePassword: 'Passwort speichern', passwordSaved: 'Passwort gespeichert.',
    loginFailed: 'Anmeldung fehlgeschlagen. E-Mail und Passwort prüfen.',
    tabList: 'Liste', tabStock: 'Vorrat', tabCatalog: 'Sortiment', tabSettings: 'Einstellungen',
    searchList: 'Was brauchst du?', searchStock: 'Produkt zum Vorrat hinzufügen …', searchCatalog: 'Sortiment durchsuchen …',
    create: 'neu anlegen', onList: 'auf der Liste', inStock: 'im Vorrat', add: 'hinzufügen',
    emptyList: 'Die Liste ist leer.', emptyListHint: 'Oben suchen und antippen, um etwas hinzuzufügen.',
    emptyStock: 'Noch nichts im Vorrat.', emptyStockHint: 'Füge oben Produkte hinzu, deren Bestand du im Blick haben willst.',
    finish: 'Einkauf abschließen', shopping: 'Einkauf', startShopping: '🛒 Einkauf starten', inCart: 'Im Wagen',
    shopProgress: (d, n) => `${d} von ${n} im Wagen`, allInCart: 'Alles im Wagen! 🎉', finishDone: n => `${n} erledigt – Vorrat aktualisiert.`, addLow: n => `Knappe Vorräte auf die Liste (${n})`,
    addedLow: n => `${n} auf die Liste gesetzt.`, autoAdded: x => `${x} ist knapp – auf die Liste gesetzt.`,
    added: x => `${x} hinzugefügt.`, already: x => `${x} steht schon auf der Liste.`,
    min: n => `mindestens ${n}`, low: 'knapp', noCategory: 'Ohne Kategorie',
    editProduct: 'Produkt bearbeiten', newProduct: 'Neues Produkt', nameDe: 'Name (Deutsch)', nameEs: 'Name (Spanisch)', emoji: 'Symbol',
    category: 'Kategorie', unit: 'Einheit', threshold: 'Mindestmenge', stock: 'Bestand', thresholdHint: '0 = kein Vorrat führen',
    save: 'Speichern', cancel: 'Abbrechen', delete: 'Löschen', confirmDelete: x => `„${x}“ wirklich löschen?`, close: 'Fertig',
    editCategories: 'Kategorien bearbeiten', newCategory: 'Neue Kategorie', confirmDeleteCategory: x => `Kategorie „${x}“ löschen? Die Produkte bleiben erhalten.`,
    addProduct: '+ Produkt', allIcons: 'Alle Symbole', fewerIcons: 'Weniger Symbole',
    cleanup: 'Aussortieren', cleanupHint: 'Tippe alles an, was ihr nie braucht, und lösche es dann auf einmal.', selectAll: 'alle', selectNone: 'keine',
    deleteSelected: n => `${n} löschen`, confirmDeleteMany: n => `${n} ${n === 1 ? 'Produkt' : 'Produkte'} endgültig aus dem Sortiment löschen?`, deletedMany: n => `${n} gelöscht.`,
    fillIcons: n => `Fehlende Symbole ergänzen (${n})`, iconsFilled: n => `${n} Symbole ergänzt.`,
    language: 'Sprache', theme: 'Design', themeSystem: 'System', themeLight: 'Hell', themeDark: 'Dunkel',
    household: 'Haushalt', members: 'Mitglieder', invite: 'Einladungscode erstellen', inviteHint: 'Code an die andere Person schicken. Gilt 7 Tage und einmal.',
    shareInvite: 'Einladung senden', copied: 'Einladung kopiert – jetzt z. B. in WhatsApp einfügen.',
    shareText: (c, u) => `Komm in meinen Cesta-Haushalt, dann teilen wir die Einkaufsliste: ${u}\nCode: ${c}`,
    joinConfirm: c => `Mit Code ${c} dem Haushalt beitreten? Dein bisheriger Haushalt wird dabei aufgelöst.`,
    join: 'Mit Code beitreten', joinPrompt: 'Einladungscode', joinWarn: 'Du verlässt dabei deinen bisherigen Haushalt.', joined: 'Haushalt beigetreten.',
    data: 'Daten', export: 'Sicherung herunterladen', import: 'Sicherung einspielen',
    importConfirm: (c, p) => `Sortiment, Liste und Vorrat durch die Sicherung ersetzen? (${c} Kategorien, ${p} Produkte)`,
    importDone: 'Sicherung eingespielt.', importBad: 'Diese Datei ist keine Cesta-Sicherung.',
    account: 'Konto', logout: 'Abmelden', demo: 'Demo – Daten nur in diesem Browser',
    live: 'live', offline: 'offline', saveFailed: 'Speichern fehlgeschlagen – wird neu geladen.',
    units: { pack: 'Pkg.', piece: 'Stk.', kg: 'kg', g: 'g', l: 'l', ml: 'ml', bottle: 'Fl.', can: 'Dose' },
    tabRecipes: 'Rezepte', searchRecipes: 'Rezepte durchsuchen …', back: 'Rezepte',
    emptyRecipes: 'Noch keine Rezepte.', emptyRecipesHint: 'Lege dein erstes Rezept an oder probiere das Beispiel.',
    addRecipe: '+ Rezept', sampleRecipe: 'Beispielrezept anlegen', newRecipe: 'Neues Rezept', editRecipe: 'Rezept bearbeiten',
    servings: 'Portionen', servingsFor: 'Zutaten für', minutes: 'Zeit (Min.)', minShort: n => `${n} Min.`, ingredients: 'Zutaten', steps: 'Zubereitung',
    stepsDe: 'Zubereitung (Deutsch)', stepsEs: 'Zubereitung (Spanisch)', stepsHint: 'Ein Schritt pro Zeile. Zeiten wie „20 Min.“ werden im Kochmodus zum Timer.',
    ingredientsHint: 'Menge, Einheit, Name. Nach einem Komma folgt ein Hinweis, z. B. „Zwiebeln, fein gewürfelt“.',
    qty: 'Menge', ingName: 'Zutat', addIngredient: '+ Zutat', noSteps: 'Noch keine Schritte.',
    startCooking: '👩‍🍳 Kochen starten', cooking: 'Kochen', missingToList: n => `Fehlendes auf die Liste (${n})`, allThere: 'Alles da ✓',
    toListTitle: 'Auf die Einkaufsliste', toListHint: 'Vorausgewählt ist, was im Vorrat fehlt.', notInCatalog: 'neu im Sortiment',
    statusStock: 'im Vorrat', statusList: 'auf der Liste', statusMissing: 'fehlt', putOnList: n => `${n} auf die Liste`, nothingSelected: 'Nichts ausgewählt.',
    prepare: 'Zutaten bereitlegen', prepareHint: 'Hake ab, was bereitsteht.', step: (i, n) => `Schritt ${i} von ${n}`, stepN: i => `Schritt ${i}`,
    letsGo: 'Los geht’s', next: 'Weiter', prev: 'Zurück', done: 'Fertig', enjoy: 'Guten Appetit!', enjoyHint: 'Alle Schritte erledigt.',
    withThis: 'Dazu', startTimer: x => `⏱ ${x}`, timerRunning: 'Timer läuft schon.', timerDone: x => `⏰ ${x} ist um!`, timerOff: 'Timer beenden?',
    awakeOff: 'Der Bildschirm kann hier ausgehen. Tippe einmal auf den Bildschirm. Hilft das nicht: Einstellungen → Anzeige & Helligkeit → Automatische Sperre → Nie (und iOS aktualisieren).',
    timersRunning: 'Es laufen noch Timer. Kochmodus trotzdem beenden?', confirmDeleteRecipe: x => `Rezept „${x}“ löschen?`,
    missingN: n => n === 1 ? '1 fehlt' : `${n} fehlen`,
    course: 'Gang', allCourses: 'Alle', noCourse: 'Ohne Zuordnung',
    manageStores: '🏪 Läden & Reihenfolge', storesHint: 'Liste so sortieren, wie ihr durch den Laden geht', stores: 'Läden',
    storesIntro: 'Pro Laden die Kategorien in die Reihenfolge bringen, in der ihr durch den Laden geht. Auf der Liste und beim Einkaufen oben den Laden wählen.',
    newStore: 'Neuer Laden', storeName: 'Name', storeNamePh: 'z. B. Mercadona', storeOrder: 'Reihenfolge im Laden',
    storeOrderHint: 'Mit ↑ und ↓ sortieren – was ihr zuerst seht, nach oben.', confirmDeleteStore: x => `Laden „${x}“ löschen?`, standardOrder: 'Standard',
    voiceHint: 'Sprachsteuerung (Beta): „weiter“, „zurück“, „Timer“, „vorlesen“, „Zutaten“, „stopp“', voiceDenied: 'Kein Zugriff aufs Mikrofon. In den Einstellungen für Safari erlauben.',
    voiceNoTimer: 'In diesem Schritt gibt es keinen Timer.',
    photoPick: 'Foto', photoRemove: 'Foto entfernen', photoUploading: 'Foto wird hochgeladen …', photoError: 'Das Foto konnte nicht geladen werden.',
    weekPlan: 'Wochenplan', thisWeek: 'Diese Woche', nextWeek: 'Nächste Woche', lastWeek: 'Letzte Woche', today: 'Heute', add: 'Hinzufügen',
    servingsN: n => `${n} Portionen`, planIt: 'Einplanen', planWhen: x => `„${x}“ einplanen`, planAdded: x => `Eingeplant: ${x}`,
    planText: 'Oder ohne Rezept', planTextPh: 'z. B. Reste, Essen gehen', planToList: n => `Fehlendes für die Woche auf die Liste (${n})`,
    planAllThere: 'Für die Woche ist alles da', planToListTitle: 'Einkauf für den Wochenplan',
    planToListHint: 'Mengen aus allen Rezepten ab heute zusammengerechnet. Was im Vorrat ist, ist nicht angehakt.',
    notes: 'Notizen', notesHint: 'z. B. „nächstes Mal weniger Salz“ – erscheint auch im Kochmodus.', favorites: 'Favoriten',
    favOn: 'Zu Favoriten', favOff: 'Aus Favoriten entfernen', cookedInfo: (n, when) => `${n}× gekocht · zuletzt ${when}`, neverCooked: 'Noch nie gekocht',
    cookable: 'Was kann ich kochen?', cookableHint: 'Abgeglichen mit eurem Vorrat. Wasser zählt immer als da.', canCookAll: 'Alles da', canCookFew: 'Fehlt nur wenig', canCookMore: 'Fehlt mehr',
    lacks: x => `fehlt: ${x}`, noCookable: 'Keine Rezepte mit verknüpften Zutaten.',
    courses: { starter: 'Vorspeise', tapas: 'Tapa', main: 'Hauptspeise', grill: 'Grill', dessert: 'Dessert', baking: 'Kuchen & Gebäck', snack: 'Snack', sauce: 'Sauce' },
    coursesPl: { starter: 'Vorspeisen', tapas: 'Tapas', main: 'Hauptspeisen', grill: 'Grill', dessert: 'Desserts', baking: 'Kuchen & Gebäck', snack: 'Snacks', sauce: 'Saucen' },
    noRecipesHere: 'Hier gibt es noch keine Rezepte.',
    manageCatalog: '📦 Sortiment verwalten', catalogHint: (p, c) => `${p} Produkte in ${c} Kategorien`, backSettings: 'Einstellungen',
    importRecipe: '⤓ Importieren', importTitle: 'Rezept importieren', importUrl: 'Link zur Rezeptseite', importUrlBtn: 'Von Website laden', or: 'oder',
    importFile: 'Datei wählen (Foto, PDF, Text)', importFileHint: 'Fotos liest eine Texterkennung – beim ersten Mal lädt sie einige MB.',
    importText: 'Rezepttext einfügen', importTextPh: 'Titel, Zutaten, Zubereitung …', importTextBtn: 'Text übernehmen',
    importLoading: 'Lade Seite …', importReading: 'Lese Datei …', importOcr: n => `Texterkennung … ${n} %`, importFailed: 'Import fehlgeschlagen.',
    importNoRecipe: 'Kein Rezept sicher erkannt – bitte prüfen und ergänzen.', importCheck: 'Importiert – bitte prüfen und speichern.',
    importBadUrl: 'Das ist kein gültiger Link.', importDemo: 'Import von Websites geht nur mit Konto.',
    runits: { '': '–', g: 'g', kg: 'kg', ml: 'ml', l: 'l', piece: 'Stk.', tbsp: 'EL', tsp: 'TL', pinch: 'Prise', pack: 'Pkg.', can: 'Dose', bunch: 'Bund', clove: 'Zehe', cup: 'Tasse' }
  },
  es: {
    tagline: 'Lista de la compra y despensa para todo el hogar', email: 'Correo', password: 'Contraseña', login: 'Entrar',
    forgot: '¿Olvidaste la contraseña?', forgotNeedEmail: 'Primero escribe tu correo.', forgotSent: 'Te enviamos un enlace para restablecerla.',
    setPasswordHint: 'Elige tu contraseña.', newPassword: 'Nueva contraseña', savePassword: 'Guardar contraseña', passwordSaved: 'Contraseña guardada.',
    loginFailed: 'No se pudo entrar. Revisa correo y contraseña.',
    tabList: 'Lista', tabStock: 'Despensa', tabCatalog: 'Productos', tabSettings: 'Ajustes',
    searchList: '¿Qué necesitas?', searchStock: 'Añadir producto a la despensa …', searchCatalog: 'Buscar productos …',
    create: 'crear', onList: 'en la lista', inStock: 'en la despensa', add: 'añadir',
    emptyList: 'La lista está vacía.', emptyListHint: 'Busca arriba y toca para añadir algo.',
    emptyStock: 'La despensa está vacía.', emptyStockHint: 'Añade arriba los productos que quieres controlar.',
    finish: 'Terminar la compra', shopping: 'Compra', startShopping: '🛒 Empezar la compra', inCart: 'En el carro',
    shopProgress: (d, n) => `${d} de ${n} en el carro`, allInCart: '¡Todo en el carro! 🎉', finishDone: n => `${n} comprados – despensa actualizada.`, addLow: n => `Añadir lo que falta a la lista (${n})`,
    addedLow: n => `${n} añadidos a la lista.`, autoAdded: x => `Queda poco ${x} – añadido a la lista.`,
    added: x => `${x} añadido.`, already: x => `${x} ya está en la lista.`,
    min: n => `mínimo ${n}`, low: 'poco', noCategory: 'Sin categoría',
    editProduct: 'Editar producto', newProduct: 'Nuevo producto', nameDe: 'Nombre (alemán)', nameEs: 'Nombre (español)', emoji: 'Icono',
    category: 'Categoría', unit: 'Unidad', threshold: 'Cantidad mínima', stock: 'Existencias', thresholdHint: '0 = no controlar',
    save: 'Guardar', cancel: 'Cancelar', delete: 'Eliminar', confirmDelete: x => `¿Eliminar «${x}»?`, close: 'Listo',
    editCategories: 'Editar categorías', newCategory: 'Nueva categoría', confirmDeleteCategory: x => `¿Eliminar la categoría «${x}»? Los productos se conservan.`,
    addProduct: '+ Producto', allIcons: 'Todos los iconos', fewerIcons: 'Menos iconos',
    cleanup: 'Quitar productos', cleanupHint: 'Toca lo que nunca necesitáis y elimínalo todo de una vez.', selectAll: 'todos', selectNone: 'ninguno',
    deleteSelected: n => `Eliminar ${n}`, confirmDeleteMany: n => `¿Eliminar ${n} ${n === 1 ? 'producto' : 'productos'} del catálogo para siempre?`, deletedMany: n => `${n} eliminados.`,
    fillIcons: n => `Completar iconos (${n})`, iconsFilled: n => `${n} iconos completados.`,
    language: 'Idioma', theme: 'Tema', themeSystem: 'Sistema', themeLight: 'Claro', themeDark: 'Oscuro',
    household: 'Hogar', members: 'Miembros', invite: 'Crear código de invitación', inviteHint: 'Envía el código a la otra persona. Vale 7 días y una vez.',
    shareInvite: 'Enviar invitación', copied: 'Invitación copiada – pégala p. ej. en WhatsApp.',
    shareText: (c, u) => `Únete a mi hogar en Cesta y compartimos la lista de la compra: ${u}\nCódigo: ${c}`,
    joinConfirm: c => `¿Unirte al hogar con el código ${c}? Tu hogar actual se eliminará.`,
    join: 'Unirse con código', joinPrompt: 'Código de invitación', joinWarn: 'Saldrás de tu hogar actual.', joined: 'Te uniste al hogar.',
    data: 'Datos', export: 'Descargar copia', import: 'Restaurar copia',
    importConfirm: (c, p) => `¿Reemplazar productos, lista y despensa por la copia? (${c} categorías, ${p} productos)`,
    importDone: 'Copia restaurada.', importBad: 'Este archivo no es una copia de Cesta.',
    account: 'Cuenta', logout: 'Cerrar sesión', demo: 'Demo – datos solo en este navegador',
    live: 'en vivo', offline: 'sin conexión', saveFailed: 'No se pudo guardar – recargando.',
    units: { pack: 'paq.', piece: 'ud.', kg: 'kg', g: 'g', l: 'l', ml: 'ml', bottle: 'bot.', can: 'lata' },
    tabRecipes: 'Recetas', searchRecipes: 'Buscar recetas …', back: 'Recetas',
    emptyRecipes: 'Aún no hay recetas.', emptyRecipesHint: 'Crea tu primera receta o prueba el ejemplo.',
    addRecipe: '+ Receta', sampleRecipe: 'Crear receta de ejemplo', newRecipe: 'Nueva receta', editRecipe: 'Editar receta',
    servings: 'Raciones', servingsFor: 'Ingredientes para', minutes: 'Tiempo (min)', minShort: n => `${n} min`, ingredients: 'Ingredientes', steps: 'Preparación',
    stepsDe: 'Preparación (alemán)', stepsEs: 'Preparación (español)', stepsHint: 'Un paso por línea. Tiempos como «20 minutos» se convierten en temporizador.',
    ingredientsHint: 'Cantidad, unidad, nombre. Tras una coma va una nota, p. ej. «Cebollas, en dados».',
    qty: 'Cant.', ingName: 'Ingrediente', addIngredient: '+ Ingrediente', noSteps: 'Aún no hay pasos.',
    startCooking: '👩‍🍳 Empezar a cocinar', cooking: 'Cocinar', missingToList: n => `Añadir lo que falta (${n})`, allThere: 'Está todo ✓',
    toListTitle: 'A la lista de la compra', toListHint: 'Está marcado lo que falta en la despensa.', notInCatalog: 'nuevo producto',
    statusStock: 'en la despensa', statusList: 'en la lista', statusMissing: 'falta', putOnList: n => `Añadir ${n}`, nothingSelected: 'No hay nada marcado.',
    prepare: 'Preparar ingredientes', prepareHint: 'Marca lo que ya tienes a mano.', step: (i, n) => `Paso ${i} de ${n}`, stepN: i => `Paso ${i}`,
    letsGo: '¡Vamos!', next: 'Siguiente', prev: 'Atrás', done: 'Terminar', enjoy: '¡Buen provecho!', enjoyHint: 'Todos los pasos hechos.',
    withThis: 'Con', startTimer: x => `⏱ ${x}`, timerRunning: 'El temporizador ya está en marcha.', timerDone: x => `⏰ ¡${x} terminado!`, timerOff: '¿Parar el temporizador?',
    awakeOff: 'La pantalla podría apagarse. Toca la pantalla una vez. Si no ayuda: Ajustes → Pantalla y brillo → Bloqueo automático → Nunca (y actualiza iOS).',
    timersRunning: 'Hay temporizadores en marcha. ¿Salir del modo cocina?', confirmDeleteRecipe: x => `¿Eliminar la receta «${x}»?`,
    missingN: n => n === 1 ? 'falta 1' : `faltan ${n}`,
    course: 'Tipo de plato', allCourses: 'Todas', noCourse: 'Sin tipo',
    manageStores: '🏪 Tiendas y orden', storesHint: 'Ordena la lista según el recorrido por la tienda', stores: 'Tiendas',
    storesIntro: 'Para cada tienda, pon las categorías en el orden en que recorréis la tienda. En la lista y al comprar, elige la tienda arriba.',
    newStore: 'Nueva tienda', storeName: 'Nombre', storeNamePh: 'p. ej. Mercadona', storeOrder: 'Orden en la tienda',
    storeOrderHint: 'Ordena con ↑ y ↓: lo primero que veis, arriba.', confirmDeleteStore: x => `¿Eliminar la tienda «${x}»?`, standardOrder: 'Estándar',
    voiceHint: 'Control por voz (beta): «siguiente», «atrás», «temporizador», «lee», «ingredientes», «para»', voiceDenied: 'Sin acceso al micrófono. Permítelo en los ajustes de Safari.',
    voiceNoTimer: 'En este paso no hay temporizador.',
    photoPick: 'Foto', photoRemove: 'Quitar foto', photoUploading: 'Subiendo foto …', photoError: 'No se pudo cargar la foto.',
    weekPlan: 'Menú semanal', thisWeek: 'Esta semana', nextWeek: 'La semana que viene', lastWeek: 'La semana pasada', today: 'Hoy', add: 'Añadir',
    servingsN: n => `${n} raciones`, planIt: 'Planificar', planWhen: x => `Planificar «${x}»`, planAdded: x => `Planificado: ${x}`,
    planText: 'O sin receta', planTextPh: 'p. ej. sobras, comer fuera', planToList: n => `Lo que falta para la semana a la lista (${n})`,
    planAllThere: 'Tenéis todo para la semana', planToListTitle: 'Compra para el menú semanal',
    planToListHint: 'Cantidades sumadas de todas las recetas desde hoy. Lo que hay en la despensa no está marcado.',
    notes: 'Notas', notesHint: 'p. ej. «la próxima vez menos sal»; también aparece en el modo cocina.', favorites: 'Favoritas',
    favOn: 'Añadir a favoritas', favOff: 'Quitar de favoritas', cookedInfo: (n, when) => `Cocinada ${n} ${n === 1 ? 'vez' : 'veces'} · última ${when}`, neverCooked: 'Aún no cocinada',
    cookable: '¿Qué puedo cocinar?', cookableHint: 'Comparado con vuestra despensa. El agua siempre cuenta como disponible.', canCookAll: 'Está todo', canCookFew: 'Falta poco', canCookMore: 'Falta más',
    lacks: x => `falta: ${x}`, noCookable: 'No hay recetas con ingredientes.',
    courses: { starter: 'Entrante', tapas: 'Tapa', main: 'Plato principal', grill: 'Barbacoa', dessert: 'Postre', baking: 'Repostería', snack: 'Snack', sauce: 'Salsa' },
    coursesPl: { starter: 'Entrantes', tapas: 'Tapas', main: 'Platos principales', grill: 'Barbacoa', dessert: 'Postres', baking: 'Repostería', snack: 'Snacks', sauce: 'Salsas' },
    noRecipesHere: 'Aquí aún no hay recetas.',
    manageCatalog: '📦 Gestionar productos', catalogHint: (p, c) => `${p} productos en ${c} categorías`, backSettings: 'Ajustes',
    importRecipe: '⤓ Importar', importTitle: 'Importar receta', importUrl: 'Enlace a la receta', importUrlBtn: 'Cargar desde la web', or: 'o',
    importFile: 'Elegir archivo (foto, PDF, texto)', importFileHint: 'Las fotos se leen con reconocimiento de texto; la primera vez descarga unos MB.',
    importText: 'Pegar texto de la receta', importTextPh: 'Título, ingredientes, preparación …', importTextBtn: 'Usar texto',
    importLoading: 'Cargando página …', importReading: 'Leyendo archivo …', importOcr: n => `Reconociendo texto … ${n} %`, importFailed: 'No se pudo importar.',
    importNoRecipe: 'No se reconoció bien la receta – revísala y complétala.', importCheck: 'Importada – revísala y guárdala.',
    importBadUrl: 'Eso no es un enlace válido.', importDemo: 'Importar desde webs solo funciona con cuenta.',
    runits: { '': '–', g: 'g', kg: 'kg', ml: 'ml', l: 'l', piece: 'ud.', tbsp: 'cda.', tsp: 'cdta.', pinch: 'pizca', pack: 'paq.', can: 'lata', bunch: 'manojo', clove: 'diente', cup: 'taza' }
  }
};
const UNITS = ['pack', 'piece', 'kg', 'g', 'l', 'ml', 'bottle', 'can'];
const RUNITS = ['', 'g', 'kg', 'ml', 'l', 'piece', 'tbsp', 'tsp', 'pinch', 'pack', 'can', 'bunch', 'clove', 'cup'];
const COURSES = ['starter', 'tapas', 'main', 'grill', 'dessert', 'baking', 'snack', 'sauce'];
const COURSE_ICONS = { starter: '🥗', tapas: '🫒', grill: '🔥', main: '🍽️', dessert: '🍮', baking: '🍰', snack: '🥨', sauce: '🥣' };
const RECIPE_ICONS = '🍲 🥘 🍝 🍜 🍛 🥗 🍕 🥪 🌮 🌯 🍳 🥞 🍔 🍗 🥩 🐟 🍤 🥦 🍚 🥔 🫕 🍰 🧁 🍪 🥧 🍮 🍞 🥤'.split(' ');
const DEMO = new URLSearchParams(location.search).has('demo');

const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim();
const uid = () => crypto.randomUUID();
const store = {
  get(k) { try { return localStorage.getItem('cesta.' + k); } catch (e) { return null; } },
  set(k, v) { try { v == null ? localStorage.removeItem('cesta.' + k) : localStorage.setItem('cesta.' + k, v); } catch (e) {} }
};

const state = {
  lang: store.get('lang') === 'es' ? 'es' : 'de',
  theme: store.get('theme') || 'system',
  tab: store.get('tab') || 'list',
  shopping: store.get('shopping') === '1',
  select: null, household: null, user: null, categories: [], products: new Map(), recipes: new Map(), plan: new Map(), stores: new Map(), storeId: store.get('store') || '', members: [], invite: null, live: false,
  planView: store.get('planView') === '1', week: 0,
  recipe: null, portions: {}, course: store.get('course') || '', cook: (() => { try { return JSON.parse(store.get('cook')) || null; } catch (e) { return null; } })()
};
const t = (k, ...a) => { const v = T[state.lang][k] ?? T.de[k]; return typeof v === 'function' ? v(...a) : v; };
const label = x => (x && (x[state.lang] || x.de || x.es)) || '';
const tracked = p => p.threshold > 0 || p.stock_qty > 0;
const isLow = p => p.threshold > 0 && p.stock_qty <= p.threshold;

// ---------- Datenzugriff ----------

function supabaseBackend() {
  const linkType = new URLSearchParams(location.hash.slice(1)).get('type');
  const sb = supabase.createClient(CESTA_CONFIG.url, CESTA_CONFIG.publishableKey);
  let channel = null;
  const must = ({ data, error }) => { if (error) throw error; return data; };
  return {
    linkType,
    onAuth(cb) {
      sb.auth.onAuthStateChange((event, session) => setTimeout(() => cb(event, session), 0));
    },
    async login(email, password) { must(await sb.auth.signInWithPassword({ email, password })); },
    async forgot(email) { must(await sb.auth.resetPasswordForEmail(email, { redirectTo: location.origin + location.pathname })); },
    async setPassword(password) { must(await sb.auth.updateUser({ password })); },
    async logout() { await sb.auth.signOut(); },
    async household() { return must(await sb.rpc('cesta_my_household')); },
    async load(h) {
      const since = new Date(Date.now() - 35 * 864e5).toISOString().slice(0, 10);
      const [c, p, r, w, st] = await Promise.all([
        sb.from('cesta_categories').select('*').eq('household_id', h).order('sort'),
        sb.from('cesta_products').select('*').eq('household_id', h),
        sb.from('cesta_recipes').select('*').eq('household_id', h),
        sb.from('cesta_plan').select('*').eq('household_id', h).gte('day', since),
        sb.from('cesta_stores').select('*').eq('household_id', h)
      ]);
      if (st.error) console.warn('Läden nicht geladen:', st.error.message);
      // Fehlen Rezept- oder Plantabelle noch, läuft der Rest der App trotzdem.
      if (r.error) console.warn('Rezepte nicht geladen:', r.error.message);
      if (w.error) console.warn('Wochenplan nicht geladen:', w.error.message);
      return { categories: must(c), products: must(p), recipes: r.data || [], plan: w.data || [], stores: st.data || [] };
    },
    async save(table, rows) { must(await sb.from('cesta_' + table).upsert(rows)); },
    async remove(table, id) { must(await sb.from('cesta_' + table).delete().eq('id', id)); },
    async removeMany(table, ids) { must(await sb.from('cesta_' + table).delete().in('id', ids)); },
    async clear(h) {
      must(await sb.from('cesta_products').delete().eq('household_id', h));
      must(await sb.from('cesta_categories').delete().eq('household_id', h));
    },
    // Fotos: Pfad im privaten Speicher; angezeigt über zeitlich begrenzte Links.
    async savePhoto(blob, h) {
      const path = `${h}/${crypto.randomUUID()}.jpg`;
      must(await sb.storage.from('cesta-photos').upload(path, blob, { contentType: 'image/jpeg', cacheControl: '31536000' }));
      return path;
    },
    async photoUrls(paths) {
      const data = must(await sb.storage.from('cesta-photos').createSignedUrls(paths, 7 * 24 * 3600));
      return Object.fromEntries(data.filter(x => x.signedUrl).map(x => [x.path, x.signedUrl]));
    },
    async removePhoto(path) { await sb.storage.from('cesta-photos').remove([path]); },
    async createInvite() { return must(await sb.rpc('cesta_create_invite')); },
    async join(code) { return must(await sb.rpc('cesta_join', { invite_code: code })); },
    async members() { return (must(await sb.rpc('cesta_member_emails')) || []).map(r => r.email); },
    async importUrl(url) {
      const { data, error } = await sb.functions.invoke('cesta-recipe-import', { body: { url } });
      if (error) { let msg = error.message; try { msg = (await error.context.json()).error || msg; } catch (e) {} throw new Error(msg); }
      return data;
    },
    subscribe(h, onChange, onStatus) {
      if (channel) sb.removeChannel(channel);
      channel = sb.channel('cesta-' + h);
      for (const table of ['products', 'categories', 'recipes', 'plan', 'stores']) {
        channel.on('postgres_changes', { event: '*', schema: 'public', table: 'cesta_' + table, filter: 'household_id=eq.' + h },
          payload => onChange(table, payload.eventType, payload.eventType === 'DELETE' ? payload.old : payload.new));
      }
      channel.subscribe(status => onStatus(status === 'SUBSCRIBED'));
    }
  };
}

function demoBackend() {
  const read = () => {
    let d; try { d = JSON.parse(store.get('demo')); } catch (e) {}
    d = d || {};
    for (const k of ['categories', 'products', 'recipes', 'plan', 'stores']) d[k] = d[k] || [];
    return d;
  };
  const write = d => store.set('demo', JSON.stringify(d));
  return {
    linkType: null,
    onAuth(cb) { setTimeout(() => cb('SIGNED_IN', { user: { email: 'demo@cesta' } }), 0); },
    async logout() { store.set('demo', null); location.reload(); },
    async household() { return 'demo'; },
    async load() { return read(); },
    async save(table, rows) {
      const d = read();
      for (const r of rows) { const i = d[table].findIndex(x => x.id === r.id); i < 0 ? d[table].push(r) : d[table][i] = r; }
      write(d);
    },
    async remove(table, id) { const d = read(); d[table] = d[table].filter(x => x.id !== id); write(d); },
    async removeMany(table, ids) { const d = read(), drop = new Set(ids); d[table] = d[table].filter(x => !drop.has(x.id)); write(d); },
    async clear() { const d = read(); write({ categories: [], products: [], recipes: d.recipes, plan: d.plan, stores: d.stores }); },
    // Im Demo-Modus liegt das (kleiner gerechnete) Foto direkt im Rezept.
    async savePhoto(blob) { return new Promise(ok => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); }); },
    async photoUrls() { return {}; },
    async removePhoto() {},
    async createInvite() { return 'DEMO1234'; },
    async join() { throw new Error('Demo'); },
    async members() { return ['demo@cesta']; },
    async importUrl() { throw new Error(t('importDemo')); },
    subscribe(h, onChange, onStatus) { onStatus(true); }
  };
}

const db = DEMO ? demoBackend() : supabaseBackend();

// ---------- Schreiben ----------

// Tabellen, die als Map nach id im Zustand liegen (Kategorien sind eine sortierte Liste).
const MAP_TABLES = ['products', 'recipes', 'plan', 'stores'];
let reloadTimer = null;
async function persist(table, rows) {
  rows = [].concat(rows);
  for (const r of rows) {
    // Mengenhinweis gilt nur, solange das Produkt auf der Liste steht.
    if (table === 'products' && !r.on_list && r.list_note) r.list_note = '';
    if (MAP_TABLES.includes(table)) { r.updated_at = new Date().toISOString(); state[table].set(r.id, r); }
    else { const i = state.categories.findIndex(c => c.id === r.id); i < 0 ? state.categories.push(r) : state.categories[i] = r; }
  }
  render();
  try { await db.save(table, rows); }
  catch (e) { console.error(e); failed(); }
}
async function erase(table, id) {
  if (MAP_TABLES.includes(table)) state[table].delete(id); else state.categories = state.categories.filter(c => c.id !== id);
  render();
  try { await db.remove(table, id); } catch (e) { console.error(e); failed(); }
}
async function eraseMany(table, ids) {
  for (const id of ids) state[table].delete(id);
  render();
  try { await db.removeMany(table, ids); } catch (e) { console.error(e); failed(); }
}
function failed() {
  toast(t('saveFailed'));
  clearTimeout(reloadTimer);
  reloadTimer = setTimeout(loadData, 800);
}
const product = (id, patch) => persist('products', { ...state.products.get(id), ...patch });

function newProduct(fields) {
  return {
    id: uid(), household_id: state.household, category_id: null, de: '', es: '', emoji: '🛒',
    on_list: false, list_qty: 1, done: false, stock_qty: 0, unit: 'pack', threshold: 0, ...fields
  };
}

// ---------- Symbole ----------

const ICONS = (window.CESTA_ICONS || []).map(([emoji, cat, stems]) => ({ emoji, cat, stems: stems.split(' ').map(norm) }));
const GENERIC = '🛒';

// Treffer, der am weitesten hinten endet (Grundwort), bei Gleichstand der längere.
function guessIcon(name) {
  const s = norm(name).split(/ (?:de|del|con|para|sin) /)[0];
  if (!s) return null;
  let best = null, bestEnd = -1, bestLen = 0;
  for (const icon of ICONS) for (const st of icon.stems) {
    let idx = -1;
    if (st.length <= 3) { const m = new RegExp(`(^|[^a-z])${st}(?![a-z])`).exec(s); if (m) idx = m.index + m[1].length; }
    else idx = s.lastIndexOf(st);
    if (idx < 0) continue;
    const end = idx + st.length;
    if (end > bestEnd || (end === bestEnd && st.length > bestLen)) { best = icon; bestEnd = end; bestLen = st.length; }
  }
  return best;
}
const guessFor = (...names) => names.map(guessIcon).find(Boolean) || null;

// Kategorie des Haushalts zu einem Index aus defaults.js, über den deutschen Namen.
function categoryFor(index) {
  const name = window.CESTA_DEFAULTS.categories[index]?.[0];
  const cats = sortedCats();
  return cats.find(c => norm(c.de) === norm(name)) || cats.find(c => norm(c.de) === 'sonstiges') || null;
}
const categoryIcon = catId => {
  const c = state.categories.find(x => x.id === catId);
  const i = c ? window.CESTA_DEFAULTS.categories.findIndex(([de]) => norm(de) === norm(c.de)) : -1;
  return window.CESTA_CATEGORY_ICONS?.[i] || GENERIC;
};

function iconPicks(de, es, catId) {
  const guess = guessFor(de, es);
  const i = window.CESTA_DEFAULTS.categories.findIndex(([n]) => norm(n) === norm(state.categories.find(c => c.id === catId)?.de));
  const fromCat = ICONS.filter(x => x.cat === i).map(x => x.emoji);
  return [...new Set([guess?.emoji, categoryIcon(catId), ...fromCat].filter(Boolean))].slice(0, 48);
}

function fillIcons() {
  const changed = [...state.products.values()].filter(p => p.emoji === GENERIC)
    .map(p => ({ ...p, emoji: guessFor(p.de, p.es)?.emoji || categoryIcon(p.category_id) })).filter(p => p.emoji !== GENERIC);
  if (changed.length) persist('products', changed);
  toast(t('iconsFilled', changed.length));
}

// ---------- Laden ----------

async function loadData() {
  const { categories, products, recipes, plan, stores } = await db.load(state.household);
  state.plan = new Map((plan || []).map(x => [x.id, x]));
  state.stores = new Map((stores || []).map(x => [x.id, x]));
  state.categories = categories.sort((a, b) => a.sort - b.sort);
  state.products = new Map(products.map(p => [p.id, p]));
  state.recipes = new Map((recipes || []).map(r => [r.id, r]));
  if (state.recipe && !state.recipes.has(state.recipe)) state.recipe = null;
  if (state.cook && !state.recipes.has(state.cook.id)) setCook(null);
  if (!state.categories.length && !state.products.size) await seedDefaults();
  render();
}

async function seedDefaults() {
  const D = window.CESTA_DEFAULTS;
  const cats = D.categories.map(([de, es], i) => ({ id: uid(), household_id: state.household, sort: i, de, es }));
  const prods = D.products.map(([c, de, es, emoji]) => newProduct({ category_id: cats[c].id, de, es, emoji }));
  state.categories = cats;
  state.products = new Map(prods.map(p => [p.id, p]));
  await db.save('categories', cats);
  await db.save('products', prods);
}

let renderQueued = false;
function onRemote(table, type, row) {
  if (MAP_TABLES.includes(table)) type === 'DELETE' ? state[table].delete(row.id) : state[table].set(row.id, row);
  else {
    state.categories = state.categories.filter(c => c.id !== row.id);
    if (type !== 'DELETE') state.categories.push(row);
    state.categories.sort((a, b) => a.sort - b.sort);
  }
  if (!renderQueued) { renderQueued = true; requestAnimationFrame(() => { renderQueued = false; render(); }); }
}

// ---------- Anmeldung ----------

function show(id) {
  $('#auth').hidden = id !== 'auth';
  $('#main').hidden = id !== 'main' || state.shopping || !!state.cook;
  $('#shop').hidden = id !== 'main' || !state.shopping || !!state.cook;
  $('#cook').hidden = id !== 'main' || !state.cook;
}
function showAuth(mode) {
  show('auth');
  $('#login-form').hidden = mode !== 'login';
  $('#password-form').hidden = mode !== 'password';
}

let started = false;
db.onAuth(async (event, session) => {
  if (event === 'PASSWORD_RECOVERY' || (session && ['invite', 'recovery'].includes(db.linkType))) {
    return showAuth('password');
  }
  if (!session) { started = false; return showAuth('login'); }
  state.user = session.user;
  if (started) return;
  started = true;
  show('main');
  try {
    state.household = await db.household();
    await loadData();
    db.subscribe(state.household, onRemote, ok => { state.live = ok; renderSync(); });
    db.members().then(m => { state.members = m; if (state.tab === 'settings') render(); }).catch(() => {});
    const params = new URLSearchParams(location.search), code = params.get('join');
    if (code) {
      params.delete('join');
      history.replaceState(null, '', location.pathname + (params.size ? '?' + params : '') + location.hash);
      if (confirm(t('joinConfirm', code))) await joinHousehold(code);
    }
  } catch (e) {
    console.error(e);
    toast(e.message || String(e));
  }
});

$('#login-form').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  try { await db.login(f.email.value.trim(), f.password.value); }
  catch (err) { toast(t('loginFailed')); }
});
$('#password-form').addEventListener('submit', async e => {
  e.preventDefault();
  try {
    await db.setPassword(e.target.password.value);
    history.replaceState(null, '', location.pathname + location.search);
    db.linkType = null;
    toast(t('passwordSaved'));
    location.reload();
  } catch (err) { toast(err.message); }
});

// ---------- Darstellung ----------

function applyChrome() {
  document.documentElement.lang = state.lang;
  if (state.theme === 'system') delete document.documentElement.dataset.theme;
  else document.documentElement.dataset.theme = state.theme;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-action=lang]').forEach(b => b.classList.toggle('on', b.dataset.lang === state.lang));
}

function renderSync() {
  const el = $('#sync');
  const ok = state.live && navigator.onLine;
  el.textContent = ok ? '● ' + t('live') : t('offline');
  el.classList.toggle('offline', !ok);
}

const sortedCats = () => [...state.categories].sort((a, b) => a.sort - b.sort);
const byName = (a, b) => label(a).localeCompare(label(b), state.lang);

const sortedStores = () => [...state.stores.values()].sort((a, b) => a.sort - b.sort || a.name.localeCompare(b.name));
const currentStore = () => state.stores.get(state.storeId) || null;
// Kategorien in der Reihenfolge des gewählten Ladens; nicht einsortierte (z. B. neue) wie gewohnt dahinter.
function storeCats(st = currentStore()) {
  const cats = sortedCats();
  if (!st) return cats;
  const order = (st.category_order || []).filter(id => cats.some(c => c.id === id));
  return [...order.map(id => cats.find(c => c.id === id)), ...cats.filter(c => !order.includes(c.id))];
}
const storePicker = () => state.stores.size ? `<div class="chips store-chips"><button class="chip-btn${currentStore() ? '' : ' on'}" data-action="pick-store" data-v="">${esc(t('standardOrder'))}</button>
  ${sortedStores().map(st => `<button class="chip-btn${st.id === state.storeId ? ' on' : ''}" data-action="pick-store" data-v="${st.id}">${esc(st.emoji)} ${esc(st.name)}</button>`).join('')}</div>` : '';
function grouped(items) {
  const groups = storeCats().map(c => ({ cat: c, items: [] }));
  const index = new Map(groups.map(g => [g.cat.id, g]));
  const none = { cat: null, items: [] };
  for (const p of items) (index.get(p.category_id) || none).items.push(p);
  return [...groups, none].filter(g => g.items.length);
}
const groupHtml = (g, rowFn) => `<div class="group"><h2>${esc(g.cat ? label(g.cat) : t('noCategory'))}</h2>
  <div class="card">${g.items.map(rowFn).join('')}</div></div>`;
const stepper = (id, value, action) => `<div class="stepper"><button type="button" data-action="${action}" data-id="${id}" data-d="-1" aria-label="−">−</button>
  <span>${value}</span><button type="button" data-action="${action}" data-id="${id}" data-d="1" aria-label="+">+</button></div>`;
const unitLabel = u => t('units')[u] || u;

function render() {
  applyChrome();
  $('#main').hidden = state.shopping || !!state.cook;
  $('#shop').hidden = !state.shopping || !!state.cook;
  $('#cook').hidden = !state.cook;
  if (state.cook) return renderCook();
  if (state.shopping) return renderShop();
  renderSync();
  const all = [...state.products.values()];
  const listCount = all.filter(p => p.on_list && !p.done).length;
  const lowCount = all.filter(p => isLow(p) && !p.on_list).length;
  $('#list-count').hidden = !listCount; $('#list-count').textContent = listCount;
  $('#low-count').hidden = !lowCount; $('#low-count').textContent = lowCount;
  // Das Sortiment liegt unter den Einstellungen; deren Reiter bleibt dabei markiert.
  document.querySelectorAll('[data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === (state.tab === 'catalog' ? 'settings' : state.tab)));
  $('#view-title').textContent = t({ list: 'tabList', stock: 'tabStock', catalog: 'tabCatalog', recipes: 'tabRecipes', settings: 'tabSettings' }[state.tab]);
  $('#search-wrap').hidden = state.tab === 'settings' || (state.tab === 'recipes' && (!!state.recipe || state.planView));
  $('#search').placeholder = t({ list: 'searchList', stock: 'searchStock', catalog: 'searchCatalog', recipes: 'searchRecipes' }[state.tab] || 'searchList');
  $('#view').innerHTML = ({ list: viewList, stock: viewStock, catalog: viewCatalog, recipes: viewRecipes, settings: viewSettings }[state.tab] || viewList)(all);
  if (!$('#suggestions').hidden) renderSuggestions();
}

function viewList(all) {
  const items = all.filter(p => p.on_list).sort((a, b) => (a.done - b.done) || byName(a, b));
  const lows = all.filter(p => isLow(p) && !p.on_list).length;
  const done = items.filter(p => p.done).length;
  const lowBtn = lows ? `<button class="btn" data-action="add-low">${esc(t('addLow', lows))}</button>` : '';
  if (!items.length) return `<div class="empty"><div class="big">🧺</div><p><b>${esc(t('emptyList'))}</b><br>${esc(t('emptyListHint'))}</p>
    <div class="actions">${lowBtn}</div></div>`;
  return storePicker() + `<button class="btn primary start" data-action="shop-start">${esc(t('startShopping'))}</button>` + grouped(items).map(g => groupHtml(g, p => `<div class="row${p.done ? ' done' : ''}">
      <button class="tap" data-action="toggle" data-id="${p.id}"><span class="check">${p.done ? '✓' : ''}</span>
        <span class="emoji">${esc(p.emoji)}</span><span class="name">${esc(label(p))}${p.list_note ? `<small>${esc(p.list_note)}</small>` : ''}</span></button>
      ${stepper(p.id, p.list_qty, 'list-qty')}
      <button class="icon-btn" data-action="unlist" data-id="${p.id}" aria-label="${esc(t('delete'))}">✕</button></div>`)).join('')
    + `<div class="actions">${done ? `<button class="btn primary" data-action="finish">${esc(t('finish'))} (${done})</button>` : ''}${lowBtn}</div>`;
}

function viewStock(all) {
  const items = all.filter(tracked).sort(byName);
  const lows = all.filter(p => isLow(p) && !p.on_list).length;
  if (!items.length) return `<div class="empty"><div class="big">🏠</div><p><b>${esc(t('emptyStock'))}</b><br>${esc(t('emptyStockHint'))}</p></div>`;
  return (lows ? `<div class="actions"><button class="btn" data-action="add-low">${esc(t('addLow', lows))}</button></div>` : '')
    + grouped(items).map(g => groupHtml(g, p => `<div class="row${isLow(p) ? ' low' : ''}">
      <button class="tap" data-action="edit" data-id="${p.id}"><span class="emoji">${esc(p.emoji)}</span>
        <span class="name">${esc(label(p))}<small>${p.threshold ? esc(t('min', p.threshold)) : ''}${isLow(p) ? ' · ' + esc(t('low')) : ''}${p.on_list ? ' · 🧺' : ''}</small></span></button>
      ${stepper(p.id, p.stock_qty, 'stock-qty')}<span class="unit">${esc(unitLabel(p.unit))}</span></div>`)).join('');
}

function viewCatalog(all) {
  const q = norm($('#search').value);
  const items = all.filter(p => !q || norm(p.de).includes(q) || norm(p.es).includes(q)).sort(byName);
  if (state.select) return viewCleanup(items);
  return `<div class="recipe-top"><button class="link-btn" data-action="catalog-back">‹ ${esc(t('backSettings'))}</button></div>
    <div class="actions"><button class="btn" data-action="new-product">${esc(t('addProduct'))}</button>
      <button class="btn" data-action="categories">${esc(t('editCategories'))}</button>
      <button class="btn" data-action="select-start">🗑 ${esc(t('cleanup'))}</button>
      ${all.some(p => p.emoji === GENERIC) ? `<button class="btn" data-action="fill-icons">${esc(t('fillIcons', all.filter(p => p.emoji === GENERIC).length))}</button>` : ''}</div>`
    + grouped(items).map(g => groupHtml(g, p => `<div class="row">
      <button class="tap" data-action="edit" data-id="${p.id}"><span class="emoji">${esc(p.emoji)}</span>
        <span class="name">${esc(label(p))}<small>${esc(state.lang === 'de' ? p.es : p.de)}</small></span></button>
      <button class="icon-btn" data-action="${p.on_list ? 'unlist' : 'list'}" data-id="${p.id}" aria-label="${esc(t('add'))}">${p.on_list ? '🧺' : '＋'}</button></div>`)).join('');
}

// Aussortieren: mehrere Produkte antippen und auf einmal löschen.
function viewCleanup(items) {
  const sel = state.select, n = sel.size;
  return `<p class="muted cleanup-hint">${esc(t('cleanupHint'))}</p>` + grouped(items).map(g => {
    const all = g.items.every(p => sel.has(p.id));
    const ids = g.items.map(p => p.id).join(' ');
    return `<div class="group"><h2 class="with-btn"><span>${esc(g.cat ? label(g.cat) : t('noCategory'))}</span>
      <button type="button" class="link-btn" data-action="select-group" data-ids="${ids}" data-on="${all ? '' : '1'}">${esc(t(all ? 'selectNone' : 'selectAll'))}</button></h2>
      <div class="card">${g.items.map(p => `<div class="row${sel.has(p.id) ? ' picked' : ''}">
        <button class="tap" data-action="select" data-id="${p.id}"><span class="check">${sel.has(p.id) ? '✓' : ''}</span>
          <span class="emoji">${esc(p.emoji)}</span><span class="name">${esc(label(p))}<small>${esc(state.lang === 'de' ? p.es : p.de)}</small></span></button></div>`).join('')}</div></div>`;
  }).join('')
    + `<div class="select-bar"><button class="btn" data-action="select-end">${esc(t('cancel'))}</button>
      <button class="btn primary" data-action="delete-selected"${n ? '' : ' disabled'}>🗑 ${esc(t('deleteSelected', n))}</button></div>`;
}

function viewSettings() {
  const seg = (action, current, opts) => `<div class="seg">${opts.map(([v, l]) =>
    `<button data-action="${action}" data-v="${v}" class="${v === current ? 'on' : ''}">${esc(l)}</button>`).join('')}</div>`;
  return `<div class="settings">
    <div class="group"><div class="card">
      <button class="row tap-row" data-action="open-catalog"><span class="name">${esc(t('manageCatalog'))}<small>${esc(t('catalogHint', state.products.size, state.categories.length))}</small></span><span class="chev">›</span></button>
      <button class="row tap-row" data-action="open-stores"><span class="name">${esc(t('manageStores'))}<small>${esc(state.stores.size ? sortedStores().map(s => s.emoji + ' ' + s.name).join(', ') : t('storesHint'))}</small></span><span class="chev">›</span></button>
    </div></div>
    <div class="group"><div class="card">
      <div class="row"><span>${esc(t('language'))}</span>${seg('set-lang', state.lang, [['de', 'Deutsch'], ['es', 'Español']])}</div>
      <div class="row"><span>${esc(t('theme'))}</span>${seg('set-theme', state.theme, [['system', t('themeSystem')], ['light', t('themeLight')], ['dark', t('themeDark')]])}</div>
    </div></div>
    <div class="group"><h2>${esc(t('household'))}</h2><div class="card">
      <div class="row"><span class="name">${esc(t('members'))}<small>${esc(state.members.join(', '))}</small></span></div>
      <div class="row">${state.invite ? `<span class="name"><span class="code">${esc(state.invite)}</span><small>${esc(t('inviteHint'))}</small></span>
        <button class="btn small primary" data-action="share-invite">${esc(t('shareInvite'))}</button>`
        : `<button class="btn small" data-action="invite">${esc(t('invite'))}</button>`}</div>
      <div class="row"><button class="btn small" data-action="join">${esc(t('join'))}</button></div>
    </div></div>
    <div class="group"><h2>${esc(t('data'))}</h2><div class="card">
      <div class="row"><button class="btn small" data-action="export">${esc(t('export'))}</button></div>
      <div class="row"><button class="btn small" data-action="import">${esc(t('import'))}</button></div>
    </div></div>
    <div class="group"><h2>${esc(t('account'))}</h2><div class="card">
      <div class="row"><span class="name">${esc(DEMO ? t('demo') : state.user?.email)}</span>
        <button class="btn small danger" data-action="logout">${esc(t('logout'))}</button></div>
    </div></div>
  </div>`;
}

// ---------- Einkaufsmodus ----------

function renderShop() {
  const items = [...state.products.values()].filter(p => p.on_list).sort(byName);
  const open = items.filter(p => !p.done), done = items.filter(p => p.done);
  const row = p => `<div class="row${p.done ? ' done' : ''}">
      <button class="tap" data-action="toggle" data-id="${p.id}"><span class="check">${p.done ? '✓' : ''}</span>
        <span class="emoji">${esc(p.emoji)}</span><span class="name">${esc(label(p))}${p.list_note ? `<small>${esc(p.list_note)}</small>` : ''}</span>
        ${p.list_qty > 1 ? `<span class="qty">${p.list_qty}×</span>` : ''}</button></div>`;
  $('#shop-progress').textContent = t('shopProgress', done.length, items.length);
  $('#shop-bar').style.width = items.length ? (100 * done.length / items.length) + '%' : '0';
  $('#shop-finish').textContent = `${t('finish')}${done.length ? ` (${done.length})` : ''}`;
  $('#shop-finish').disabled = !done.length;
  $('#shop-view').innerHTML = storePicker() + (open.length ? grouped(open).map(g => groupHtml(g, row)).join('')
      : `<div class="empty"><div class="big">🛒</div><p><b>${esc(items.length ? t('allInCart') : t('emptyList'))}</b></p></div>`)
    + (done.length ? `<div class="group"><h2>${esc(t('inCart'))}</h2><div class="card">${done.map(row).join('')}</div></div>` : '');
}

// Bildschirm anlassen (Kochmodus, Einkaufsmodus). Das System gibt die Sperre gelegentlich von selbst frei
// (App im Hintergrund, Stromsparmodus, Anruf): dann sofort und bei jeder Berührung neu anfordern.
let wakeLock = null, wakeBusy = false, awakeFailed = false;
const wantAwake = () => !!(state.cook || state.shopping);
async function keepAwake(on) {
  try {
    if (on && !wakeLock && !wakeBusy && !document.hidden) {
      if (!('wakeLock' in navigator)) throw new Error('unsupported');
      wakeBusy = true;
      const lock = await navigator.wakeLock.request('screen');
      wakeLock = lock;
      lock.addEventListener('release', () => {
        if (wakeLock === lock) wakeLock = null;
        if (wantAwake() && !document.hidden) setTimeout(() => keepAwake(true), 300);
      });
      if (awakeFailed) { awakeFailed = false; if (state.cook) render(); }
    } else if (!on && wakeLock) { const lock = wakeLock; wakeLock = null; await lock.release(); }
  } catch (e) {
    wakeLock = null;
    if (on && !awakeFailed) { awakeFailed = true; if (state.cook) render(); }
  } finally { wakeBusy = false; }
}
// Sicherheitsnetz: Jede Berührung und alle 10 Sekunden prüfen, ob die Sperre noch steht.
document.addEventListener('pointerdown', () => { if (wantAwake() && !wakeLock) keepAwake(true); }, true);
setInterval(() => { if (wantAwake() && !wakeLock) keepAwake(true); }, 10000);

function setShopping(on) {
  state.shopping = on;
  store.set('shopping', on ? '1' : null);
  $('#search').value = ''; $('#suggestions').hidden = true;
  keepAwake(on);
  render();
  $('#shop-view').scrollTop = 0; scrollTo(0, 0);
}

// ---------- Rezeptbuch ----------

const portionsFor = r => state.portions[r.id] || r.servings;
const runitLabel = u => t('runits')[u] ?? u;

// Produkt zu einem Zutatennamen: gleicher Name oder fast gleich (Zwiebel/Zwiebeln).
function matchProduct(name) {
  const n = norm(name);
  if (n.length < 2) return null;
  let close = null;
  for (const p of state.products.values()) {
    for (const x of [norm(p.de), norm(p.es)]) {
      if (!x) continue;
      if (x === n) return p;
      const [a, b] = x.length < n.length ? [x, n] : [n, x];
      if (!close && a.length >= 4 && b.startsWith(a) && b.length - a.length <= 2) close = p;
    }
  }
  return close;
}
const ingProduct = ing => (ing.product_id && state.products.get(ing.product_id)) || matchProduct(ing.de) || matchProduct(ing.es);
const ingName = (ing, p = ingProduct(ing)) => p ? label(p) : ((state.lang === 'es' ? ing.es || ing.de : ing.de || ing.es) || '');
function ingStatus(ing) {
  const p = ingProduct(ing);
  if (!p) return 'new';
  if (p.on_list && !p.done) return 'list';
  return p.stock_qty > 0 ? 'stock' : 'missing';
}

function parseQty(v) {
  const s = String(v ?? '').trim().replace(/½/g, ' 1/2').replace(/¼/g, ' 1/4').replace(/¾/g, ' 3/4')
    .replace(/⅓/g, ' 1/3').replace(/⅔/g, ' 2/3').replace(',', '.').trim();
  if (!s) return null;
  let m, n = null;
  if ((m = s.match(/^(\d+)\s+(\d+)\/(\d+)/))) n = +m[1] + m[2] / m[3];
  else if ((m = s.match(/^(\d+)\/(\d+)/))) n = m[1] / m[2];
  else if ((m = s.match(/^\d+(\.\d+)?/))) n = +m[0];
  return n > 0 && isFinite(n) ? Math.round(n * 1000) / 1000 : null;
}
const FRACTIONS = [[0, ''], [1 / 4, '¼'], [1 / 3, '⅓'], [1 / 2, '½'], [2 / 3, '⅔'], [3 / 4, '¾'], [1, '']];
function fmtQty(q, unit) {
  if (q == null || !isFinite(q)) return '';
  if (unit === 'g' || unit === 'ml') return String(q >= 50 ? Math.round(q / 5) * 5 : Math.max(1, Math.round(q)));
  const whole = Math.floor(q), frac = q - whole;
  const [v, sym] = FRACTIONS.reduce((best, f) => Math.abs(f[0] - frac) < Math.abs(best[0] - frac) ? f : best);
  if (Math.abs(v - frac) <= 0.06) {
    const w = whole + (v === 1 ? 1 : 0);
    if (w || sym) return `${w || ''}${sym}`;
  }
  return q.toLocaleString(state.lang, { maximumFractionDigits: 1 });
}
// Eine Prise bleibt eine Prise, egal für wie viele gekocht wird.
const qtyText = (ing, f) => [fmtQty(ing.qty == null ? null : ing.qty * (ing.unit === 'pinch' ? 1 : f), ing.unit), ing.unit ? runitLabel(ing.unit) : ''].filter(Boolean).join(' ');
const editQty = q => q == null ? '' : String(q).replace('.', state.lang === 'de' ? ',' : '.');

function recipeSteps(r) {
  const text = state.lang === 'es' && r.steps_es?.trim() ? r.steps_es : (r.steps_de?.trim() ? r.steps_de : r.steps_es || '');
  return text.split('\n').map(s => s.trim().replace(/^\d+[.)]\s+/, '')).filter(Boolean);
}

// Zeitangaben in einem Schritt: „20 Min.“, „1-2 Std.“, „5 minutos“ …
const durRe = () => /(\d+(?:[.,]\d+)?)(?:\s*(?:-|–|bis|a)\s*\d+(?:[.,]\d+)?)?\s*(stunden|stunde|std\.?|horas?|h|minuten|minute|minutos?|min\.?|sekunden|segundos?|sek\.?|seg\.?)(?![a-zäöüñ])/gi;
function durations(text) {
  const out = [];
  for (const m of text.matchAll(durRe())) {
    const u = m[2].toLowerCase();
    const secs = Math.round(parseFloat(m[1].replace(',', '.')) * (u.startsWith('h') || u.startsWith('st') ? 3600 : u.startsWith('min') ? 60 : 1));
    if (secs > 0 && !out.some(d => d.secs === secs)) out.push({ secs, label: m[0].trim() });
  }
  return out;
}
function stepHtml(text) {
  let html = '', last = 0;
  for (const m of text.matchAll(durRe())) { html += esc(text.slice(last, m.index)) + `<b class="dur">${esc(m[0])}</b>`; last = m.index + m[0].length; }
  return html + esc(text.slice(last));
}
function mentioned(ing, text) {
  const p = ingProduct(ing), s = norm(text);
  return [p?.de, p?.es, ing.de, ing.es].some(name => {
    const main = norm(name).split(/\s+/).sort((a, b) => b.length - a.length)[0] || '';
    if (main.length < 3) return false;
    return s.includes(main.length > 5 ? main.slice(0, main.length - 2) : main);
  });
}

const recipesSwitch = () => `<div class="seg"><button class="${state.planView ? '' : 'on'}" data-action="plan-view" data-v="">📖 ${esc(t('tabRecipes'))}</button>
  <button class="${state.planView ? 'on' : ''}" data-action="plan-view" data-v="1">📅 ${esc(t('weekPlan'))}</button></div>`;
function viewRecipes() {
  if (state.recipe) { const r = state.recipes.get(state.recipe); if (r) return viewRecipe(r); state.recipe = null; }
  if (state.planView) return recipesSwitch() + viewPlan();
  return recipesSwitch() + viewRecipeList();
}
function viewRecipeList() {
  const q = norm($('#search').value);
  const all = [...state.recipes.values()];
  const found = all.filter(r => !q || norm(r.de).includes(q) || norm(r.es).includes(q)).sort(byName);
  const cookMode = state.course === 'cookable', favMode = state.course === 'fav';
  const course = COURSES.includes(state.course) ? state.course : '';
  const items = favMode ? found.filter(r => r.favorite) : course ? found.filter(r => r.course === course) : found;
  if (!all.length) return `<div class="empty"><div class="big">📖</div><p><b>${esc(t('emptyRecipes'))}</b><br>${esc(t('emptyRecipesHint'))}</p>
    <div class="actions"><button class="btn primary" data-action="recipe-new">${esc(t('addRecipe'))}</button>
    <button class="btn" data-action="recipe-import">${esc(t('importRecipe'))}</button>
    <button class="btn" data-action="recipe-sample">${esc(t('sampleRecipe'))}</button></div></div>`;
  const count = c => found.filter(r => (c === '' ? true : r.course === c)).length;
  const chips = `<div class="chips"><button class="chip-btn${cookMode ? ' on' : ''}" data-action="course-filter" data-v="cookable">🧑‍🍳 ${esc(t('cookable'))}</button>${found.some(r => r.favorite) ? `<button class="chip-btn${favMode ? ' on' : ''}" data-action="course-filter" data-v="fav">♥ ${esc(t('favorites'))} <small>${found.filter(r => r.favorite).length}</small></button>` : ''}${['', ...COURSES].map(c => `<button class="chip-btn${c === course && !cookMode && !favMode ? ' on' : ''}" data-action="course-filter" data-v="${c}">
      ${c ? COURSE_ICONS[c] + ' ' : ''}${esc(c ? t('coursesPl')[c] : t('allCourses'))} <small>${count(c)}</small></button>`).join('')}</div>`;
  const card = r => {
      const ings = r.ingredients || [];
      const missing = ings.filter(i => !['stock', 'list'].includes(ingStatus(i))).length;
      const meta = [r.minutes ? '⏱ ' + t('minShort', r.minutes) : '', `${r.servings} ${t('servings')}`, `${ings.length} ${t('ingredients')}`].filter(Boolean).join(' · ');
      return `<button class="recipe-card" data-action="recipe-open" data-id="${r.id}">${recipeThumb(r)}
        <span class="name">${r.favorite ? '<span class="fav-mark">♥</span> ' : ''}${esc(label(r))}<small>${esc(meta)}</small>${ings.length ? `<small class="${missing ? 'warn-text' : 'ok-text'}">${esc(missing ? t('missingN', missing) : t('allThere'))}</small>` : ''}</span></button>`;
  };
  const grid = list => `<div class="recipe-grid">${list.map(card).join('')}</div>`;
  // „Was kann ich kochen?“: nach fehlenden Zutaten sortiert; was auf der Liste steht, ist noch nicht gekauft.
  if (cookMode) {
    const lacking = r => (r.ingredients || []).filter(i => ingStatus(i) !== 'stock' && !/^(wasser|agua)$/i.test(norm(ingName(i))));
    const rated = found.filter(r => r.ingredients?.length).map(r => ({ r, miss: lacking(r) })).sort((a, b) => a.miss.length - b.miss.length || byName(a.r, b.r));
    const cookCard = ({ r, miss }) => `<button class="recipe-card" data-action="recipe-open" data-id="${r.id}">${recipeThumb(r)}
        <span class="name">${esc(label(r))}<small>${esc([r.minutes ? '⏱ ' + t('minShort', r.minutes) : '', COURSE_ICONS[r.course] ? COURSE_ICONS[r.course] + ' ' + t('courses')[r.course] : ''].filter(Boolean).join(' · '))}</small>
        <small class="${miss.length ? 'warn-text' : 'ok-text'}">${esc(miss.length ? t('lacks', miss.slice(0, 4).map(i => ingName(i)).join(', ') + (miss.length > 4 ? ' …' : '')) : '✓ ' + t('canCookAll'))}</small></span></button>`;
    const groups = [[t('canCookAll'), rated.filter(x => !x.miss.length)], [t('canCookFew'), rated.filter(x => x.miss.length >= 1 && x.miss.length <= 2)], [t('canCookMore'), rated.filter(x => x.miss.length > 2)]];
    return `<div class="actions"><button class="btn" data-action="recipe-new">${esc(t('addRecipe'))}</button>
      <button class="btn" data-action="recipe-import">${esc(t('importRecipe'))}</button></div>${chips}<p class="muted empty-note">${esc(t('cookableHint'))}</p>
      ${rated.length ? groups.filter(([, l]) => l.length).map(([h, l]) => `<div class="group"><h2>${esc(h)}</h2><div class="recipe-grid">${l.map(cookCard).join('')}</div></div>`).join('') : `<p class="muted empty-note">${esc(t('noCookable'))}</p>`}`;
  }
  // Bei „Alle“ nach Gängen gegliedert, Rezepte ohne Gang zum Schluss.
  const body = !items.length ? `<p class="muted empty-note">${esc(t('noRecipesHere'))}</p>`
    : course || favMode ? grid(items)
    : [...COURSES, ''].map(c => [c, items.filter(r => (r.course || '') === c)]).filter(([, l]) => l.length)
        .map(([c, l]) => `<div class="group"><h2>${esc(c ? COURSE_ICONS[c] + ' ' + t('coursesPl')[c] : t('noCourse'))}</h2>${grid(l)}</div>`).join('');
  return `<div class="actions"><button class="btn" data-action="recipe-new">${esc(t('addRecipe'))}</button>
      <button class="btn" data-action="recipe-import">${esc(t('importRecipe'))}</button></div>${chips}${body}`;
}

function viewRecipe(r) {
  const n = portionsFor(r), f = n / r.servings;
  const ings = r.ingredients || [];
  const status = ings.map(ingStatus);
  const missing = status.filter(s => s === 'missing' || s === 'new').length;
  const steps = recipeSteps(r);
  const other = state.lang === 'de' ? r.es : r.de;
  const badge = { stock: ['ok-text', '✓ ' + t('statusStock')], list: ['', '🧺 ' + t('statusList')], missing: ['warn-text', t('statusMissing')], new: ['warn-text', t('statusMissing')] };
  return `<div class="recipe-top"><button class="link-btn" data-action="recipe-back">‹ ${esc(t('back'))}</button>
      <span class="spacer"></span><button class="link-btn fav-btn${r.favorite ? ' on' : ''}" data-action="recipe-fav" data-id="${r.id}" aria-pressed="${!!r.favorite}" aria-label="${esc(t(r.favorite ? 'favOff' : 'favOn'))}">${r.favorite ? '♥' : '♡'}</button>
      <button class="link-btn" data-action="recipe-edit" data-id="${r.id}">✎ ${esc(t('editRecipe'))}</button></div>
    <div class="recipe-hero">${photoSrc(r.photo) ? `<img class="recipe-photo" src="${esc(photoSrc(r.photo))}" alt="">` : `<div class="big">${esc(r.emoji)}</div>`}<h2>${esc(label(r))}</h2>
      ${other && other !== label(r) ? `<small>${esc(other)}</small>` : ''}
      ${r.course || r.minutes ? `<div class="meta">${[r.course ? COURSE_ICONS[r.course] + ' ' + t('courses')[r.course] : '', r.minutes ? '⏱ ' + t('minShort', r.minutes) : ''].filter(Boolean).map(esc).join(' · ')}</div>` : ''}
      <div class="meta muted">${esc(cookedList(r).length ? t('cookedInfo', cookedList(r).length, ago(cookedList(r).at(-1))) : t('neverCooked'))}</div></div>
    <div class="start-row"><button class="btn primary start" data-action="cook-start" data-id="${r.id}">${esc(t('startCooking'))}</button>
      <button class="btn" data-action="plan-recipe" data-id="${r.id}">📅 ${esc(t('planIt'))}</button></div>
    <div class="recipe-cols">
    <div class="group"><h2>${esc(t('ingredients'))}</h2><div class="card">
      <div class="row portions"><span class="name">${esc(t('servingsFor'))}</span>${stepper(r.id, n, 'portions')}<span class="unit">${esc(t('servings'))}</span></div>
      ${ings.map((ing, i) => { const p = ingProduct(ing), [cls, txt] = badge[status[i]]; return `<div class="row ing">
        <span class="emoji">${esc(p?.emoji || '•')}</span>
        <span class="name">${esc(ingName(ing, p))}<small>${ing.note ? esc(ing.note) + ' · ' : ''}<span class="${cls}">${esc(txt)}</span></small></span>
        <span class="qty">${esc(qtyText(ing, f))}</span></div>`; }).join('')}
    </div>
    ${ings.length ? `<div class="actions"><button class="btn${missing ? '' : ' quiet'}" data-action="recipe-tolist" data-id="${r.id}">${esc(missing ? t('missingToList', missing) : t('allThere'))}</button></div>` : ''}</div>
    <div class="group"><h2>${esc(t('steps'))}</h2>
      ${steps.length ? `<ol class="card steps">${steps.map(s => `<li>${stepHtml(s)}</li>`).join('')}</ol>` : `<p class="muted">${esc(t('noSteps'))}</p>`}
      ${r.notes ? `<h2>${esc(t('notes'))}</h2><div class="card notes-card">${esc(r.notes)}</div>` : ''}</div>
    </div>`;
}

// ---------- Wochenplan ----------

const dayKey = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const fromKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
function weekDays(offset = state.week) {
  const now = new Date(), mon = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7) + offset * 7);
  return [...Array(7)].map((_, i) => new Date(mon.getFullYear(), mon.getMonth(), mon.getDate() + i));
}
const dayLabel = d => d.toLocaleDateString(state.lang, { weekday: 'long', day: 'numeric', month: 'numeric' });
const planEntries = key => [...state.plan.values()].filter(x => x.day === key && (x.text || state.recipes.has(x.recipe_id)))
  .sort((a, b) => String(a.updated_at || '').localeCompare(String(b.updated_at || '')));
const planServings = x => x.servings || state.recipes.get(x.recipe_id)?.servings || 2;

function viewPlan() {
  const days = weekDays(), today = dayKey(new Date());
  const first = days[0], last = days[6];
  const range = `${first.toLocaleDateString(state.lang, { day: 'numeric', month: 'short' })} – ${last.toLocaleDateString(state.lang, { day: 'numeric', month: 'short' })}`;
  const name = state.week === 0 ? t('thisWeek') : state.week === 1 ? t('nextWeek') : state.week === -1 ? t('lastWeek') : range;
  const entry = x => {
    const r = state.recipes.get(x.recipe_id);
    if (!r) return `<div class="row plan-row"><span class="emoji">📝</span><span class="name">${esc(x.text)}</span>
      <button class="icon-btn" data-action="plan-del" data-id="${x.id}" aria-label="${esc(t('delete'))}">✕</button></div>`;
    return `<div class="row plan-row"><button class="tap" data-action="recipe-open" data-id="${r.id}"><span class="emoji">${esc(r.emoji)}</span>
        <span class="name">${esc(label(r))}${r.minutes ? `<small>${esc('⏱ ' + t('minShort', r.minutes))}</small>` : ''}</span></button>
      ${stepper(x.id, planServings(x), 'plan-servings')}
      <button class="icon-btn" data-action="plan-del" data-id="${x.id}" aria-label="${esc(t('delete'))}">✕</button></div>`;
  };
  const shop = planShopping();
  const open = shop.filter(x => x.status === 'missing' || x.status === 'new').length;
  return `<div class="week-nav"><button class="icon-btn" data-action="plan-week" data-d="-1" aria-label="‹">‹</button>
      <div><b>${esc(name)}</b>${state.week >= -1 && state.week <= 1 ? `<small>${esc(range)}</small>` : ''}</div>
      <button class="icon-btn" data-action="plan-week" data-d="1" aria-label="›">›</button></div>
    ${days.map(d => { const k = dayKey(d), list = planEntries(k); return `<div class="group plan-day${k === today ? ' today' : ''}${k < today ? ' past' : ''}">
      <h2>${esc(dayLabel(d))}${k === today ? ` <span class="badge-today">${esc(t('today'))}</span>` : ''}
        <button class="link-btn plan-add" data-action="plan-add" data-v="${k}">＋ ${esc(t('add'))}</button></h2>
      ${list.length ? `<div class="card">${list.map(entry).join('')}</div>` : ''}</div>`; }).join('')}
    ${shop.length ? `<div class="actions"><button class="btn${open ? ' primary' : ' quiet'}" data-action="plan-tolist">${esc(open ? t('planToList', open) : t('planAllThere'))}</button></div>` : ''}`;
}

// Alle Zutaten der geplanten Rezepte dieser Woche (ab heute), je Produkt zusammengerechnet.
function planShopping() {
  const today = dayKey(new Date()), keys = weekDays().map(dayKey).filter(k => k >= today);
  const out = new Map();
  for (const x of [...state.plan.values()].filter(x => keys.includes(x.day))) {
    const r = state.recipes.get(x.recipe_id);
    if (!r) continue;
    const f = planServings(x) / r.servings;
    for (const ing of r.ingredients || []) {
      const p = ingProduct(ing), key = p ? p.id : 'new:' + norm(ing.de || ing.es);
      if (/^(wasser|agua)$/.test(norm(ingName(ing, p)))) continue;
      const e = out.get(key) || { key, p, ing, amounts: {}, recipes: new Set(), status: ingStatus(ing) };
      // g/kg und ml/l zusammenfassen, Prisen nicht vervielfachen.
      let q = ing.qty, u = ing.unit || '';
      if (q != null) {
        if (u === 'kg') { q *= 1000; u = 'g'; } if (u === 'l') { q *= 1000; u = 'ml'; } if (u === '') u = 'piece';
        e.amounts[u] = (e.amounts[u] || 0) + q * (u === 'pinch' ? 1 : f);
      }
      e.recipes.add(label(r));
      out.set(key, e);
    }
  }
  return [...out.values()].sort((a, b) => ingName(a.ing, a.p).localeCompare(ingName(b.ing, b.p), state.lang));
}
const amountText = amounts => Object.entries(amounts).map(([u, q]) => {
  if (u === 'g' && q >= 1000) return qtyText({ qty: q / 1000, unit: 'kg' }, 1);
  if (u === 'ml' && q >= 1000) return qtyText({ qty: q / 1000, unit: 'l' }, 1);
  return qtyText({ qty: q, unit: u }, 1);
}).filter(Boolean).join(' + ');

function openPlanToList() {
  const items = planShopping();
  sheet.classList.remove('wide');
  sheetForm.innerHTML = `<h3>${esc(t('planToListTitle'))}</h3><p class="muted hint">${esc(t('planToListHint'))}</p>
    <div class="card pick-list">${items.map((x, i) => {
      const hint = { stock: '✓ ' + t('statusStock'), list: '🧺 ' + t('statusList'), missing: t('statusMissing'), new: t('notInCatalog') }[x.status];
      return `<label class="row"><input type="checkbox" data-i="${i}"${x.status === 'missing' || x.status === 'new' ? ' checked' : ''}${x.status === 'list' ? ' disabled' : ''}>
        <span class="emoji">${esc(x.p?.emoji || '•')}</span><span class="name">${esc(ingName(x.ing, x.p))}<small>${esc([hint, [...x.recipes].join(', ')].join(' · '))}</small></span>
        <span class="qty">${esc(amountText(x.amounts))}</span></label>`;
    }).join('')}</div>
    <div class="sheet-actions"><span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button>
      <button type="submit" class="btn primary" id="tolist-go"></button></div>`;
  const count = () => sheetForm.querySelectorAll('[data-i]:checked').length;
  const upd = () => { $('#tolist-go').textContent = t('putOnList', count()); $('#tolist-go').disabled = !count(); };
  upd();
  sheetForm.onchange = upd;
  sheetForm.onclick = e => { if (e.target.closest('[data-sheet]')?.dataset.sheet === 'cancel') sheet.close(); };
  sheetForm.onsubmit = e => {
    e.preventDefault();
    const picked = [...sheetForm.querySelectorAll('[data-i]:checked')].map(x => items[+x.dataset.i]);
    sheet.close();
    if (!picked.length) return toast(t('nothingSelected'));
    const changed = [];
    for (const x of picked) {
      let p = x.p;
      if (!p) {
        const guess = guessFor(x.ing.de, x.ing.es);
        p = newProduct({ de: x.ing.de, es: x.ing.es || x.ing.de, emoji: guess?.emoji || GENERIC, category_id: categoryFor(guess ? guess.cat : 15)?.id || null });
      }
      changed.push({ ...p, on_list: true, done: false, list_qty: p.on_list && !p.done ? p.list_qty : 1, list_note: amountText(x.amounts) });
    }
    persist('products', changed);
    toast(t('addedLow', changed.length));
  };
  sheet.showModal();
}

function openPlanAdd(key, recipe) {
  sheet.classList.remove('wide');
  if (recipe) {
    // Aus einem Rezept heraus: Tag wählen (die nächsten 14 Tage).
    const days = [...Array(14)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() + i); return d; });
    sheetForm.innerHTML = `<h3>${esc(t('planWhen', label(recipe)))}</h3>
      <div class="card pick-list">${days.map(d => `<button type="button" class="row tap" data-day="${dayKey(d)}"><span class="name">${esc(dayLabel(d))}${dayKey(d) === dayKey(new Date()) ? ` · ${esc(t('today'))}` : ''}
        <small>${esc(planEntries(dayKey(d)).map(x => state.recipes.get(x.recipe_id) ? label(state.recipes.get(x.recipe_id)) : x.text).join(', '))}</small></span></button>`).join('')}</div>
      <div class="sheet-actions"><span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button></div>`;
    sheetForm.onclick = e => {
      if (e.target.closest('[data-sheet]')?.dataset.sheet === 'cancel') return sheet.close();
      const b = e.target.closest('[data-day]');
      if (!b) return;
      sheet.close();
      persist('plan', { id: uid(), household_id: state.household, day: b.dataset.day, recipe_id: recipe.id, text: '', servings: portionsFor(recipe) });
      toast(t('planAdded', dayLabel(fromKey(b.dataset.day))));
    };
    sheetForm.onsubmit = e => e.preventDefault();
    return sheet.showModal();
  }
  const list = [...state.recipes.values()].sort((a, b) => (b.favorite - a.favorite) || byName(a, b));
  sheetForm.innerHTML = `<h3>${esc(dayLabel(fromKey(key)))}</h3>
    <input type="search" id="plan-search" placeholder="${esc(t('searchRecipes'))}" autocomplete="off">
    <div class="card pick-list" id="plan-pick">${list.map(r => `<button type="button" class="row tap" data-rid="${r.id}" data-n="${esc(norm(r.de) + ' ' + norm(r.es))}">
      <span class="emoji">${esc(r.emoji)}</span><span class="name">${r.favorite ? '<span class="fav-mark">♥</span> ' : ''}${esc(label(r))}<small>${esc(r.course ? COURSE_ICONS[r.course] + ' ' + t('courses')[r.course] : '')}</small></span></button>`).join('')}</div>
    <label>${esc(t('planText'))}<input name="text" placeholder="${esc(t('planTextPh'))}"></label>
    <div class="sheet-actions"><span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button>
      <button type="submit" class="btn primary">${esc(t('add'))}</button></div>`;
  $('#plan-search').oninput = e => { const q = norm(e.target.value); sheetForm.querySelectorAll('[data-rid]').forEach(b => { b.hidden = !!q && !b.dataset.n.includes(q); }); };
  sheetForm.onclick = e => {
    if (e.target.closest('[data-sheet]')?.dataset.sheet === 'cancel') return sheet.close();
    const b = e.target.closest('[data-rid]');
    if (!b) return;
    const r = state.recipes.get(b.dataset.rid);
    sheet.close();
    persist('plan', { id: uid(), household_id: state.household, day: key, recipe_id: r.id, text: '', servings: r.servings });
  };
  sheetForm.onsubmit = e => {
    e.preventDefault();
    const text = sheetForm.elements.text.value.trim();
    if (!text) return;
    sheet.close();
    persist('plan', { id: uid(), household_id: state.household, day: key, recipe_id: null, text, servings: 0 });
  };
  sheet.showModal();
}

const newRecipe = () => ({ id: uid(), household_id: state.household, de: '', es: '', emoji: '🍲', course: COURSES.includes(state.course) ? state.course : '',
  servings: 2, minutes: 0, ingredients: [], steps_de: '', steps_es: '', favorite: false, notes: '', cooked: [], photo: '' });
// ---------- Fotos ----------

const photoCache = new Map(), photoWanted = new Set();
let photoTimer = null;
const isStoragePhoto = v => !!v && !/^(https?:|data:)/.test(v);
// Adresse zum Anzeigen; Speicherpfade werden gesammelt nachgeladen und danach neu gezeichnet.
function photoSrc(v) {
  if (!v) return '';
  if (!isStoragePhoto(v)) return v;
  if (photoCache.has(v)) return photoCache.get(v);
  photoWanted.add(v);
  clearTimeout(photoTimer);
  photoTimer = setTimeout(async () => {
    const paths = [...photoWanted]; photoWanted.clear();
    try { const urls = await db.photoUrls(paths); for (const p of paths) photoCache.set(p, urls[p] || ''); render(); } catch (e) { console.warn(e); }
  }, 30);
  return '';
}
// Foto verkleinern (längste Seite max), als JPEG. Die Ausrichtung aus der Kamera wird vom Browser übernommen.
async function shrinkPhoto(file, max = DEMO ? 800 : 1400, quality = DEMO ? .72 : .82) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => fail(new Error(t('photoError'))); i.src = url; });
    const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k); c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    return await new Promise((ok, fail) => c.toBlob(b => b ? ok(b) : fail(new Error(t('photoError'))), 'image/jpeg', quality));
  } finally { URL.revokeObjectURL(url); }
}
const recipeThumb = r => { const src = photoSrc(r.photo); return src ? `<img class="recipe-thumb" src="${esc(src)}" alt="" loading="lazy">` : `<span class="recipe-emoji">${esc(r.emoji)}</span>`; };

// „heute“, „gestern“, „vor 3 Wochen“ …
function ago(iso) {
  const days = Math.round((new Date().setHours(0, 0, 0, 0) - new Date(iso).setHours(0, 0, 0, 0)) / 864e5);
  const rtf = new Intl.RelativeTimeFormat(state.lang, { numeric: 'auto' });
  if (days < 7) return rtf.format(-days, 'day');
  if (days < 60) return rtf.format(-Math.round(days / 7), 'week');
  if (days < 730) return rtf.format(-Math.round(days / 30), 'month');
  return rtf.format(-Math.round(days / 365), 'year');
}
const cookedList = r => Array.isArray(r.cooked) ? r.cooked : [];

function openRecipe(r, isNew = false) {
  const ingRow = ing => `<div class="ing-row">
      <input data-f="qty" inputmode="decimal" value="${esc(editQty(ing.qty))}" placeholder="${esc(t('qty'))}" aria-label="${esc(t('qty'))}">
      <select data-f="unit" aria-label="${esc(t('unit'))}">${RUNITS.map(u => `<option value="${u}"${u === (ing.unit || '') ? ' selected' : ''}>${esc(runitLabel(u))}</option>`).join('')}</select>
      <input data-f="name" list="ing-names" autocomplete="off" value="${esc(ing.de || ing.es ? ingName(ing) + (ing.note ? ', ' + ing.note : '') : '')}" placeholder="${esc(t('ingName'))}" aria-label="${esc(t('ingName'))}">
      <button type="button" class="icon-btn" data-sheet="del-ing" aria-label="${esc(t('delete'))}">✕</button></div>`;
  const names = [...new Set([...state.products.values()].flatMap(p => [label(p), state.lang === 'de' ? p.es : p.de]).filter(Boolean))].sort();
  sheet.classList.add('wide');
  sheetForm.innerHTML = `<h3>${esc(t(isNew ? 'newRecipe' : 'editRecipe'))}</h3>
    <div class="two" style="grid-template-columns:72px 1fr">
      <label>${esc(t('emoji'))}<input name="emoji" class="emoji-input" value="${esc(r.emoji)}" maxlength="8"></label>
      <label>${esc(t('nameDe'))}<input name="de" value="${esc(r.de)}" required></label>
    </div>
    <div class="emoji-picks">${RECIPE_ICONS.map(e => `<button type="button" data-remoji="${e}" class="${e === r.emoji ? 'on' : ''}">${e}</button>`).join('')}</div>
    <div class="photo-edit"><div id="photo-preview"></div>
      <div class="photo-btns"><label class="btn">📷 ${esc(t('photoPick'))}<input type="file" id="photo-input" accept="image/*" hidden></label>
        <button type="button" class="btn quiet" data-sheet="photo-del" id="photo-del">${esc(t('photoRemove'))}</button></div>
      <p class="muted hint" id="photo-status"></p></div>
    <label>${esc(t('nameEs'))}<input name="es" value="${esc(r.es)}"></label>
    <label>${esc(t('course'))}<select name="course">${['', ...COURSES].map(c => `<option value="${c}"${c === (r.course || '') ? ' selected' : ''}>${esc(c ? COURSE_ICONS[c] + ' ' + t('courses')[c] : t('noCourse'))}</option>`).join('')}</select></label>
    <div class="two">
      <label>${esc(t('servings'))}<input name="servings" type="number" min="1" inputmode="numeric" value="${r.servings}"></label>
      <label>${esc(t('minutes'))}<input name="minutes" type="number" min="0" inputmode="numeric" value="${r.minutes || ''}"></label>
    </div>
    <div class="field-head">${esc(t('ingredients'))}</div>
    <p class="muted hint">${esc(t('ingredientsHint'))}</p>
    <div id="ing-rows">${[...(r.ingredients || []), {}].map(ingRow).join('')}</div>
    <button type="button" class="link-btn" data-sheet="add-ing" style="justify-self:start">${esc(t('addIngredient'))}</button>
    <datalist id="ing-names">${names.map(n => `<option value="${esc(n)}">`).join('')}</datalist>
    <label>${esc(t('stepsDe'))}<textarea name="steps_de" rows="6">${esc(r.steps_de)}</textarea></label>
    <label>${esc(t('stepsEs'))}<textarea name="steps_es" rows="6">${esc(r.steps_es)}</textarea></label>
    <p class="muted hint">${esc(t('stepsHint'))}</p>
    <label>${esc(t('notes'))}<textarea name="notes" rows="3" placeholder="${esc(t('notesHint'))}">${esc(r.notes || '')}</textarea></label>
    <div class="sheet-actions">${isNew ? '' : `<button type="button" class="btn danger" data-sheet="delete">${esc(t('delete'))}</button>`}
      <span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button>
      <button type="submit" class="btn primary">${esc(t('save'))}</button></div>`;
  const f = sheetForm.elements;
  // Foto: wird sofort hochgeladen; beim Abbrechen wird ein neues wieder entfernt, beim Speichern ein ersetztes.
  let photo = r.photo || '', uploading = false;
  const uploaded = [];
  const drawPhoto = () => {
    const src = photoSrc(photo);
    $('#photo-preview').innerHTML = src ? `<img src="${esc(src)}" alt="">` : '';
    $('#photo-del').hidden = !photo;
  };
  drawPhoto();
  $('#photo-input').onchange = async e => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    uploading = true; $('#photo-status').textContent = t('photoUploading');
    try {
      const blob = await shrinkPhoto(file);
      const v = await db.savePhoto(blob, state.household);
      if (isStoragePhoto(v)) { photoCache.set(v, URL.createObjectURL(blob)); uploaded.push(v); }
      photo = v; $('#photo-status').textContent = '';
    } catch (err) { console.error(err); $('#photo-status').textContent = t('photoError'); }
    uploading = false; drawPhoto();
  };
  const cleanup = keep => { for (const v of uploaded) if (v !== keep) db.removePhoto(v).catch(() => {}); };
  sheet.addEventListener('close', () => { if (!saved) cleanup(null); }, { once: true });
  let saved = false;
  sheetForm.onsubmit = e => {
    e.preventDefault();
    if (uploading) return toast(t('photoUploading'));
    saved = true;
    cleanup(photo);
    if (r.photo && r.photo !== photo && isStoragePhoto(r.photo)) db.removePhoto(r.photo).catch(() => {});
    const ingredients = [...sheetForm.querySelectorAll('.ing-row')].map(row => {
      const val = k => row.querySelector(`[data-f=${k}]`).value;
      const raw = val('name').trim();
      if (!raw) return null;
      const cut = raw.indexOf(',');
      const base = (cut < 0 ? raw : raw.slice(0, cut)).trim(), note = cut < 0 ? '' : raw.slice(cut + 1).trim();
      const p = matchProduct(base);
      return { product_id: p?.id || null, de: p ? p.de : base, es: p ? (p.es || p.de) : base, qty: parseQty(val('qty')), unit: val('unit'), note };
    }).filter(Boolean);
    const de = f.de.value.trim();
    const next = { ...r, emoji: f.emoji.value.trim() || '🍲', de, es: f.es.value.trim() || de, course: f.course.value,
      servings: Math.max(1, parseInt(f.servings.value, 10) || 1), minutes: Math.max(0, parseInt(f.minutes.value, 10) || 0),
      ingredients, steps_de: f.steps_de.value.trim(), steps_es: f.steps_es.value.trim(), notes: f.notes.value.trim(), photo };
    sheet.close();
    if (isNew) state.recipe = next.id;
    delete state.portions[r.id];
    persist('recipes', next);
    scrollTo(0, 0);
  };
  sheetForm.onclick = e => {
    const em = e.target.closest('[data-remoji]');
    if (em) { f.emoji.value = em.dataset.remoji; sheetForm.querySelectorAll('[data-remoji]').forEach(b => b.classList.toggle('on', b === em)); return; }
    const a = e.target.closest('[data-sheet]')?.dataset.sheet;
    if (a === 'cancel') sheet.close();
    if (a === 'photo-del') { photo = ''; drawPhoto(); }
    if (a === 'add-ing') { $('#ing-rows').insertAdjacentHTML('beforeend', ingRow({})); [...sheetForm.querySelectorAll('[data-f=name]')].pop().focus(); }
    if (a === 'del-ing') { const row = e.target.closest('.ing-row'); sheetForm.querySelectorAll('.ing-row').length > 1 ? row.remove() : row.querySelectorAll('input').forEach(i => { i.value = ''; }); }
    if (a === 'delete' && confirm(t('confirmDeleteRecipe', label(r)))) {
      sheet.close(); state.recipe = null; erase('recipes', r.id);
      if (isStoragePhoto(r.photo)) db.removePhoto(r.photo).catch(() => {});
    }
  };
  sheet.showModal();
  if (isNew) setTimeout(() => f.de.focus(), 50);
}

// Zutaten auswählen und auf die Einkaufsliste setzen; Unbekanntes kommt neu ins Sortiment.
function openToList(r) {
  const ings = r.ingredients || [];
  sheet.classList.remove('wide');
  sheetForm.innerHTML = `<h3>${esc(t('toListTitle'))}</h3><p class="muted hint">${esc(t('toListHint'))}</p>
    <div class="card pick-list">${ings.map((ing, i) => {
      const p = ingProduct(ing), s = ingStatus(ing);
      const hint = { stock: '✓ ' + t('statusStock'), list: '🧺 ' + t('statusList'), missing: t('statusMissing'), new: t('notInCatalog') }[s];
      return `<label class="row"><input type="checkbox" data-i="${i}"${s === 'missing' || s === 'new' ? ' checked' : ''}${s === 'list' ? ' disabled' : ''}>
        <span class="emoji">${esc(p?.emoji || '•')}</span><span class="name">${esc(ingName(ing, p))}<small>${esc(hint)}</small></span></label>`;
    }).join('')}</div>
    <div class="sheet-actions"><span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button>
      <button type="submit" class="btn primary" id="tolist-go"></button></div>`;
  const count = () => sheetForm.querySelectorAll('[data-i]:checked').length;
  const label2 = () => { $('#tolist-go').textContent = t('putOnList', count()); $('#tolist-go').disabled = !count(); };
  label2();
  sheetForm.onchange = label2;
  sheetForm.onclick = e => { if (e.target.closest('[data-sheet]')?.dataset.sheet === 'cancel') sheet.close(); };
  sheetForm.onsubmit = e => {
    e.preventDefault();
    const picked = [...sheetForm.querySelectorAll('[data-i]:checked')].map(x => +x.dataset.i);
    sheet.close();
    if (!picked.length) return toast(t('nothingSelected'));
    const changed = new Map();
    const nextIngs = ings.map(x => ({ ...x }));
    let relinked = false;
    for (const i of picked) {
      const ing = nextIngs[i];
      let p = ingProduct(ing);
      if (!p) {
        const guess = guessFor(ing.de, ing.es);
        p = newProduct({ de: ing.de, es: ing.es || ing.de, emoji: guess?.emoji || GENERIC, category_id: categoryFor(guess ? guess.cat : 15)?.id || null });
        state.products.set(p.id, p);
        ing.product_id = p.id; relinked = true;
      } else if (ing.product_id !== p.id) { ing.product_id = p.id; relinked = true; }
      const cur = changed.get(p.id) || p;
      if (!(cur.on_list && !cur.done)) changed.set(p.id, { ...cur, on_list: true, done: false, list_qty: 1, list_note: qtyText(ing, portionsFor(r) / r.servings) });
    }
    if (changed.size) persist('products', [...changed.values()]);
    if (relinked) persist('recipes', { ...r, ingredients: nextIngs });
    toast(t('addedLow', changed.size));
  };
  sheet.showModal();
}

function createSample() {
  const ing = (qty, unit, de, esName) => { const p = matchProduct(de) || matchProduct(esName); return { product_id: p?.id || null, de: p?.de || de, es: p?.es || esName, qty, unit, note: '' }; };
  const r = { ...newRecipe(), emoji: '🥘', course: 'main', de: 'Tortilla de patatas', es: 'Tortilla de patatas', servings: 4, minutes: 45,
    ingredients: [ing(600, 'g', 'Kartoffeln', 'Patatas'), ing(6, 'piece', 'Eier', 'Huevos'), ing(1, 'piece', 'Zwiebeln', 'Cebollas'),
      ing(150, 'ml', 'Olivenöl', 'Aceite de oliva'), ing(1, 'pinch', 'Salz', 'Sal')],
    steps_de: [
      'Kartoffeln schälen, vierteln und in dünne Scheiben schneiden. Die Zwiebel fein würfeln.',
      'Olivenöl in einer Pfanne erhitzen. Kartoffeln und Zwiebel darin bei mittlerer Hitze 20 Min. weich garen, nicht bräunen.',
      'Die Eier in einer großen Schüssel mit dem Salz verquirlen.',
      'Kartoffeln und Zwiebel abtropfen lassen, unter die Eier mischen und 5 Min. ziehen lassen.',
      'Etwas Öl in der Pfanne erhitzen, die Masse hineingeben und bei kleiner Hitze 6 Min. stocken lassen.',
      'Die Tortilla mit einem Teller wenden und weitere 4 Min. braten. Warm oder kalt servieren.'].join('\n'),
    steps_es: [
      'Pelar las patatas, cortarlas en cuartos y en láminas finas. Picar la cebolla.',
      'Calentar el aceite de oliva en una sartén. Pochar las patatas y la cebolla a fuego medio 20 minutos, sin que se doren.',
      'Batir los huevos con la sal en un bol grande.',
      'Escurrir las patatas y la cebolla, mezclarlas con el huevo y dejar reposar 5 minutos.',
      'Calentar un poco de aceite, verter la mezcla y cuajar a fuego bajo 6 minutos.',
      'Dar la vuelta a la tortilla con un plato y dorar otros 4 minutos. Servir caliente o fría.'].join('\n') };
  state.recipe = r.id;
  persist('recipes', r);
  scrollTo(0, 0);
}

// ---------- Rezept-Import ----------
// Website (über die Edge Function cesta-recipe-import), Dateien (Foto per Texterkennung, PDF, Text, HTML, JSON) oder eingefügter Text.
// Am Ende steht immer der Bearbeiten-Dialog, damit man prüfen kann, bevor gespeichert wird.

const UNIT_WORDS = {
  g: 'g', gr: 'g', grs: 'g', gramm: 'g', gramos: 'g', gramo: 'g', kg: 'kg', kilo: 'kg', kilos: 'kg', kilogramm: 'kg',
  ml: 'ml', l: 'l', liter: 'l', litro: 'l', litros: 'l', dl: 'dl', cl: 'cl',
  el: 'tbsp', essloffel: 'tbsp', cda: 'tbsp', cdas: 'tbsp', cucharada: 'tbsp', cucharadas: 'tbsp', tbsp: 'tbsp',
  tl: 'tsp', teeloffel: 'tsp', cdta: 'tsp', cdtas: 'tsp', cucharadita: 'tsp', cucharaditas: 'tsp', tsp: 'tsp',
  prise: 'pinch', prisen: 'pinch', pizca: 'pinch', pizcas: 'pinch', msp: 'pinch',
  stk: 'piece', stuck: 'piece', ud: 'piece', uds: 'piece', unidad: 'piece', unidades: 'piece',
  pkg: 'pack', pck: 'pack', packung: 'pack', packchen: 'pack', paket: 'pack', paquete: 'pack', sobre: 'pack', sobres: 'pack',
  dose: 'can', dosen: 'can', lata: 'can', latas: 'can', bund: 'bunch', manojo: 'bunch', manojos: 'bunch',
  zehe: 'clove', zehen: 'clove', diente: 'clove', dientes: 'clove', tasse: 'cup', tassen: 'cup', taza: 'cup', tazas: 'cup', cup: 'cup', cups: 'cup'
};

function parseIngredientLine(line) {
  let s = String(line).replace(/\*\*/g, '').replace(/^[-–•*·▪◦]\s*/, '').trim()
    .replace(/(\d)([½¼¾⅓⅔])/g, '$1 $2').replace(/½/g, '1/2').replace(/¼/g, '1/4').replace(/¾/g, '3/4').replace(/⅓/g, '1/3').replace(/⅔/g, '2/3');
  let qty = null, unit = '', note = '';
  const m = s.match(/^(\d+\s+\d+\/\d+|\d+\/\d+|\d+(?:[.,]\d+)?)(?:\s*(?:-|–|bis|a)\s*\d+(?:[.,]\d+)?)?/);
  if (m) { qty = parseQty(m[1]); s = s.slice(m[0].length).trim(); }
  const u = s.match(/^([a-zäöüñ]+)\.?(?=[\s,(]|$)/i);
  if (u && UNIT_WORDS[norm(u[1])] && (qty != null || s.length > u[0].length)) {
    unit = UNIT_WORDS[norm(u[1])];
    s = s.slice(u[0].length).trim();
    if (unit === 'dl' || unit === 'cl') { qty = qty == null ? null : qty * (unit === 'dl' ? 100 : 10); unit = 'ml'; }
  }
  // Chefkoch: „1 TL, gestr. Salz“ – Zusatz zur Menge steht vor dem Namen.
  if (s.startsWith(',')) {
    s = s.slice(1).trim();
    const q = s.match(/^((?:[a-zäöü]+\.\s*)+)(.+)$/i);
    if (q) { note = q[1].trim(); s = q[2]; }
  }
  s = s.replace(/^(de|del)\s+/i, '');
  // „Ei(er)“, „Zwiebel(n)“: erst die Mehrzahl gegen das Sortiment prüfen, sonst die Einzahl nehmen.
  const plural = s.replace(/\((n|en|e|er|s|es)\)/gi, '$1');
  s = s.replace(/\((?:n|en|e|er|s|es)\)/gi, '');
  const paren = s.match(/\s*\(([^)]*)\)/);
  if (paren) { note = [note, paren[1].trim()].filter(Boolean).join(', '); s = s.replace(paren[0], ' '); }
  const cut = s.indexOf(',');
  if (cut >= 0) { note = [s.slice(cut + 1).trim(), note].filter(Boolean).join(', '); s = s.slice(0, cut); }
  const [name, extra] = trimName(s);
  if (!name) return null;
  if (extra) note = [extra, note].filter(Boolean).join(', ');
  const [pluralName] = trimName(plural.replace(/\s*\([^)]*\)/g, ' ').split(',')[0]);
  const p = matchProduct(pluralName) || matchProduct(name);
  return { product_id: p?.id || null, de: p ? p.de : name, es: p ? (p.es || p.de) : name, qty, unit, note };
}

// Deutsche Zutaten aus PDFs: „Schweinenacken oder Schweineschulter“, „Fleischbrühe heiß“, „Knoblauch Zehen“.
// Nach dem großgeschriebenen Namen folgende kleingeschriebene Wörter werden zum Hinweis, eine nachgestellte Einheit fällt weg.
function trimName(text) {
  let words = String(text).replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  if (words.length > 1 && UNIT_WORDS[norm(words[words.length - 1]).replace(/\.$/, '')]) words = words.slice(0, -1);
  if (!words.length || !/^[A-ZÄÖÜ]/.test(words[0])) return [words.join(' '), ''];
  const k = words.findIndex((w, i) => i > 0 && /^[a-zäöüß]/.test(w));
  return k > 0 ? [words.slice(0, k).join(' '), words.slice(k).join(' ')] : [words.join(' '), ''];
}

// Seitenreste aus PDFs und Ausdrucken: Adressen, „Seite 1 von 3“, Druckdatum mit Uhrzeit.
const stripPageJunk = s => String(s)
  .replace(/https?:\/\/[^\s]+(?:[ \t]*\?[ \t]*[^\s]+)?/gi, ' ')
  .replace(/\b(?:seite|p[áa]gina|page)[ \t]+\d+[ \t]+(?:von|de|of)[ \t]+\d+\b/gi, ' ')
  .replace(/\b\d{1,2}[./]\d{1,2}[./]\d{2,4},?[ \t]*\d{1,2}[ \t]*:[ \t]*\d{2}\b/g, ' ');

// Zutatenliste in einer einzigen Zeile („1000 g Schweinenacken … 800 g Zwiebeln …“), auch am Ende eines Schritts.
// Liefert den Text davor und die einzelnen Zutaten, oder null.
const QTY = '(?:\\d+[.,]\\d+|\\d+\\/\\d+|\\d+|[½¼¾⅓⅔])';
function splitRunOn(line) {
  const l = line.normalize('NFC');
  const marks = [];
  for (const m of l.matchAll(new RegExp(`(^|[\\s;,(])(${QTY})\\s*([^\\s\\d;,()]+)`, 'g'))) {
    const at = m.index + m[1].length, word = m[3].replace(/\.$/, '');
    marks.push({ at, unit: !!UNIT_WORDS[norm(word)], upper: /^[A-ZÄÖÜ]/.test(word) });
  }
  const units = marks.filter(x => x.unit);
  for (let i = 0; i + 2 < units.length; i++) {
    const rest = l.slice(units[i].at), count = units.length - i;
    // Ohne Semikolons erst ab vier Mengenangaben, damit ein Satz wie „250 ml Milch, 2 EL Zucker und 1 Prise Salz aufkochen“ ein Schritt bleibt.
    if (count < (rest.split(';').length >= 3 ? 3 : 4)) break;
    if (rest.length / count > 90 || (rest.match(/[.!?]\s+[A-ZÄÖÜ¿¡]/g) || []).length > 1) continue;
    let items;
    if (rest.split(';').length >= 3) items = rest.split(';');
    else {
      const cuts = marks.filter(x => x.at > units[i].at && (x.unit || x.upper)).map(x => x.at - units[i].at);
      items = [0, ...cuts].map((c, j, a) => rest.slice(c, a[j + 1]));
    }
    items = items.map(x => x.trim().replace(/[.;,]$/, '').trim()).filter(Boolean);
    return { head: l.slice(0, units[i].at).trim(), items };
  }
  return null;
}

const isoMinutes = s => { const m = String(s || '').match(/P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?)?/i); return m ? (+m[1] || 0) * 1440 + (+m[2] || 0) * 60 + (+m[3] || 0) : 0; };
function recipeIcon(name) {
  const n = norm(name);
  const map = [[/pasta|nudel|spaghetti|macarron|lasagn|tallarin/, '🍝'], [/suppe|sopa|crema|eintopf|potaje|cocido|guiso/, '🍲'], [/salat|ensalada/, '🥗'],
    [/pizza/, '🍕'], [/pfannkuchen|crepe|tortita|pancake/, '🥞'], [/kuchen|torte|tarta|bizcocho|pastel/, '🍰'], [/curry/, '🍛'], [/paella|arroz|reis|risotto/, '🥘'], [/hahnchen|huhn|pollo/, '🍗'],
    [/fisch|pescado|lachs|salmon|merluza|bacalao/, '🐟'], [/garnele|gamba|langostino/, '🍤'], [/tortilla|omelett|ei |huevo|revuelto/, '🍳'],
    [/keks|cookie|galleta/, '🍪'], [/brot|pan /, '🍞'], [/burger|hamburguesa/, '🍔'], [/taco|burrito|fajita/, '🌮'],
    [/steak|rind|ternera|filete|carne|braten|gulasch|hirsch|wild|reh|asado|estofado|ciervo/, '🥩'], [/kartoffel|patata/, '🥔'], [/pudding|flan|natilla/, '🍮'], [/muffin|cupcake|magdalena/, '🧁']];
  return (map.find(([re]) => re.test(n + ' ')) || [0, '🍲'])[1];
}
// Gang aus Rezeptkategorie, Stichworten oder Namen erraten (de/es/en); sonst ohne Zuordnung.
const COURSE_PATTERNS = [
  ['sauce', /(sauce|sosse|sose\b|salsa|dip\b|dressing|pesto|aioli|alioli|vinaigrette|mayonnaise|mayonesa|chutney|gravy|bechamel|marinade|adobo|mojo)/],
  ['baking', /(kuchen|torte|tarta|bizcocho|biskuit|muffin|cupcake|magdalena|cookie|keks|platzchen|galleta|brownie|cheesecake|geback|gebaeck|reposteria|bolleria|baking|cake\b|brot\b|brotchen|zopf|stollen|strudel|croissant|gugelhupf|bundt|scone|focaccia|pan casero|roscon|ensaimada|napolitana|empanada dulce|tartaleta)/],
  ['dessert', /(dessert|nachspeise|nachtisch|postre|pudding|flan\b|natilla|helado|\beis\b|mousse|tiramisu|crema catalana|panna cotta|kaiserschmarrn|susspeise|dulce|arroz con leche|milchreis|creme brulee|sorbet|parfait|kompott)/],
  ['grill', /(grill|bbq|barbecue|barbacoa|parrilla|a la brasa|brasa\b|churrasco|spie(ss|ß)|schaschlik|pinchos? morunos?|brochetas?|kebab|asado argentino)/],
  ['tapas', /(tapa\b|tapas|pincho|pintxo|montadito|banderilla|croqueta|empanadilla|bravas|al ajillo|albondiga|boquerones|pimientos de padron|chopitos|calamares|pulpo a la gallega|tortillitas|gildas?\b|datteln im speck|speckmantel|con beicon|con bacon)/],
  ['snack', /(snack|fingerfood|aperitivo|picoteo|knabber|nachos|chips|brotaufstrich|aufstrich|bocadillo|sandwich)/],
  ['starter', /(vorspeise|entrante|primer plato|appetizer|starter|antipasti|suppe|sopa|crema de|salat|ensalada|gazpacho|salmorejo|carpaccio)/],
  ['main', /(hauptspeise|hauptgericht|plato principal|segundo plato|main course|main dish|mittagessen|abendessen|eintopf|guiso|cocido|potaje|auflauf|curry|paella|pasta|lasagn|nudel|spaghetti|pizza|burger|braten|schnitzel|gulasch|frikadelle|risotto|fleisch|carne|fisch|pescado|pollo|hahnchen|lachs|salmon|tortilla de patata|lentejas|garbanzos)/]
];
function guessCourse(...texts) {
  for (const text of texts) {
    const n = norm(text);
    if (!n) continue;
    if (/pfannkuchen|crepe|tortita/.test(n)) return 'dessert';
    const hit = COURSE_PATTERNS.find(([, re]) => re.test(n));
    if (hit) return hit[0];
  }
  return '';
}
const cleanStep = s => String(s).replace(/\*\*/g, '').replace(/^\s*(?:\d+\s?[.)]|schritt\s*\d+:?|paso\s*\d+:?)\s*/i, '').replace(/^([^:.]{3,40}):(?=\S)/, '$1: ').replace(/\.{2,}$/, '.').trim();

function draftFrom({ name = '', servings = 0, minutes = 0, ingredients = [], steps = [], course = '', image = '' }) {
  const title = String(name).trim();
  const text = steps.map(cleanStep).filter(Boolean).join('\n');
  return { ...newRecipe(), de: title, es: title, emoji: recipeIcon(title), course: course || guessCourse(title) || (COURSES.includes(state.course) ? state.course : ''),
    servings: servings || 2, minutes: minutes || 0,
    ingredients: ingredients.map(parseIngredientLine).filter(Boolean),
    steps_de: state.lang === 'es' ? '' : text, steps_es: state.lang === 'es' ? text : '', photo: /^https:\/\//.test(image) ? image : '' };
}
const fromSchema = r => draftFrom({ name: r.name, servings: parseInt(r.yield, 10) || 0, course: guessCourse(r.category, r.name, r.keywords),
  minutes: isoMinutes(r.totalTime) || isoMinutes(r.prepTime), ingredients: r.ingredients || [], steps: r.steps || [], image: r.image || '' });

// Freier Text: mit Überschriften „Zutaten/Zubereitung“ (de/es), sonst nach Form der Zeilen.
function fromText(raw) {
  raw = stripPageJunk(String(raw).normalize('NFC'));
  const runOn = [];
  const lines = raw.split(/\r?\n/).map(l => l.replace(/\s+/g, ' ').trim()).filter(Boolean).flatMap(l => {
    const r = splitRunOn(l);
    if (!r) return [l];
    runOn.push(...r.items);
    return r.head ? [r.head] : [];
  });
  const ING = /^(zutaten|ingredientes|ingredients)\b[^a-z]*$/i, STEP = /^(zubereitung|anleitung(en)?|so geht'?s|preparaci[oó]n|elaboraci[oó]n|instrucciones|pasos|modo de preparaci[oó]n|method|instructions|directions)\b[^a-z]*$/i;
  // Abschnitte, die weder Zutaten noch Schritte sind (Rezept-Plugins wie WP Recipe Maker, Ausdrucke).
  const SKIP = /^(kochutensilien|utensilien|k[üu]chenger[äa]te|ger[äa]te|equipment|utensilios|notizen|notes|notas|tipps?|hinweise?|n[äa]hrwerte|n[äa]hrwertangaben|nutrition|informaci[oó]n nutricional|valores nutricionales|disclaimer|k[üu]che|cuisine|cocina|kategorie|categor[íi]a)\b[^a-z]*$/i;
  const servingsM = raw.match(/(?:f[üu]r|para)\s+(\d+)\s*(?:personen|portionen|raciones|personas|porciones|comensales)/i) || raw.match(/(\d+)\s*(?:person(?:en)?|portion(?:en)?|raciones|personas|porciones)\b/i);
  // Zeit: „Gesamtzeit 45 Min.“ oder Spaltenköpfe mit den Werten in der nächsten Zeile („4 Std. 30 Min.“) – dann der größte Wert.
  const mins = s => [...String(s).matchAll(/(\d+)\s*(?:std|stunden?|h|horas?)\.?(?:\s*(\d+)\s*min)?|(\d+)\s*min/gi)].map(m => m[3] ? +m[3] : +m[1] * 60 + (+m[2] || 0));
  const minM = (() => {
    const all = raw.split(/\r?\n/), i = all.findIndex(l => /gesamtzeit|arbeitszeit|zubereitungszeit|tiempo total|total time/i.test(l));
    if (i < 0) return null;
    const v = mins(all[i].replace(/^.*?(gesamtzeit|arbeitszeit|zubereitungszeit|tiempo total|total time)/i, '')).concat(mins(all[i + 1] || ''));
    return v.length ? [0, Math.max(...v)] : null;
  })();
  const name = lines.find(l => !ING.test(l) && !STEP.test(l) && l.length < 100) || '';
  const ingredients = [], stepLines = [];
  const iI = lines.findIndex(l => ING.test(l)), iS = lines.findIndex(l => STEP.test(l));
  const looksIng = l => l.length < 70 && (/^[-–•*·▪]?\s*(\d|[½¼¾⅓⅔])/.test(l) || /^[-–•*·▪]\s/.test(l)) && !/[.!?]$/.test(l.replace(/\b[a-zäöü]{1,5}\.$/i, '')) && !isStep(l);
  // Nummerierter Schritt: „1. Fleisch vorbereiten …“ (nicht „1 kg …“ oder „1,5 l …“).
  function isStep(l) { return /^\d{1,2}\s?[.)]\s*[A-Za-zÄÖÜäöüÁÉÍÓÚÑáéíóúñ¿¡]/.test(l) && !/^\d{1,2}\s?\.\s*\d/.test(l); }
  // Abschnitte zum Überspringen ausblenden, bis zur nächsten Zutaten- oder Schritt-Überschrift.
  let skipping = false;
  const skipped = lines.map(l => { if (ING.test(l) || STEP.test(l)) skipping = false; else if (SKIP.test(l)) skipping = true; return skipping || SKIP.test(l); });
  let stepsStarted = false, lastWasIng = false;
  lines.forEach((l, i) => {
    if (l === name && i === lines.indexOf(name) || ING.test(l) || STEP.test(l) || skipped[i]) return;
    // Angaben zu Portionen und Zeit sind schon ausgewertet und gehören nicht in die Schritte.
    if (l.length < 60 && /(personen|portionen|raciones|personas|porciones|comensales|gesamtzeit|arbeitszeit|zubereitungszeit|tiempo total)/i.test(l) && !/^\d+[.)]\s/.test(l)) return;
    if (iI >= 0 || iS >= 0) {
      const inIng = iI >= 0 && i > iI && (iS < 0 || i < iS || iS < iI);
      const inStep = iS >= 0 && i > iS && (iI < iS || i < iI);
      const toIng = () => { ingredients.push(l); lastWasIng = true; };
      const toStep = () => { stepLines.push(l); stepsStarted = true; lastWasIng = false; };
      if (inIng && !(iS > iI && i > iS)) {
        // Nummerierte Schritte ohne eigene Überschrift; Fortsetzungszeilen gehören dann auch dazu.
        if (isStep(l) || (stepsStarted && !looksIng(l))) toStep(); else toIng();
      } else if (inStep) {
        // Zutaten, die im Text erst nach der Schritt-Überschrift stehen (Seitenumbruch, Spalten): vor dem ersten Schritt
        // gelten zutatenförmige Zeilen und kurze Zeilen direkt danach („Salz und Pfeffer“) noch als Zutaten.
        if (!stepsStarted && !isStep(l) && (looksIng(l) || (lastWasIng && l.length < 40 && !/[.!?:]$/.test(l))) && lines.slice(i + 1).some(isStep)) toIng();
        else toStep();
      }
    } else (looksIng(l) ? ingredients : stepLines).push(l);
  });
  ingredients.push(...runOn);
  // Umgebrochene Zeilen (PDF, Foto) wieder zu Schritten zusammenfügen.
  const steps = [];
  // Sind die Schritte nummeriert, beginnt nur eine Nummer einen neuen Schritt (nicht jedes Satzende).
  const numbered = stepLines.filter(isStep).length >= 2;
  for (const l of stepLines) {
    const fresh = /^(\d+\s?[.)]|schritt\s*\d|paso\s*\d|[-–•*·▪])/i.test(l);
    if (!steps.length || fresh || (!numbered && /[.!?:)]$/.test(steps[steps.length - 1]))) steps.push(l);
    else steps[steps.length - 1] += ' ' + l;
  }
  return draftFrom({ name, servings: +servingsM?.[1] || 0, minutes: +minM?.[1] || 0, ingredients, steps });
}

// schema.org-Rezept in HTML- oder JSON-Dateien (gleiche Logik wie in der Edge Function).
function findSchemaRecipe(node) {
  if (!node || typeof node !== 'object') return null;
  if (Array.isArray(node)) { for (const n of node) { const r = findSchemaRecipe(n); if (r) return r; } return null; }
  if ([].concat(node['@type'] || []).some(x => String(x).toLowerCase() === 'recipe')) return node;
  for (const k of ['@graph', 'mainEntity', 'mainEntityOfPage', 'itemListElement']) { const r = findSchemaRecipe(node[k]); if (r) return r; }
  return null;
}
const htmlText = s => new DOMParser().parseFromString(String(s ?? ''), 'text/html').body.textContent.replace(/\s+/g, ' ').trim();
function schemaSteps(x) {
  if (!x) return [];
  if (typeof x === 'string') return String(x).replace(/<\/(p|li)>|<br\s*\/?>/gi, '\n').split(/\n+/).map(htmlText).filter(Boolean);
  if (Array.isArray(x)) return x.flatMap(schemaSteps);
  if (x.itemListElement) return schemaSteps(x.itemListElement);
  return [htmlText(x.text || x.name)].filter(Boolean);
}
const normSchema = r => ({ name: htmlText(r.name), category: [].concat(r.recipeCategory || [], r.recipeCourse || []).map(htmlText).join(', '),
  keywords: htmlText([].concat(r.keywords || []).join(', ')), yield: htmlText([].concat(r.recipeYield || [])[0]), totalTime: r.totalTime || r.cookTime || '', prepTime: r.prepTime || '',
  ingredients: [].concat(r.recipeIngredient || r.ingredients || []).map(htmlText).filter(Boolean), steps: schemaSteps(r.recipeInstructions),
  image: (x => typeof x === 'string' ? x : x?.url || '')([].concat(r.image || [])[0]) });

const loaded = {};
const loadScript = src => loaded[src] || (loaded[src] = new Promise((ok, fail) => {
  const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { delete loaded[src]; fail(new Error('Laden fehlgeschlagen: ' + src)); };
  document.head.appendChild(s);
}));

async function pdfText(file) {
  await loadScript('https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js');
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js';
  const pdf = await pdfjsLib.getDocument({ data: await file.arrayBuffer() }).promise;
  const out = [];
  for (let i = 1; i <= Math.min(pdf.numPages, 20); i++) {
    // Die Textstücke stehen in der PDF nicht unbedingt in Lesereihenfolge (Überschriften zuerst, Spalten durcheinander):
    // nach Position sortieren, von oben nach unten und von links nach rechts.
    const items = (await (await pdf.getPage(i)).getTextContent()).items.filter(x => x.str && x.str.trim())
      .map(x => ({ s: x.str, x: x.transform[4], y: x.transform[5], w: x.width, h: Math.abs(x.transform[3]) || x.height || 10 }))
      .sort((a, b) => b.y - a.y || a.x - b.x);
    const lines = [];
    for (const it of items) {
      const line = lines.find(l => Math.abs(l.y - it.y) <= Math.max(2, Math.min(l.h, it.h) * 0.4));
      if (line) line.items.push(it); else lines.push({ y: it.y, h: it.h, items: [it] });
    }
    lines.sort((a, b) => b.y - a.y);
    for (const l of lines) {
      let text = '', end = null;
      for (const it of l.items.sort((a, b) => a.x - b.x)) {
        // Leerzeichen nur, wo auf der Seite auch Abstand ist (sonst „1 . Fleisch“ oder „wprm _ print“).
        if (end !== null && it.x - end > it.h * 0.15 && !text.endsWith(' ') && !it.s.startsWith(' ')) text += ' ';
        text += it.s; end = it.x + it.w;
      }
      out.push(text.trim());
    }
  }
  return out.join('\n');
}

async function ocrText(file, progress) {
  await loadScript('https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js');
  const res = await Tesseract.recognize(file, state.lang === 'es' ? 'spa+deu' : 'deu+spa', {
    logger: m => { if (m.status === 'recognizing text') progress(Math.round(m.progress * 100)); }
  });
  return res.data.text;
}

async function draftFromFile(file, status) {
  const name = file.name.toLowerCase(), type = file.type;
  if (type.startsWith('image/') || /\.(jpe?g|png|heic|webp|gif)$/.test(name)) { status(t('importOcr', 0)); return fromText(await ocrText(file, n => status(t('importOcr', n)))); }
  status(t('importReading'));
  if (type === 'application/pdf' || name.endsWith('.pdf')) return fromText(await pdfText(file));
  const text = await file.text();
  if (name.endsWith('.json') || type === 'application/json') {
    const r = findSchemaRecipe(JSON.parse(text));
    if (r) return fromSchema(normSchema(r));
    throw new Error(t('importNoRecipe'));
  }
  if (/\.html?$/.test(name) || type === 'text/html' || /<html|<script/i.test(text.slice(0, 2000))) {
    const doc = new DOMParser().parseFromString(text, 'text/html');
    for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) {
      try { const r = findSchemaRecipe(JSON.parse(s.textContent)); if (r) return fromSchema(normSchema(r)); } catch (e) {}
    }
    doc.querySelectorAll('script,style,nav,header,footer').forEach(x => x.remove());
    return fromText(doc.body.innerText || doc.body.textContent);
  }
  return fromText(text);
}

async function draftFromUrl(url, status) {
  status(t('importLoading'));
  const data = await db.importUrl(url);
  if (data?.recipe) return fromSchema(data.recipe);
  if (data?.text) { const d = fromText(data.text); d.fallback = true; return d; }
  throw new Error(t('importFailed'));
}

function openImport() {
  sheet.classList.remove('wide');
  sheetForm.innerHTML = `<h3>${esc(t('importTitle'))}</h3>
    <label>${esc(t('importUrl'))}<input name="url" type="url" inputmode="url" autocomplete="off" placeholder="https://…"></label>
    <button type="button" class="btn primary" data-sheet="url">🌐 ${esc(t('importUrlBtn'))}</button>
    <div class="or"><span>${esc(t('or'))}</span></div>
    <button type="button" class="btn" data-sheet="file">📄 ${esc(t('importFile'))}</button>
    <p class="muted hint" style="margin-top:0">${esc(t('importFileHint'))}</p>
    <div class="or"><span>${esc(t('or'))}</span></div>
    <label>${esc(t('importText'))}<textarea name="text" rows="5" placeholder="${esc(t('importTextPh'))}"></textarea></label>
    <button type="button" class="btn" data-sheet="text">${esc(t('importTextBtn'))}</button>
    <p id="import-status" class="muted import-status" aria-live="polite"></p>
    <div class="sheet-actions"><span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button></div>`;
  const status = msg => { const el = $('#import-status'); if (el) el.textContent = msg; };
  let busy = false;
  const run = async job => {
    if (busy) return;
    busy = true; sheetForm.querySelectorAll('button').forEach(b => { if (b.dataset.sheet !== 'cancel') b.disabled = true; });
    try {
      const draft = await job();
      if (!sheet.open) return;
      const fallback = draft.fallback;
      delete draft.fallback; // nur Hinweis, keine Spalte in der Datenbank
      sheet.close();
      openRecipe(draft, true);
      toast(fallback || (!draft.ingredients.length && !(draft.steps_de || draft.steps_es)) ? t('importNoRecipe') : t('importCheck'));
    } catch (err) {
      console.error(err);
      status('⚠️ ' + (err.message || t('importFailed')));
    } finally {
      busy = false; sheetForm.querySelectorAll('button').forEach(b => { b.disabled = false; });
    }
  };
  const viaUrl = raw => { let u; try { u = new URL(raw.trim()); } catch (e) { return status('⚠️ ' + t('importBadUrl')); } run(() => draftFromUrl(u.href, status)); };
  sheetForm.onsubmit = e => e.preventDefault();
  sheetForm.onclick = e => {
    const a = e.target.closest('[data-sheet]')?.dataset.sheet;
    const f = sheetForm.elements;
    if (a === 'cancel') sheet.close();
    if (a === 'url') viaUrl(f.url.value);
    if (a === 'file') $('#recipe-file').click();
    if (a === 'text') {
      const text = f.text.value.trim();
      if (!text) return;
      if (/^https?:\/\/\S+$/.test(text)) return viaUrl(text);
      run(async () => fromText(text));
    }
  };
  $('#recipe-file').onchange = e => { const file = e.target.files[0]; e.target.value = ''; if (file) run(() => draftFromFile(file, status)); };
  sheet.showModal();
}

// ---------- Kochmodus ----------

function setCook(c) {
  state.cook = c;
  store.set('cook', c ? JSON.stringify(c) : null);
  keepAwake(!!c || state.shopping);
  if (c && c.timers?.length) ensureTick(); else if (!c) { stopTick(); setRinging(false); if (voiceOn) setVoice(false); }
  $('#search').value = ''; $('#suggestions').hidden = true;
  render();
  $('#cook-view').scrollTop = 0; scrollTo(0, 0);
}
const saveCook = () => store.set('cook', state.cook ? JSON.stringify(state.cook) : null);

function startCooking(r) {
  unlockAudio();
  setCook({ id: r.id, page: 0, servings: portionsFor(r), got: [], timers: [] });
}
function closeCook() {
  if (state.cook?.timers.some(x => !x.done) && !confirm(t('timersRunning'))) return;
  // Zurück zum Rezept, von dem aus gekocht wurde.
  if (state.cook && state.recipes.has(state.cook.id)) { state.recipe = state.cook.id; state.tab = 'recipes'; store.set('tab', 'recipes'); }
  setCook(null);
}
function cookGo(d) {
  const c = state.cook, r = state.recipes.get(c?.id);
  if (!r) return;
  const last = recipeSteps(r).length + 1;
  if (c.page + d > last) return closeCook();
  c.page = Math.max(0, Math.min(last, c.page + d));
  // Fertig-Seite erreicht: einmal als gekocht zählen (für „zuletzt gekocht“).
  if (c.page === last && !c.counted) { c.counted = true; persist('recipes', { ...r, cooked: [...cookedList(r), new Date().toISOString()].slice(-100) }); }
  saveCook(); render();
  $('#cook-view').scrollTop = 0;
}

function renderCook() {
  const c = state.cook, r = state.recipes.get(c.id);
  if (!r) { state.cook = null; saveCook(); return render(); }
  const steps = recipeSteps(r), n = steps.length, f = c.servings / r.servings;
  const ings = r.ingredients || [];
  c.page = Math.min(c.page, n + 1);
  $('#cook-title').textContent = label(r);
  $('#cook-mic').hidden = !voiceAvailable();
  $('#cook-progress').textContent = c.page === 0 ? t('prepare') : c.page <= n ? t('step', c.page, n) : t('enjoy');
  $('#cook-bar').style.width = (100 * c.page / (n + 1)) + '%';
  const ingRow = (ing, i, small) => { const p = ingProduct(ing), got = c.got.includes(i); return `<div class="row${got ? ' done' : ''}">
      <button class="tap" data-action="cook-got" data-i="${i}"><span class="check">${got ? '✓' : ''}</span>
        <span class="emoji">${esc(p?.emoji || '•')}</span><span class="name">${esc(ingName(ing, p))}${ing.note && !small ? `<small>${esc(ing.note)}</small>` : ''}</span>
        <span class="qty">${esc(qtyText(ing, f))}</span></button></div>`; };
  let html;
  if (c.page === 0) {
    html = `<div class="cook-prep"><h2>${esc(t('prepare'))}</h2><p class="muted">${esc(t('prepareHint'))}</p>
      <div class="card"><div class="row portions"><span class="name">${esc(t('servingsFor'))}</span>${stepper('cook', c.servings, 'cook-servings')}<span class="unit">${esc(t('servings'))}</span></div>
      ${ings.map((ing, i) => ingRow(ing, i)).join('')}</div>
      ${r.notes ? `<h2>${esc(t('notes'))}</h2><div class="card notes-card">${esc(r.notes)}</div>` : ''}</div>`;
  } else if (c.page <= n) {
    const text = steps[c.page - 1];
    const used = ings.map((ing, i) => [ing, i]).filter(([ing]) => mentioned(ing, text));
    const timers = durations(text);
    html = `<div class="cook-page"><aside class="cook-aside"><h2>${esc(t('ingredients'))}</h2><div class="card">${ings.map((ing, i) => ingRow(ing, i, true)).join('')}</div></aside>
      <div class="cook-step"><div class="step-num">${esc(t('stepN', c.page))}</div>
        <p class="step-text">${stepHtml(text)}</p>
        ${timers.length ? `<div class="timer-btns">${timers.map(d => `<button class="btn primary" data-action="cook-timer-start" data-secs="${d.secs}" data-label="${esc(d.label)}">${esc(t('startTimer', d.label))}</button>`).join('')}</div>` : ''}
        ${used.length ? `<div class="used"><small>${esc(t('withThis'))}</small>${used.map(([ing]) => { const p = ingProduct(ing); return `<span class="chip">${esc(p?.emoji || '•')} ${esc(ingName(ing, p))}${qtyText(ing, f) ? ` <b>${esc(qtyText(ing, f))}</b>` : ''}</span>`; }).join('')}</div>` : ''}
      </div></div>`;
  } else {
    html = `<div class="empty cook-done"><div class="big">🍽️</div><p><b>${esc(t('enjoy'))}</b><br>${esc(t('enjoyHint'))}</p></div>`;
  }
  if (awakeFailed) html = `<p class="awake-warn">${esc(t('awakeOff'))}</p>` + html;
  $('#cook-view').innerHTML = html;
  $('#cook-prev').textContent = '‹ ' + t('prev');
  $('#cook-prev').disabled = c.page === 0;
  $('#cook-next').textContent = c.page === 0 ? t('letsGo') + ' ›' : c.page < n ? t('next') + ' ›' : c.page === n ? t('done') + ' ✓' : t('close');
  renderTimers();
}

// Timer: laufen über die Schritte hinweg weiter; Endzeit gespeichert, damit Neuladen nichts verliert.
let tickHandle = null, audioCtx = null;
const ensureTick = () => { if (!tickHandle) tickHandle = setInterval(tickTimers, 1000); };
const stopTick = () => { clearInterval(tickHandle); tickHandle = null; };
const fmtClock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };

// iPhone/iPad: Web Audio ist sonst stumm, wenn der Lautlos-Schalter an ist (oder am iPad „Stumm“ im Kontrollzentrum).
// Als Medienwiedergabe („playback“, Safari 16.4+) klingelt der Timer trotzdem, mit Medienlautstärke.
// Nur während ein Timer klingelt, denn „playback“ unterbricht dabei laufende Musik; danach wieder „auto“.
let ringing = false;
function setRinging(on) {
  if (ringing === on) return;
  ringing = on;
  try { if (navigator.audioSession) navigator.audioSession.type = on ? 'playback' : 'auto'; } catch (e) {}
}

function unlockAudio() {
  try {
    if (audioCtx && audioCtx.state === 'running') return;
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    audioCtx.resume();
    const o = audioCtx.createOscillator(), g = audioCtx.createGain();
    g.gain.value = 0; o.connect(g).connect(audioCtx.destination); o.start(); o.stop(audioCtx.currentTime + 0.02);
  } catch (e) {}
}
// Weckton als echte Tondatei (WAV, im Browser erzeugt): Ein <audio>-Element spielt Safari auch bei Lautlos-Schalter ab,
// Web Audio nicht. Freigeschaltet wird es beim Antippen eines Timers; dann darf es später ohne Berührung klingeln.
let alarmEl = null, alarmReady = false;
function alarmWav() {
  const rate = 22050, lead = 0.4, beepLen = 0.16, gap = 0.1, groups = 2, pause = 0.35;
  const total = lead + groups * (3 * (beepLen + gap) + pause);
  const n = Math.round(total * rate), data = new Int16Array(n);
  for (let g = 0; g < groups; g++) for (let b = 0; b < 3; b++) {
    const start = lead + g * (3 * (beepLen + gap) + pause) + b * (beepLen + gap);
    for (let i = 0; i < beepLen * rate; i++) {
      const tt = i / rate, env = Math.min(1, tt / 0.01, (beepLen - tt) / 0.02);
      const v = Math.sin(2 * Math.PI * 1046 * tt) * 0.7 + Math.sin(2 * Math.PI * 2093 * tt) * 0.2;
      data[Math.round(start * rate) + i] = Math.max(-1, Math.min(1, v * env * 0.9)) * 32767;
    }
  }
  const buf = new ArrayBuffer(44 + n * 2), dv = new DataView(buf);
  const str = (o, x) => [...x].forEach((c, i) => dv.setUint8(o + i, c.charCodeAt(0)));
  str(0, 'RIFF'); dv.setUint32(4, 36 + n * 2, true); str(8, 'WAVEfmt '); dv.setUint32(16, 16, true); dv.setUint16(20, 1, true);
  dv.setUint16(22, 1, true); dv.setUint32(24, rate, true); dv.setUint32(28, rate * 2, true); dv.setUint16(32, 2, true); dv.setUint16(34, 16, true);
  str(36, 'data'); dv.setUint32(40, n * 2, true);
  new Int16Array(buf, 44).set(data);
  return new Blob([buf], { type: 'audio/wav' });
}
function unlockAlarm() {
  if (alarmReady) return;
  try {
    if (!alarmEl) { alarmEl = new Audio(URL.createObjectURL(alarmWav())); alarmEl.preload = 'auto'; alarmEl.setAttribute('playsinline', ''); }
    // Die Datei beginnt mit Stille: kurz anspielen und gleich anhalten schaltet sie frei, ohne dass man etwas hört.
    alarmEl.play().then(() => { alarmEl.pause(); alarmEl.currentTime = 0; alarmReady = true; }).catch(() => {});
  } catch (e) {}
}

function beep() {
  navigator.vibrate?.([300, 150, 300]);
  setRinging(true);
  if (alarmEl && alarmReady) {
    try { alarmEl.currentTime = 0; alarmEl.play().catch(webBeep); return; } catch (e) {}
  }
  webBeep();
}
function webBeep() {
  if (!audioCtx) return;
  try {
    audioCtx.resume();
    const t0 = audioCtx.currentTime;
    for (let i = 0; i < 3; i++) {
      const o = audioCtx.createOscillator(), g = audioCtx.createGain();
      o.type = 'square'; o.frequency.value = 880;
      g.gain.setValueAtTime(0, t0 + i * .3); g.gain.linearRampToValueAtTime(.25, t0 + i * .3 + .02); g.gain.linearRampToValueAtTime(0, t0 + i * .3 + .2);
      o.connect(g).connect(audioCtx.destination); o.start(t0 + i * .3); o.stop(t0 + i * .3 + .22);
    }
  } catch (e) {}
}

function startTimer(secs, text) {
  unlockAudio();
  unlockAlarm();
  const c = state.cook;
  if (c.timers.some(x => !x.done && x.step === c.page && x.secs === secs)) return toast(t('timerRunning'));
  c.timers.push({ id: uid(), step: c.page, secs, text, end: Date.now() + secs * 1000, done: false });
  saveCook(); ensureTick(); renderTimers();
}
function tickTimers() {
  const c = state.cook;
  if (!c || !c.timers.length) return stopTick();
  const now = Date.now();
  let changed = false;
  for (const x of c.timers) {
    if (!x.done && now >= x.end) { x.done = true; x.beepAt = 0; changed = true; toast(t('timerDone', x.text)); }
    // Bis zum Antippen alle 4 Sekunden erinnern, höchstens 2 Minuten lang.
    if (x.done && now - (x.beepAt || 0) >= 4000 && now - x.end < 120000) { x.beepAt = now; beep(); }
  }
  // Klingelt nichts mehr, gibt Cesta die Wiedergabe wieder frei (Musik darf weiterlaufen).
  if (!c.timers.some(x => x.done && now - x.end < 120000)) setTimeout(() => setRinging(false), 1500);
  if (changed) saveCook();
  renderTimers();
}
function renderTimers() {
  const el = $('#cook-timers'), c = state.cook;
  if (!el) return;
  const list = c?.timers || [];
  el.hidden = !list.length;
  el.innerHTML = list.map(x => `<button class="timer${x.done ? ' ring' : ''}" data-action="cook-timer" data-tid="${x.id}">
      <b>${x.done ? '⏰' : '⏱'} ${x.done ? esc(t('done')) : fmtClock(x.end - Date.now())}</b><small>${esc(t('stepN', x.step))} · ${esc(x.text)}</small></button>`).join('');
}
function timerTap(id) {
  const c = state.cook, x = c.timers.find(y => y.id === id);
  if (!x) return;
  if (!x.done && !confirm(t('timerOff'))) return;
  c.timers = c.timers.filter(y => y.id !== id);
  saveCook(); renderTimers();
  if (!c.timers.some(y => y.done)) setRinging(false);
  if (!c.timers.length) stopTick();
}

// Nach Neuladen (z. B. App vom Home-Bildschirm neu geöffnet) braucht der Ton wieder eine Berührung: die erste im Kochmodus genügt.
document.addEventListener('pointerdown', () => { if (state.cook) { unlockAudio(); if (state.cook.timers.length) unlockAlarm(); } }, true);

// ---------- Sprachsteuerung (Beta) ----------
// Erkennt kurze Befehle im Kochmodus. Safari beendet das Zuhören nach Pausen von selbst; solange eingeschaltet, wird neu gestartet.
const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const VOICE = {
  de: { next: /\b(weiter|nachste[rs]?|vor|okay weiter)\b/, prev: /\b(zuruck|vorherige[rs]?)\b/, timer: /\b(timer|wecker|stoppuhr)\b/,
        read: /\b(vorlesen|lies|wiederholen|nochmal|noch mal)\b/, stop: /\b(stopp?|aus|ruhe|fertig)\b/, ings: /\b(zutaten)\b/ },
  es: { next: /\b(siguiente|adelante|sigue)\b/, prev: /\b(atras|anterior|vuelve)\b/, timer: /\b(temporizador|alarma|timer)\b/,
        read: /\b(lee|leer|repite|repetir|otra vez)\b/, stop: /\b(para|basta|silencio|apaga)\b/, ings: /\b(ingredientes)\b/ }
};
let voice = null, voiceOn = false, voiceLast = 0, voiceRestart = 0, speaking = false;
const voiceAvailable = () => !!Recognition;
function setVoice(on) {
  voiceOn = on;
  const b = $('#cook-mic');
  if (b) { b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
  if (on) { startListening(); toast(t('voiceHint')); }
  else { const v = voice; voice = null; try { v?.abort(); } catch (e) {} window.speechSynthesis?.cancel(); speaking = false; }
}
function startListening() {
  if (!voiceOn || speaking || !state.cook) return;
  const old = voice; voice = null;
  try { old?.abort(); } catch (e) {}
  const rec = new Recognition();
  rec.lang = state.lang === 'es' ? 'es-ES' : 'de-DE';
  rec.continuous = true; rec.interimResults = true; rec.maxAlternatives = 1;
  rec.onresult = e => {
    for (let i = e.resultIndex; i < e.results.length; i++) {
      // Umlaute/Akzente weg, damit „zurück“ und „atrás“ sicher passen.
      const text = norm(e.results[i][0].transcript).replace(/[.,!?¿¡]/g, ' ');
      if (voiceCommand(text)) { try { rec.abort(); } catch (err) {} return; }
    }
  };
  rec.onerror = e => {
    if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { setVoice(false); toast(t('voiceDenied')); }
  };
  // Nach Pausen neu starten, aber langsamer, wenn es dauernd sofort endet.
  rec.onend = () => {
    if (voice !== rec || !voiceOn || speaking) return;
    const wait = Date.now() - voiceRestart < 2000 ? 1500 : 250;
    voiceRestart = Date.now();
    setTimeout(startListening, wait);
  };
  voice = rec;
  try { rec.start(); } catch (e) { console.warn(e); }
}
function voiceCommand(text) {
  if (Date.now() - voiceLast < 1200) return false;
  const v = VOICE[state.lang] || VOICE.de, c = state.cook;
  if (!c) return false;
  let hit = true;
  if (v.stop.test(text) && c.timers.some(x => x.done)) { c.timers = c.timers.filter(x => !x.done); saveCook(); renderTimers(); setRinging(false); }
  else if (v.next.test(text)) cookGo(1);
  else if (v.prev.test(text)) cookGo(-1);
  else if (v.timer.test(text)) { const btn = $('#cook-view [data-action=cook-timer-start]'); btn ? btn.click() : toast(t('voiceNoTimer')); }
  else if (v.read.test(text)) readStep();
  else if (v.ings.test(text)) readIngredients();
  else hit = false;
  if (hit) voiceLast = Date.now();
  return hit;
}
// Vorlesen: währenddessen nicht zuhören, sonst hört sich die App selbst.
function say(text) {
  if (!window.speechSynthesis || !text) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = state.lang === 'es' ? 'es-ES' : 'de-DE';
  speaking = true;
  const v = voice; voice = null; try { v?.abort(); } catch (e) {}
  u.onend = u.onerror = () => { speaking = false; startListening(); };
  speechSynthesis.speak(u);
}
function readStep() {
  const c = state.cook, r = state.recipes.get(c?.id);
  if (!r) return;
  const steps = recipeSteps(r);
  if (c.page === 0) return readIngredients();
  say(c.page <= steps.length ? `${t('stepN', c.page)}. ${steps[c.page - 1]}` : t('enjoy'));
}
function readIngredients() {
  const c = state.cook, r = state.recipes.get(c?.id);
  if (!r) return;
  const f = c.servings / r.servings;
  say((r.ingredients || []).map(ing => [qtyText(ing, f), ingName(ing)].filter(Boolean).join(' ')).join(', '));
}

// Wischen und Tastatur (iPad mit Tastatur) blättern durch die Schritte.
let touch0 = null;
$('#cook-view').addEventListener('touchstart', e => { const p = e.touches[0]; touch0 = { x: p.clientX, y: p.clientY }; }, { passive: true });
$('#cook-view').addEventListener('touchend', e => {
  if (!touch0) return;
  const p = e.changedTouches[0], dx = p.clientX - touch0.x, dy = p.clientY - touch0.y;
  touch0 = null;
  if (Math.abs(dx) > 70 && Math.abs(dy) < 50) cookGo(dx < 0 ? 1 : -1);
});
document.addEventListener('keydown', e => {
  if (!state.cook || sheet.open || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
  if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); cookGo(1); }
  if (e.key === 'ArrowLeft') { e.preventDefault(); cookGo(-1); }
  if (e.key === 'Escape') closeCook();
});
if (state.cook?.timers?.length) ensureTick();

// ---------- Suche ----------

function matches() {
  const q = norm($('#search').value);
  if (!q) return [];
  const all = [...state.products.values()];
  const score = p => { const a = norm(p.de), b = norm(p.es); return a.startsWith(q) || b.startsWith(q) ? 0 : a.includes(q) || b.includes(q) ? 1 : 9; };
  return all.map(p => [score(p), p]).filter(([s]) => s < 9).sort((a, b) => a[0] - b[0] || byName(a[1], b[1])).slice(0, 8).map(x => x[1]);
}

function renderSuggestions() {
  const box = $('#suggestions');
  const text = $('#search').value.trim();
  if (!text || state.tab === 'catalog' || state.tab === 'recipes') { box.hidden = true; return; }
  const list = matches();
  const exact = list.some(p => norm(p.de) === norm(text) || norm(p.es) === norm(text));
  const hint = p => state.tab === 'list' ? (p.on_list ? t('onList') : '') : (tracked(p) ? t('inStock') : '');
  box.innerHTML = list.map(p => `<button type="button" data-action="pick" data-id="${p.id}"><span class="emoji">${esc(p.emoji)}</span>
      <span>${esc(label(p))}</span><span class="hint">${esc(hint(p))}</span></button>`).join('')
    + (exact ? '' : `<button type="button" data-action="pick-new"><span class="emoji">＋</span><span>„${esc(text)}“</span><span class="hint">${esc(t('create'))}</span></button>`);
  box.hidden = false;
}

function pick(p) {
  if (state.tab === 'list') {
    if (p.on_list && !p.done) toast(t('already', label(p)));
    else { product(p.id, { on_list: true, done: false, list_qty: 1 }); toast(t('added', label(p))); }
  } else if (state.tab === 'stock') {
    if (!tracked(p)) product(p.id, { threshold: 1 });
    toast(t('added', label(p)));
  }
  $('#search').value = '';
  $('#suggestions').hidden = true;
}

function pickNew() {
  const text = $('#search').value.trim();
  if (!text) return;
  const guess = guessIcon(text);
  const p = newProduct({ de: text, es: text, emoji: guess?.emoji || GENERIC, category_id: categoryFor(guess ? guess.cat : 15)?.id || null,
    on_list: state.tab === 'list', threshold: state.tab === 'stock' ? 1 : 0 });
  persist('products', p);
  $('#search').value = '';
  $('#suggestions').hidden = true;
  openProduct(p, true);
}

const filtersView = () => state.tab === 'catalog' || state.tab === 'recipes';
$('#search').addEventListener('input', () => filtersView() ? render() : renderSuggestions());
$('#search').addEventListener('keydown', e => {
  if (e.key === 'Enter' && filtersView()) { e.preventDefault(); e.target.blur(); }
  else if (e.key === 'Enter') {
    e.preventDefault();
    const q = norm(e.target.value), list = matches();
    const hit = list.find(p => norm(p.de) === q || norm(p.es) === q) || list[0];
    hit ? pick(hit) : pickNew();
  }
  if (e.key === 'Escape') { e.target.value = ''; $('#suggestions').hidden = true; }
});
document.addEventListener('click', e => {
  if (!e.target.closest('.search-wrap')) $('#suggestions').hidden = true;
});

// ---------- Bearbeiten ----------

const sheet = $('#sheet');
const sheetForm = $('#sheet-form');

function openProduct(p, isNew = false) {
  const opts = (list, cur) => list.map(([v, l]) => `<option value="${esc(v)}"${v === cur ? ' selected' : ''}>${esc(l)}</option>`).join('');
  sheetForm.innerHTML = `<h3>${esc(t(isNew ? 'newProduct' : 'editProduct'))}</h3>
    <div class="two" style="grid-template-columns:72px 1fr">
      <label>${esc(t('emoji'))}<input name="emoji" class="emoji-input" value="${esc(p.emoji)}" maxlength="8"></label>
      <label>${esc(t('nameDe'))}<input name="de" value="${esc(p.de)}" required></label>
    </div>
    <div class="emoji-picks" id="emoji-picks"></div>
    <button type="button" class="link-btn" data-sheet="all-icons" style="justify-self:start;margin-top:-6px">${esc(t('allIcons'))} ▾</button>
    <div class="emoji-all" id="emoji-all" hidden>${(window.CESTA_PALETTE || []).map(([de, es, list]) => `<div><small>${esc(state.lang === 'es' ? es : de)}</small>
      <div class="emoji-picks">${list.split(' ').map(e => `<button type="button" data-emoji="${esc(e)}">${esc(e)}</button>`).join('')}</div></div>`).join('')}</div>
    <label>${esc(t('nameEs'))}<input name="es" value="${esc(p.es)}"></label>
    <label>${esc(t('category'))}<select name="category_id">${opts([['', t('noCategory')], ...sortedCats().map(c => [c.id, label(c)])], p.category_id || '')}</select></label>
    <div class="two">
      <label>${esc(t('threshold'))}<input name="threshold" type="number" min="0" inputmode="numeric" value="${p.threshold}"></label>
      <label>${esc(t('unit'))}<select name="unit">${opts(UNITS.map(u => [u, unitLabel(u)]), p.unit)}</select></label>
    </div>
    <label>${esc(t('stock'))}<input name="stock_qty" type="number" min="0" inputmode="numeric" value="${p.stock_qty}"></label>
    <p class="muted" style="margin:0;font-size:13px">${esc(t('thresholdHint'))}</p>
    <div class="sheet-actions">${isNew ? '' : `<button type="button" class="btn danger" data-sheet="delete">${esc(t('delete'))}</button>`}
      <span class="spacer"></span><button type="button" class="btn" data-sheet="cancel">${esc(t('cancel'))}</button>
      <button type="submit" class="btn primary">${esc(t('save'))}</button></div>`;
  sheetForm.onsubmit = e => {
    e.preventDefault();
    const f = sheetForm.elements;
    const int = v => Math.max(0, parseInt(v, 10) || 0);
    const patch = { emoji: f.emoji.value.trim() || '🛒', de: f.de.value.trim(), es: f.es.value.trim() || f.de.value.trim(),
      category_id: f.category_id.value || null, threshold: int(f.threshold.value), unit: f.unit.value, stock_qty: int(f.stock_qty.value) };
    sheet.close();
    const next = { ...state.products.get(p.id), ...patch };
    if (isLow(next) && !next.on_list) Object.assign(patch, { on_list: true, done: false, list_qty: Math.max(1, next.threshold - next.stock_qty + 1) });
    product(p.id, patch);
  };
  const f = sheetForm.elements;
  // Symbol folgt dem Namen, bis es jemand selbst auswählt; bei neuen Produkten auch die Kategorie.
  let emojiTouched = !isNew && p.emoji !== GENERIC, catTouched = !isNew;
  const drawPicks = () => {
    $('#emoji-picks').innerHTML = iconPicks(f.de.value, f.es.value, f.category_id.value || null).map(e =>
      `<button type="button" data-emoji="${esc(e)}">${esc(e)}</button>`).join('');
    const cur = f.emoji.value.trim();
    sheetForm.querySelectorAll('[data-emoji]').forEach(b => b.classList.toggle('on', b.dataset.emoji === cur));
  };
  sheetForm.oninput = e => {
    if (e.target.name === 'emoji') emojiTouched = true;
    if (e.target.name === 'category_id') catTouched = true;
    if (e.target.name === 'de' || e.target.name === 'es') {
      const guess = guessFor(f.de.value, f.es.value);
      if (!emojiTouched) f.emoji.value = guess?.emoji || GENERIC;
      if (!catTouched && guess) f.category_id.value = categoryFor(guess.cat)?.id || '';
    }
    drawPicks();
  };
  drawPicks();
  sheetForm.onclick = e => {
    const pickBtn = e.target.closest('[data-emoji]');
    if (pickBtn) { f.emoji.value = pickBtn.dataset.emoji; emojiTouched = true; drawPicks(); return; }
    const a = e.target.dataset.sheet;
    if (a === 'cancel') sheet.close();
    if (a === 'all-icons') {
      const box = $('#emoji-all');
      box.hidden = !box.hidden;
      e.target.textContent = `${t(box.hidden ? 'allIcons' : 'fewerIcons')} ${box.hidden ? '▾' : '▴'}`;
    }
    if (a === 'delete' && confirm(t('confirmDelete', label(p)))) { sheet.close(); erase('products', p.id); }
  };
  sheet.showModal();
}

// ---------- Läden ----------

const STORE_ICONS = '🏪 🛒 🏬 🥖 🥩 🐟 🥬 🧺 💊 🌿 🍷 🐾'.split(' ');
function openStores() {
  sheet.classList.remove('wide');
  const list = sortedStores();
  sheetForm.innerHTML = `<h3>${esc(t('stores'))}</h3><p class="muted hint">${esc(t('storesIntro'))}</p>
    ${list.length ? `<div class="card pick-list">${list.map(st => `<button type="button" class="row tap" data-store="${st.id}"><span class="emoji">${esc(st.emoji)}</span>
      <span class="name">${esc(st.name)}<small>${esc(storeCats(st).slice(0, 4).map(label).join(' → ') + ' …')}</small></span><span class="chev">›</span></button>`).join('')}</div>` : ''}
    <div class="sheet-actions"><button type="button" class="btn" data-sheet="add">＋ ${esc(t('newStore'))}</button>
      <span class="spacer"></span><button type="submit" class="btn primary">${esc(t('close'))}</button></div>`;
  sheetForm.onsubmit = e => { e.preventDefault(); sheet.close(); };
  sheetForm.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.store) openStore(state.stores.get(b.dataset.store));
    else if (b.dataset.sheet === 'add') openStore({ id: uid(), household_id: state.household, name: '', emoji: '🏪', category_order: [], sort: state.stores.size }, true);
  };
  if (!sheet.open) sheet.showModal();
}

function openStore(st, isNew = false) {
  let order = storeCats(st).map(c => c.id), emoji = st.emoji;
  const draw = () => {
    const name = sheetForm.elements.name?.value ?? st.name;
    sheetForm.innerHTML = `<h3>${esc(isNew ? t('newStore') : st.name)}</h3>
      <label>${esc(t('storeName'))}<input name="name" value="${esc(name)}" placeholder="${esc(t('storeNamePh'))}" required></label>
      <div class="emoji-picks">${STORE_ICONS.map(e => `<button type="button" data-semoji="${e}" class="${e === emoji ? 'on' : ''}">${e}</button>`).join('')}</div>
      <div class="field-head">${esc(t('storeOrder'))}</div><p class="muted hint">${esc(t('storeOrderHint'))}</p>
      <div class="card order-list">${order.map((id, i) => { const c = state.categories.find(x => x.id === id); return `<div class="row">
        <span class="order-n">${i + 1}</span><span class="name">${esc(label(c))}</span>
        <button type="button" class="icon-btn" data-mv="${i}" data-d="-1" ${i ? '' : 'disabled'} aria-label="↑">↑</button>
        <button type="button" class="icon-btn" data-mv="${i}" data-d="1" ${i < order.length - 1 ? '' : 'disabled'} aria-label="↓">↓</button></div>`; }).join('')}</div>
      <div class="sheet-actions">${isNew ? '' : `<button type="button" class="btn danger" data-sheet="delete">${esc(t('delete'))}</button>`}
        <span class="spacer"></span><button type="button" class="btn" data-sheet="back">‹ ${esc(t('stores'))}</button>
        <button type="submit" class="btn primary">${esc(t('save'))}</button></div>`;
  };
  draw();
  sheetForm.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.semoji) { emoji = b.dataset.semoji; sheetForm.querySelectorAll('[data-semoji]').forEach(x => x.classList.toggle('on', x === b)); return; }
    if (b.dataset.mv) {
      const i = +b.dataset.mv, j = i + +b.dataset.d;
      [order[i], order[j]] = [order[j], order[i]];
      draw();
      sheetForm.querySelectorAll(`[data-mv="${j}"]`)[+b.dataset.d > 0 ? 1 : 0]?.focus();
      return;
    }
    if (b.dataset.sheet === 'back') return openStores();
    if (b.dataset.sheet === 'delete' && confirm(t('confirmDeleteStore', st.name))) {
      if (state.storeId === st.id) { state.storeId = ''; store.set('store', null); }
      erase('stores', st.id);
      openStores();
    }
  };
  sheetForm.onsubmit = e => {
    e.preventDefault();
    const name = sheetForm.elements.name.value.trim();
    if (!name) return;
    persist('stores', { ...st, name, emoji, category_order: order });
    if (isNew) { state.storeId = st.id; store.set('store', st.id); }
    openStores();
  };
  if (!sheet.open) sheet.showModal();
}

function openCategories() {
  const draw = () => {
    const cats = sortedCats();
    sheetForm.innerHTML = `<h3>${esc(t('editCategories'))}</h3>
      ${cats.map((c, i) => `<div class="two" style="grid-template-columns:1fr 1fr auto;align-items:center">
        <input data-cat="${c.id}" data-field="de" value="${esc(c.de)}" aria-label="${esc(t('nameDe'))}">
        <input data-cat="${c.id}" data-field="es" value="${esc(c.es)}" aria-label="${esc(t('nameEs'))}">
        <span style="white-space:nowrap"><button type="button" class="icon-btn" data-up="${i}" ${i ? '' : 'disabled'}>↑</button><button type="button" class="icon-btn" data-del="${c.id}">🗑</button></span>
      </div>`).join('')}
      <div class="sheet-actions"><button type="button" class="btn" data-sheet="add">${esc(t('newCategory'))}</button>
        <span class="spacer"></span><button type="submit" class="btn primary">${esc(t('close'))}</button></div>`;
  };
  draw();
  sheetForm.onsubmit = e => { e.preventDefault(); sheet.close(); };
  sheetForm.onchange = e => {
    const id = e.target.dataset.cat;
    if (!id) return;
    const c = state.categories.find(x => x.id === id);
    persist('categories', { ...c, [e.target.dataset.field]: e.target.value.trim() });
  };
  sheetForm.onclick = e => {
    const b = e.target.closest('button');
    if (!b) return;
    const cats = sortedCats();
    if (b.dataset.up) {
      const i = +b.dataset.up;
      persist('categories', [{ ...cats[i], sort: cats[i - 1].sort }, { ...cats[i - 1], sort: cats[i].sort }]);
      draw();
    } else if (b.dataset.del) {
      const c = cats.find(x => x.id === b.dataset.del);
      if (!confirm(t('confirmDeleteCategory', label(c)))) return;
      for (const p of state.products.values()) if (p.category_id === c.id) p.category_id = null;
      erase('categories', c.id);
      draw();
    } else if (b.dataset.sheet === 'add') {
      const sort = cats.length ? Math.max(...cats.map(c => c.sort)) + 1 : 0;
      persist('categories', { id: uid(), household_id: state.household, sort, de: t('newCategory'), es: T.es.newCategory });
      draw();
      [...sheetForm.querySelectorAll('[data-field=de]')].pop()?.select();
    }
  };
  sheet.showModal();
}
sheet.addEventListener('close', () => { sheetForm.onchange = null; sheetForm.oninput = null; sheet.classList.remove('wide'); });

// ---------- Aktionen ----------

function changeStock(p, d) {
  const qty = Math.max(0, p.stock_qty + d);
  const patch = { stock_qty: qty };
  if (d < 0 && p.threshold > 0 && qty <= p.threshold && !p.on_list) {
    Object.assign(patch, { on_list: true, done: false, list_qty: Math.max(1, p.threshold - qty + 1) });
    toast(t('autoAdded', label(p)));
  }
  product(p.id, patch);
}

function addLow() {
  const lows = [...state.products.values()].filter(p => isLow(p) && !p.on_list);
  persist('products', lows.map(p => ({ ...p, on_list: true, done: false, list_qty: Math.max(1, p.threshold - p.stock_qty + 1) })));
  toast(t('addedLow', lows.length));
}

function finish() {
  const done = [...state.products.values()].filter(p => p.on_list && p.done);
  persist('products', done.map(p => ({ ...p, on_list: false, done: false, list_qty: 1,
    stock_qty: tracked(p) ? p.stock_qty + p.list_qty : p.stock_qty })));
  toast(t('finishDone', done.length));
  if (state.shopping && ![...state.products.values()].some(p => p.on_list)) setShopping(false);
}

function exportBackup() {
  const cats = sortedCats();
  const catIndex = new Map(cats.map((c, i) => [c.id, i]));
  const all = [...state.products.values()];
  const data = {
    format: 'cesta-backup', version: 1, createdAt: new Date().toISOString(),
    products: all.map(p => ({ id: p.id, cat: catIndex.get(p.category_id) ?? null, de: p.de, es: p.es, emoji: p.emoji, iconManual: false })),
    shopping: all.filter(p => p.on_list).map(p => ({ id: p.id, qty: p.list_qty, done: p.done })),
    inventory: all.filter(tracked).map(p => ({ id: p.id, qty: p.stock_qty, unit: p.unit, threshold: p.threshold })),
    categories: cats.map((c, i) => ({ id: i, de: c.de, es: c.es })),
    recipes: [...state.recipes.values()].map(({ id, de, es, emoji, course, servings, minutes, ingredients, steps_de, steps_es, favorite, notes, cooked, photo }) =>
      ({ id, de, es, emoji, course, servings, minutes, ingredients, steps_de, steps_es, favorite, notes, cooked, photo })),
    preferences: { language: state.lang, theme: state.theme === 'system' ? 'auto' : state.theme }
  };
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
  a.download = `cesta-sicherung-${new Date().toISOString().replace(/[:.]/g, '-')}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

async function importBackup(file) {
  let d;
  try { d = JSON.parse(await file.text()); } catch (e) { return toast(t('importBad')); }
  if (d?.format !== 'cesta-backup' || !Array.isArray(d.products) || !Array.isArray(d.categories)) return toast(t('importBad'));
  if (!confirm(t('importConfirm', d.categories.length, d.products.length))) return;
  const h = state.household;
  const catIds = new Map();
  const cats = d.categories.map((c, i) => { const id = uid(); catIds.set(c.id, id); return { id, household_id: h, sort: i, de: c.de || '', es: c.es || '' }; });
  const shop = new Map((d.shopping || []).map(s => [s.id, s]));
  const inv = new Map((d.inventory || []).map(s => [s.id, s]));
  const prodIds = new Map();
  const prods = d.products.map(p => {
    const s = shop.get(p.id), v = inv.get(p.id);
    return newProduct({
      category_id: catIds.get(p.cat) || null, de: p.de || p.es || '?', es: p.es || p.de || '', emoji: p.emoji || '🛒',
      on_list: !!s, list_qty: Math.max(1, s?.qty || 1), done: !!s?.done,
      stock_qty: Math.max(0, v?.qty || 0), unit: UNITS.includes(v?.unit) ? v.unit : 'pack', threshold: Math.max(0, v?.threshold || 0)
    });
  });
  d.products.forEach((p, i) => prodIds.set(p.id, prods[i].id));
  // Rezepte nur ersetzen, wenn die Sicherung welche enthält; Zutaten auf die neuen Produkte umstellen.
  const recipes = Array.isArray(d.recipes) ? d.recipes.map(r => ({ ...newRecipe(), de: r.de || r.es || '?', es: r.es || r.de || '',
    emoji: r.emoji || '🍲', course: COURSES.includes(r.course) ? r.course : '', servings: Math.max(1, +r.servings || 1), minutes: Math.max(0, +r.minutes || 0),
    steps_de: r.steps_de || '', steps_es: r.steps_es || '', favorite: !!r.favorite, notes: r.notes || '', cooked: Array.isArray(r.cooked) ? r.cooked : [], photo: typeof r.photo === 'string' ? r.photo : '',
    ingredients: (Array.isArray(r.ingredients) ? r.ingredients : []).map(i => ({ ...i, product_id: prodIds.get(i.product_id) || null })) })) : null;
  try {
    await db.clear(h);
    await db.save('categories', cats);
    await db.save('products', prods);
    if (recipes) {
      const old = [...state.recipes.keys()];
      if (old.length) await db.removeMany('recipes', old);
      if (recipes.length) await db.save('recipes', recipes);
    }
  } catch (e) { console.error(e); return failed(); }
  const pref = d.preferences || {};
  if (pref.language === 'de' || pref.language === 'es') { state.lang = pref.language; store.set('lang', state.lang); }
  if (['light', 'dark'].includes(pref.theme)) { state.theme = pref.theme; store.set('theme', state.theme); }
  await loadData();
  toast(t('importDone'));
}

$('#import-file').addEventListener('change', e => { const f = e.target.files[0]; e.target.value = ''; if (f) importBackup(f); });

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-action],[data-tab]');
  if (!b || b.closest('#sheet')) return;
  if (b.dataset.tab) {
    if (b.dataset.tab === state.tab && state.recipe) state.recipe = null;
    state.tab = b.dataset.tab; store.set('tab', state.tab); state.select = null;
    $('#search').value = ''; $('#suggestions').hidden = true;
    render(); scrollTo(0, 0);
    return;
  }
  const p = state.products.get(b.dataset.id);
  const r = state.recipes.get(b.dataset.id);
  const d = +b.dataset.d;
  switch (b.dataset.action) {
    case 'lang': case 'set-lang': state.lang = b.dataset.lang || b.dataset.v; store.set('lang', state.lang); state.household ? render() : applyChrome(); break;
    case 'set-theme': state.theme = b.dataset.v; store.set('theme', state.theme === 'system' ? null : state.theme); render(); break;
    case 'forgot': {
      const email = $('#login-form').email.value.trim();
      if (!email) return toast(t('forgotNeedEmail'));
      try { await db.forgot(email); toast(t('forgotSent')); } catch (err) { toast(err.message); }
      break;
    }
    case 'pick': pick(p); break;
    case 'pick-new': pickNew(); break;
    case 'toggle': product(p.id, { done: !p.done }); break;
    case 'list-qty': if (p.list_qty + d >= 1) product(p.id, { list_qty: p.list_qty + d }); else product(p.id, { on_list: false, done: false, list_qty: 1 }); break;
    case 'unlist': product(p.id, { on_list: false, done: false, list_qty: 1 }); break;
    case 'list': product(p.id, { on_list: true, done: false, list_qty: 1 }); toast(t('added', label(p))); break;
    case 'stock-qty': changeStock(p, d); break;
    case 'add-low': addLow(); break;
    case 'finish': finish(); break;
    case 'shop-start': setShopping(true); break;
    case 'shop-close': setShopping(false); break;
    case 'edit': openProduct(p); break;
    case 'new-product': {
      const q = $('#search').value.trim();
      const guess = guessIcon(q);
      const np = newProduct({ de: q, es: q, emoji: guess?.emoji || GENERIC, category_id: q ? categoryFor(guess ? guess.cat : 15)?.id || null : null });
      openProduct(np, true);
      const submit = sheetForm.onsubmit;
      sheetForm.onsubmit = ev => { state.products.set(np.id, np); submit(ev); };
      break;
    }
    case 'categories': openCategories(); break;
    case 'open-catalog': state.tab = 'catalog'; store.set('tab', 'catalog'); $('#search').value = ''; render(); scrollTo(0, 0); break;
    case 'catalog-back': state.tab = 'settings'; store.set('tab', 'settings'); state.select = null; $('#search').value = ''; render(); scrollTo(0, 0); break;
    case 'recipe-open': state.recipe = b.dataset.id; render(); scrollTo(0, 0); break;
    case 'recipe-back': state.recipe = null; render(); scrollTo(0, 0); break;
    case 'recipe-new': openRecipe(newRecipe(), true); break;
    case 'recipe-sample': createSample(); break;
    case 'recipe-import': openImport(); break;
    case 'course-filter': state.course = b.dataset.v; store.set('course', state.course || null); render(); break;
    case 'recipe-edit': if (r) openRecipe(r); break;
    case 'recipe-fav': if (r) persist('recipes', { ...r, favorite: !r.favorite }); break;
    case 'plan-view': state.planView = !!b.dataset.v; store.set('planView', state.planView ? '1' : null); $('#search').value = ''; render(); scrollTo(0, 0); break;
    case 'plan-week': state.week += d; render(); break;
    case 'plan-add': openPlanAdd(b.dataset.v); break;
    case 'plan-recipe': if (r) openPlanAdd(null, r); break;
    case 'plan-del': erase('plan', b.dataset.id); break;
    case 'plan-servings': { const x = state.plan.get(b.dataset.id); if (x && planServings(x) + d >= 1) persist('plan', { ...x, servings: planServings(x) + d }); break; }
    case 'plan-tolist': openPlanToList(); break;
    case 'open-stores': openStores(); break;
    case 'pick-store': state.storeId = b.dataset.v; store.set('store', state.storeId || null); render(); break;
    case 'recipe-tolist': if (r) openToList(r); break;
    case 'portions': if (r) { state.portions[r.id] = Math.max(1, portionsFor(r) + d); render(); } break;
    case 'cook-start': if (r) startCooking(r); break;
    case 'cook-close': closeCook(); break;
    // Antippen schaltet auch Wecker-Ton und Vorlesen frei (iOS erlaubt beides nur nach einer Berührung).
    case 'cook-mic': unlockAudio(); unlockAlarm(); if (!voiceOn && window.speechSynthesis) speechSynthesis.speak(new SpeechSynthesisUtterance(' ')); setVoice(!voiceOn); break;
    case 'cook-next': cookGo(1); break;
    case 'cook-prev': cookGo(-1); break;
    case 'cook-got': { const c = state.cook, i = +b.dataset.i; c.got = c.got.includes(i) ? c.got.filter(x => x !== i) : [...c.got, i]; saveCook(); renderCook(); break; }
    case 'cook-servings': state.cook.servings = Math.max(1, state.cook.servings + d); saveCook(); renderCook(); break;
    case 'cook-timer-start': startTimer(+b.dataset.secs, b.dataset.label); break;
    case 'cook-timer': timerTap(b.dataset.tid); break;
    case 'fill-icons': fillIcons(); break;
    case 'select-start': state.select = new Set(); render(); scrollTo(0, 0); break;
    case 'select-end': state.select = null; render(); break;
    case 'select': state.select.has(p.id) ? state.select.delete(p.id) : state.select.add(p.id); render(); break;
    case 'select-group': for (const id of b.dataset.ids.split(' ')) b.dataset.on ? state.select.add(id) : state.select.delete(id); render(); break;
    case 'delete-selected': {
      const ids = [...state.select].filter(id => state.products.has(id));
      if (!ids.length || !confirm(t('confirmDeleteMany', ids.length))) break;
      state.select = null;
      await eraseMany('products', ids);
      toast(t('deletedMany', ids.length));
      break;
    }
    case 'invite': try { state.invite = await db.createInvite(); render(); } catch (err) { toast(err.message); } break;
    case 'share-invite': shareInvite(); break;
    case 'join': {
      const code = prompt(`${t('joinPrompt')}\n${t('joinWarn')}`);
      if (code) await joinHousehold(code);
      break;
    }
    case 'export': exportBackup(); break;
    case 'import': $('#import-file').click(); break;
    case 'logout': setCook(null); setShopping(false); await db.logout(); state.household = null; state.products = new Map(); state.categories = []; break;
  }
});

async function shareInvite() {
  const url = `${location.origin}${location.pathname}?join=${encodeURIComponent(state.invite)}`;
  const text = t('shareText', state.invite, url);
  if (navigator.share) {
    try { return await navigator.share({ title: 'Cesta', text }); }
    catch (e) { if (e.name === 'AbortError') return; }
  }
  try { await navigator.clipboard.writeText(text); toast(t('copied')); }
  catch (e) { prompt(t('shareInvite'), text); }
}

async function joinHousehold(code) {
  try {
    state.household = await db.join(code.trim());
    state.invite = null;
    await loadData();
    db.subscribe(state.household, onRemote, ok => { state.live = ok; renderSync(); });
    state.members = await db.members();
    render(); toast(t('joined'));
  } catch (err) { toast(err.message); }
}

let toastTimer;
function toast(msg) {
  const el = $('#toast');
  el.textContent = msg; el.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
}

addEventListener('online', renderSync);
addEventListener('offline', renderSync);
// Beim Zurückkehren in die App prüfen, ob das Konto inzwischen in einem anderen Haushalt ist (z. B. per Code beigetreten).
async function refreshHousehold() {
  const h = await db.household();
  if (h !== state.household) {
    state.household = h;
    db.subscribe(h, onRemote, ok => { state.live = ok; renderSync(); });
    state.members = await db.members();
  }
  await loadData();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) return;
  if (state.household) refreshHousehold().catch(() => {});
  if (state.shopping || state.cook) keepAwake(true);
  if (state.cook) tickTimers();
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', applyChrome);
applyChrome();
// Nach Neuladen mitten im Kochen oder Einkaufen: Bildschirm gleich wieder anlassen.
if (wantAwake()) keepAwake(true);
