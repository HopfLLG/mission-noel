// Lieder und Résumé-Aufgaben. „Petit Papa Noël“ steht ohne Liedtext hier: Er ist bis 2038 geschützt und darf nicht online stehen.
'use strict';
const SONGS = [
{
  id: "sapin",
  title: "Mon beau sapin",
  emoji: "🎄",
  teaser: "Das französische „O Tannenbaum“ – ein Lied über einen Baum, der im Winter grün bleibt.",
  parts: [
    { type: "S", lines: ["Mon beau sapin, roi des forêts,", "Que j’aime ta verdure !", "Quand, par l’hiver, bois et guérets", "Sont dépouillés de leurs attraits,", "Mon beau sapin, roi des forêts,", "Tu gardes ta parure."] },
    { type: "S", lines: ["Toi que Noël planta chez nous", "Au saint anniversaire !", "Joli sapin, comme ils sont doux,", "Et tes bonbons et tes joujoux !", "Toi que Noël planta chez nous,", "Tout brillant de lumière."] },
    { type: "S", lines: ["Mon beau sapin, tes verts sommets", "Et leur fidèle ombrage,", "De la foi qui ne ment jamais,", "De la constance et de la paix,", "Mon beau sapin, tes verts sommets", "M’offrent la douce image."] }
  ],
  vocab: [
    { fr: "le sapin", de: "die Tanne", e: "🎄" },
    { fr: "le roi", de: "der König", e: "👑" },
    { fr: "la forêt", de: "der Wald", e: "🌲🌳🌲" },
    { fr: "l’hiver", de: "der Winter", e: "⛄" },
    { fr: "la verdure", de: "das Grün", e: "🌿" },
    { fr: "les bonbons", de: "die Bonbons", e: "🍬" },
    { fr: "les joujoux", de: "das Spielzeug", e: "🧸" },
    { fr: "la parure", de: "der Schmuck", e: "💎" },
    { fr: "la foi", de: "der Glaube", e: "🙏" },
    { fr: "la paix", de: "der Frieden", e: "🕊️" },
    { fr: "la lumière", de: "das Licht", e: "💡" }
  ],
  gloss: [
    ["le roi des forêts", "der König der Wälder"],
    ["la verdure", "das Grün (der Zweige)"],
    ["les guérets (m.)", "die Felder, Brachäcker"],
    ["dépouillé de", "beraubt (+ Gen.)"],
    ["les attraits (m.)", "die Reize, die Schönheit"],
    ["la parure", "der Schmuck, das Kleid"],
    ["planta (← planter)", "pflanzte, stellte auf (passé simple)"],
    ["le saint anniversaire", "der heilige Jahrestag (= Weihnachten)"],
    ["les joujoux (m.)", "die Spielsachen (Kindersprache)"],
    ["tout brillant de lumière", "ganz hell leuchtend"],
    ["le sommet", "die Spitze, der Wipfel"],
    ["l’ombrage (m.)", "der Schatten (der Zweige)"],
    ["fidèle", "treu"],
    ["la foi", "der Glaube"],
    ["mentir – il ment", "lügen – er lügt"],
    ["la constance", "die Beständigkeit, Treue"],
    ["offrir – ils m’offrent", "bieten – sie bieten mir"],
    ["la douce image", "das sanfte Bild"]
  ],
  tf: [
    ["Das Lied hat ein deutsches Original.", true, "„O Tannenbaum“ – die französische Fassung ist eine Übertragung."],
    ["Die bekannte Weihnachtsfassung des deutschen Textes schrieb Ernst Anschütz 1824 in Leipzig.", true, "Anschütz griff ein älteres Volkslied auf."],
    ["Im ältesten Text (1819) ging es um Liebeskummer: Der Baum ist treu – ein Mädchen nicht.", true, "August Zarnack schrieb 1819 ein Liebeslied mit dieser Idee."],
    ["Die Melodie wurde in den USA für die Hymne eines Bundesstaates benutzt.", true, "„Maryland, My Maryland“ (bis 2021 offizielle Hymne von Maryland)."],
    ["„Le sapin“ heißt auf Deutsch „die Kiefer“.", false, "Le sapin = die Tanne. Die Kiefer = le pin."],
    ["Weihnachtsbäume gibt es erst seit dem 20. Jahrhundert.", false, "Schon 1521 wird in Sélestat (Elsass) ein Weihnachtsbaum erwähnt."]
  ]
},
{
  id: "anges",
  title: "Les anges dans nos campagnes",
  emoji: "👼",
  teaser: "Engel singen über den Feldern – mit dem längsten „Gloria“ der Welt.",
  parts: [
    { type: "S", lines: ["Les anges dans nos campagnes", "Ont entonné l’hymne des cieux,", "Et l’écho de nos montagnes", "Redit ce chant mélodieux :"] },
    { type: "R", lines: ["Glo – o – o – o – o – o – o – ria,", "In excelsis Deo !", "Glo – o – o – o – o – o – o – ria,", "In excelsis Deo !"] },
    { type: "S", lines: ["Ils annoncent la naissance", "Du libérateur d’Israël,", "Et pleins de reconnaissance", "Chantent en ce jour solennel :"] },
    { type: "R", ref: 1 },
    { type: "S", lines: ["Bergers, quittez vos retraites,", "Unissez-vous à leurs concerts,", "Et que vos tendres musettes", "Fassent retentir les airs :"] },
    { type: "R", ref: 1 }
  ],
  vocab: [
    { fr: "l’ange", de: "der Engel", e: "👼" },
    { fr: "la campagne", de: "das Land, die Felder", e: "🌾" },
    { fr: "la montagne", de: "der Berg", e: "⛰️" },
    { fr: "l’écho", de: "das Echo", e: "🗣️" },
    { fr: "le chant", de: "der Gesang", e: "🎶" },
    { fr: "les cieux", de: "der Himmel", e: "✨" },
    { fr: "la naissance", de: "die Geburt", e: "👶" },
    { fr: "le berger", de: "der Hirte", e: "🐑" },
    { fr: "le concert", de: "das Konzert", e: "🎻" },
    { fr: "le jour", de: "der Tag", e: "☀️" }
  ],
  gloss: [
    ["entonner", "anstimmen"],
    ["l’hymne des cieux", "das Lied des Himmels"],
    ["redire", "wiederholen"],
    ["mélodieux", "wohlklingend"],
    ["annoncer", "verkünden"],
    ["la naissance", "die Geburt"],
    ["le libérateur", "der Befreier"],
    ["la reconnaissance", "die Dankbarkeit"],
    ["solennel", "feierlich"],
    ["quitter", "verlassen"],
    ["la retraite", "hier: der Unterschlupf, die Hütte"],
    ["s’unir à", "sich anschließen"],
    ["le concert", "hier: der gemeinsame Gesang"],
    ["la musette", "eine Art Dudelsack"],
    ["faire retentir les airs", "die Luft erschallen lassen"],
    ["Gloria in excelsis Deo", "(Latein) Ehre sei Gott in der Höhe"]
  ],
  tf: [
    ["Der Refrain „Gloria in excelsis Deo“ ist Latein.", true, "Er bedeutet „Ehre sei Gott in der Höhe“."],
    ["Das Lied ist ein traditionelles französisches Weihnachtslied, vermutlich aus dem 18. Jahrhundert.", true, "Wer es geschrieben hat, weiß man nicht."],
    ["Es gibt eine sehr bekannte englische Fassung: „Angels We Have Heard on High“.", true, "Sie ist in Großbritannien und den USA sehr beliebt."],
    ["Auf Deutsch kennt man das Lied als „Hört der Engel helle Lieder“.", true, "Die Melodie ist dieselbe."],
    ["Beim „Gloria“ wird die erste Silbe über sehr viele Töne gezogen.", true, "Das nennt man Melisma – hört genau hin!"],
    ["Das Lied hat Wolfgang Amadeus Mozart komponiert.", false, "Der Komponist ist unbekannt – es ist ein Volkslied."]
  ]
},
{
  id: "papa",
  title: "Petit Papa Noël",
  emoji: "🎅",
  teaser: "Ein Kind schreibt dem Weihnachtsmann – das wohl berühmteste Weihnachtslied Frankreichs.",
  parts: [],
  vocab: [
    { fr: "le Père Noël", de: "der Weihnachtsmann", e: "🎅" },
    { fr: "le ciel", de: "der Himmel", e: "☁️" },
    { fr: "les jouets", de: "das Spielzeug", e: "🧸" },
    { fr: "le soulier", de: "der Schuh", e: "👞" },
    { fr: "la neige", de: "der Schnee", e: "❄️" },
    { fr: "avoir froid", de: "frieren", e: "🥶" },
    { fr: "le manteau", de: "der Mantel", e: "🧥" },
    { fr: "la nuit", de: "die Nacht", e: "🌙" },
    { fr: "la prière", de: "das Gebet", e: "🙏" },
    { fr: "les enfants", de: "die Kinder", e: "👧👦" },
    { fr: "le rêve", de: "der Traum", e: "💭" }
  ],
  gloss: [
    ["descendre du ciel", "vom Himmel herabsteigen"],
    ["par milliers", "zu Tausenden"],
    ["oublier", "vergessen"],
    ["le soulier", "der Schuh (alt, poetisch)"],
    ["se couvrir", "sich warm anziehen"],
    ["étendre", "ausbreiten"],
    ["à genoux", "auf Knien, kniend"],
    ["les paupières (f.)", "die Augenlider"],
    ["la prière", "das Gebet"],
    ["il me tarde tant que …", "ich kann es kaum erwarten, dass …"],
    ["apporter – tu m’as apporté", "bringen – du hast mir gebracht"],
    ["commander", "bestellen"]
  ],
  tf: [
    ["Das Lied wurde 1946 zum ersten Mal gesungen – in einem Kinofilm.", true, "Im Film „Destins“ sang es Tino Rossi."],
    ["Die berühmte Originalaufnahme singt Tino Rossi.", true, "Ein Sänger aus Korsika. Später sangen es viele andere."],
    ["Es gehört zu den meistverkauften Singles in Frankreich.", true, "Es wurde millionenfach verkauft."],
    ["Das Lied ist über 300 Jahre alt.", false, "Es stammt aus dem Jahr 1946."],
    ["Im Lied spricht ein Kind mit dem Weihnachtsmann.", true, "Das Kind bittet um Geschenke und macht sich Sorgen, dass der Weihnachtsmann friert."],
    ["Text und Musik stammen vom selben Mann.", false, "Text: Raymond Vincy, Musik: Henri Martinet."]
  ]
},
{
  id: "ne",
  title: "Il est né, le divin Enfant",
  emoji: "👶",
  teaser: "Fröhlich, schnell, mit Oboe und Dudelsack – die Melodie war früher ein Jagdlied.",
  parts: [
    { type: "R", lines: ["Il est né, le divin Enfant,", "Jouez hautbois, résonnez musettes !", "Il est né, le divin Enfant,", "Chantons tous son avènement !"] },
    { type: "S", lines: ["Depuis plus de quatre mille ans,", "Nous le promettaient les prophètes,", "Depuis plus de quatre mille ans,", "Nous attendions cet heureux temps."] },
    { type: "R", ref: 0 },
    { type: "S", lines: ["Ah ! qu’il est beau, qu’il est charmant !", "Ah ! que ses grâces sont parfaites !", "Ah ! qu’il est beau, qu’il est charmant !", "Qu’il est doux, ce divin Enfant !"] },
    { type: "R", ref: 0 },
    { type: "S", lines: ["Une étable est son logement,", "Un peu de paille est sa couchette,", "Une étable est son logement,", "Pour un Dieu quel abaissement !"] },
    { type: "R", ref: 0 }
  ],
  vocab: [
    { fr: "l’enfant", de: "das Kind", e: "👶" },
    { fr: "l’étable", de: "der Stall", e: "🐄" },
    { fr: "la paille", de: "das Stroh", e: "🌾" },
    { fr: "la couchette", de: "das Bettchen", e: "🛏️" },
    { fr: "le logement", de: "die Unterkunft", e: "🏠" },
    { fr: "le prophète", de: "der Prophet", e: "📜" },
    { fr: "jouer (d’un instrument)", de: "(ein Instrument) spielen", e: "🎺" },
    { fr: "chanter", de: "singen", e: "🎶" },
    { fr: "beau, charmant", de: "schön, reizend", e: "😍" },
    { fr: "quatre mille ans", de: "viertausend Jahre", e: "⏳" }
  ],
  gloss: [
    ["divin", "göttlich"],
    ["le hautbois", "die Oboe"],
    ["résonner", "erklingen"],
    ["la musette", "eine Art Dudelsack"],
    ["l’avènement (m.)", "die Ankunft"],
    ["promettre – ils promettaient", "versprechen – sie versprachen"],
    ["le prophète", "der Prophet"],
    ["attendre – nous attendions", "warten – wir warteten"],
    ["les grâces (f.)", "die Anmut"],
    ["parfait", "vollkommen"],
    ["l’étable (f.)", "der Stall"],
    ["le logement", "die Unterkunft"],
    ["la couchette", "das Bettchen, Lager"],
    ["l’abaissement (m.)", "die Erniedrigung"]
  ],
  tf: [
    ["Die Melodie war ursprünglich ein Jagdlied.", true, "Eine alte Jagdmelodie, vermutlich aus der Normandie."],
    ["Der Text wurde 1862 in Lothringen (Lorraine) gedruckt.", true, "In einer Sammlung lothringischer Weihnachtslieder."],
    ["Hautbois und musette sind Musikinstrumente.", true, "Oboe und eine Art Dudelsack."],
    ["„Le divin Enfant“ ist der Weihnachtsmann.", false, "Gemeint ist das Jesuskind."],
    ["Nach jeder Strophe kommt der Refrain.", true, "Das Lied beginnt sogar mit dem Refrain."],
    ["Das Lied ist langsam und traurig.", false, "Es ist schnell und fröhlich – hört rein!"]
  ]
},
{
  id: "minuit",
  title: "Minuit, chrétiens",
  emoji: "🕛",
  teaser: "Das große Opern-Weihnachtslied – für Gruppen, die hoch und kraftvoll singen wollen.",
  parts: [
    { type: "S", label: "Strophe 1a", lines: ["Minuit, chrétiens, c’est l’heure solennelle,", "Où l’Homme-Dieu descendit jusqu’à nous", "Pour effacer la tache originelle", "Et de son Père arrêter le courroux."] },
    { type: "S", label: "Strophe 1b", lines: ["Le monde entier tressaille d’espérance", "En cette nuit qui lui donne un Sauveur.", "Peuple, à genoux, attends ta délivrance !"] },
    { type: "R", lines: ["Noël ! Noël ! Voici le Rédempteur !", "Noël ! Noël ! Voici le Rédempteur !"] },
    { type: "S", label: "Strophe 2a", lines: ["Le Rédempteur a brisé toute entrave :", "La terre est libre, et le ciel est ouvert.", "Il voit un frère où n’était qu’un esclave,", "L’amour unit ceux qu’enchaînait le fer."] },
    { type: "S", label: "Strophe 2b", lines: ["Qui lui dira notre reconnaissance ?", "C’est pour nous tous qu’il naît, qu’il souffre et meurt.", "Peuple, debout ! Chante ta délivrance !"] },
    { type: "R", ref: 2 }
  ],
  vocab: [
    { fr: "minuit", de: "Mitternacht", e: "🕛" },
    { fr: "la nuit", de: "die Nacht", e: "🌙" },
    { fr: "le monde", de: "die Welt", e: "🌍" },
    { fr: "l’espérance", de: "die Hoffnung", e: "🌈" },
    { fr: "à genoux", de: "auf Knien", e: "🧎" },
    { fr: "le ciel", de: "der Himmel", e: "☁️" },
    { fr: "l’esclave", de: "der Sklave", e: "⛓️" },
    { fr: "le frère", de: "der Bruder", e: "👬" },
    { fr: "l’amour", de: "die Liebe", e: "❤️" },
    { fr: "debout", de: "aufrecht, stehend", e: "🧍" }
  ],
  gloss: [
    ["le chrétien", "der Christ"],
    ["solennel", "feierlich"],
    ["descendit (← descendre)", "stieg herab (passé simple)"],
    ["effacer", "auslöschen"],
    ["la tache originelle", "die Erbsünde (wörtl. der Ur-Fleck)"],
    ["le courroux", "der Zorn"],
    ["tressaillir – il tressaille", "erbeben – er erbebt"],
    ["le Sauveur", "der Retter, Heiland"],
    ["la délivrance", "die Befreiung, Erlösung"],
    ["le Rédempteur", "der Erlöser"],
    ["briser", "zerbrechen"],
    ["l’entrave (f.)", "die Fessel"],
    ["enchaîner", "in Ketten legen"],
    ["le fer", "das Eisen"],
    ["la reconnaissance", "die Dankbarkeit"],
    ["souffrir – il souffre", "leiden – er leidet"],
    ["mourir – il meurt", "sterben – er stirbt"]
  ],
  tf: [
    ["Den Text schrieb 1843 Placide Cappeau, ein Weinhändler und Dichter aus Roquemaure (Südfrankreich).", true, "Der Pfarrer hatte ihn um ein Gedicht gebeten."],
    ["Die Musik schrieb Adolphe Adam – bekannt durch das Ballett „Giselle“.", true, "Adam war ein berühmter Opern- und Ballettkomponist."],
    ["Die englische Fassung heißt „O Holy Night“.", true, "Sie ist in vielen Ländern noch bekannter als das Original."],
    ["Das Lied ist leicht zu singen, weil es nur wenige Töne hat.", false, "Es hat einen großen Tonumfang und einen sehr hohen Schluss."],
    ["Es wurde zum ersten Mal in einer Mitternachtsmesse gesungen.", true, "1847 in Roquemaure – daher „Minuit“."]
  ]
},
{
  id: "boeuf",
  title: "Entre le bœuf et l’âne gris",
  emoji: "🫏",
  teaser: "Ein uraltes Schlaflied im Stall – kurz, ruhig und mit vielen Tieren.",
  parts: [
    { type: "S", lines: ["Entre le bœuf et l’âne gris,", "Dort, dort, dort le petit fils."] },
    { type: "R", lines: ["Mille anges divins, mille séraphins", "Volent à l’entour de ce grand Dieu d’amour.", "Dors, dors, roi des anges, dors !"] },
    { type: "S", lines: ["Entre les deux bras de Marie,", "Dort, dort, dort le petit fils."] },
    { type: "R", ref: 1 },
    { type: "S", lines: ["Entre les pastoureaux jolis,", "Dort, dort, dort le petit fils."] },
    { type: "R", ref: 1 }
  ],
  vocab: [
    { fr: "le bœuf", de: "der Ochse", e: "🐂" },
    { fr: "l’âne", de: "der Esel", e: "🫏" },
    { fr: "dormir", de: "schlafen", e: "😴" },
    { fr: "l’ange", de: "der Engel", e: "👼" },
    { fr: "le roi", de: "der König", e: "👑" },
    { fr: "le bras", de: "der Arm", e: "💪" },
    { fr: "le fils", de: "der Sohn", e: "👦" },
    { fr: "voler", de: "fliegen", e: "🕊️" },
    { fr: "l’amour", de: "die Liebe", e: "❤️" },
    { fr: "le pastoureau", de: "der Hirtenjunge", e: "🐑" },
    { fr: "mille", de: "tausend", e: "1000" }
  ],
  gloss: [
    ["le bœuf", "der Ochse"],
    ["l’âne gris", "der graue Esel"],
    ["dort (← dormir)", "schläft (nicht: „dort drüben“!)"],
    ["dors !", "schlaf! (Imperativ)"],
    ["le petit fils", "der kleine Sohn (≠ le petit-fils = der Enkel)"],
    ["le séraphin", "der Seraph (ein Engel)"],
    ["voler à l’entour de", "rings um … fliegen"],
    ["le roi des anges", "der König der Engel"],
    ["les bras (m.)", "die Arme"],
    ["le pastoureau", "der Hirtenjunge"],
    ["joli", "hübsch"]
  ],
  tf: [
    ["Es ist eines der ältesten französischen Weihnachtslieder.", true, "Vermutlich aus dem 16. Jahrhundert."],
    ["Es ist ein Schlaflied (une berceuse).", true, "„Dort, dort, dort“ wiegt das Kind in den Schlaf."],
    ["„Dort, dort, dort“ bedeutet „dort drüben“.", false, "Falscher Freund! dort ← dormir = er schläft."],
    ["Im Lied kommen ein Ochse und ein Esel vor.", true, "Le bœuf und l’âne stehen schon im Titel."],
    ["Die Lilie (fleur de lys) ist ein altes Symbol der französischen Könige.", true, "Ihr findet sie auf vielen Wappen."],
    ["Das Lied wurde für einen Disney-Film geschrieben.", false, "Es ist viele Jahrhunderte älter."]
  ]
},
];

// q = Frage, o = [Antwort, Hinweis bei falscher Wahl], a = richtige Antwort
const RS_QUIZ = [
  { q: "Was macht ein gutes résumé aus?", a: 1, o: [["Es erzählt das Lied Zeile für Zeile nach.", "Das wäre eine Übersetzung. Ein résumé lässt Unwichtiges weg."], ["Es gibt das Wichtigste kurz, sachlich und in eigenen Worten wieder.", ""], ["Es erklärt, warum das Lied schön ist.", "Eine Bewertung gehört nicht ins résumé. Eure Meinung zum Lied könnt ihr in der Präsentation sagen."]] },
  { q: "In welcher Zeitform steht ein résumé?", a: 2, o: [["im passé composé, weil das Lied alt ist", "Das Alter des Lieds spielt keine Rolle. Ein résumé steht im présent."], ["im imparfait, weil eine Geschichte erzählt wird", "Beim Erzählen ja, im résumé nicht: Es steht im présent."], ["im présent", ""]] },
  { q: "Welche Einleitung passt?", a: 0, o: [["La chanson « Vive le vent » parle d’un vieil homme et de ses souvenirs de Noël.", ""], ["La chanson s’agit d’un vieil homme.", "Achtung, typischer Fehler: „il s’agit de“ steht immer mit „il“. Richtig: „Dans cette chanson, il s’agit d’un vieil homme.“"], ["J’aime cette chanson parce qu’elle est drôle.", "Das ist eine Meinung. Die Einleitung nennt den Titel und das Thema."]] },
  { q: "Im Lied steht: « Toi que Noël planta chez nous ». Welcher Satz sagt das in eigenen Worten?", a: 2, o: [["Noël plante des arbres dans la forêt.", "Der Inhalt stimmt nicht mehr: Der Baum steht „chez nous“, also bei uns zu Hause."], ["La chanson dit : « Toi que Noël planta chez nous ».", "Das ist ein Zitat. Im résumé formuliert ihr selbst."], ["À Noël, on met un sapin dans la maison.", ""]] },
  { q: "Welche Information aus „Vive le vent“ ist nur ein Detail?", a: 1, o: [["Le vieil homme pense à son enfance.", "Das ist wichtig: Die Erinnerung ist das Thema des Lieds."], ["Le vieil homme a une canne à la main.", ""], ["Au village, les familles préparent la fête.", "Das ist wichtig: So endet die Geschichte."]] }
];

// kd = [Aussage, Reihenfolge (0 = Detail), Begründung], cover = [Inhaltspunkt, Suchmuster ohne Akzente], model = mögliche Lösung
const RESUME = {
  sapin: {
    kd: [
      ["On appelle le sapin « roi des forêts ».", 0, "Ein schönes Bild, aber für den Inhalt nicht nötig."],
      ["À Noël, le sapin est dans la maison, avec des bonbons, des jouets et des lumières.", 2, "Darum geht es in Strophe 2."],
      ["En hiver, les autres arbres perdent leurs feuilles, mais le sapin reste vert.", 1, "Darum geht es in Strophe 1."],
      ["Les bonbons sont doux.", 0, "Eine Einzelheit aus Strophe 2."],
      ["Le sapin devient un symbole de fidélité et de paix.", 3, "Darum geht es in Strophe 3."]
    ],
    plan: ["Strophe 1: Was ist im Winter besonders am Baum?", "Strophe 2: Wo steht der Baum an Weihnachten? Wie sieht er aus?", "Strophe 3: Wofür steht der Baum?"],
    cover: [["Thema: der Weihnachtsbaum", /sapin|arbre/], ["Er bleibt im Winter grün.", /\bverte?s?\b|hiver/], ["An Weihnachten steht er geschmückt im Haus.", /bonbon|jouet|joujou|lumiere|maison|decor/], ["Er ist ein Symbol (Glaube, Treue, Frieden).", /symbol|\bpaix\b|\bfoi\b|fidel|constan/]],
    model: "La chanson « Mon beau sapin » parle d’un arbre de Noël. D’abord, la personne qui chante admire le sapin, parce qu’il reste vert en hiver, quand les autres arbres perdent leurs feuilles. Ensuite, le sapin est dans la maison pour la fête : il porte des bonbons, des jouets et beaucoup de lumières. Enfin, l’arbre devient un symbole de foi, de fidélité et de paix."
  },
  anges: {
    kd: [
      ["Les anges annoncent la naissance de Jésus.", 2, "Das ist die Botschaft in Strophe 2 („le libérateur d’Israël“)."],
      ["La musette est un instrument de musique.", 0, "Eine Einzelheit aus Strophe 3."],
      ["Des anges chantent au-dessus de la campagne et on entend leur chant dans les montagnes.", 1, "So beginnt das Lied (Strophe 1)."],
      ["Dans le refrain, le mot « Gloria » est très long.", 0, "Das betrifft die Musik, nicht den Inhalt."],
      ["La chanson demande aux bergers de faire de la musique avec les anges.", 3, "Darum geht es in Strophe 3."]
    ],
    plan: ["Strophe 1: Wer singt? Wo hört man den Gesang?", "Strophe 2: Was verkünden sie?", "Strophe 3: Was sollen die Hirten tun?"],
    cover: [["Thema: Geburt Jesu", /naissance|jesus|vient au monde|sauveur/], ["Engel singen über den Feldern.", /\banges?\b/], ["Sie verkünden eine Botschaft.", /annonc|nouvelle|message/], ["Die Hirten sollen mitmachen.", /berger/]],
    model: "Dans la chanson « Les anges dans nos campagnes », il s’agit de la naissance de Jésus. D’abord, des anges chantent au-dessus des champs, et on entend leur musique dans les montagnes. Ensuite, ils annoncent une grande nouvelle : un sauveur vient au monde. Dans le refrain, ils chantent la gloire de Dieu. Enfin, la chanson demande aux bergers de sortir et de jouer de la musique avec les anges."
  },
  papa: {
    kd: [
      ["L’enfant s’inquiète, parce que le Père Noël va avoir froid.", 3, "Darum geht es in Strophe 2."],
      ["L’enfant a un petit soulier.", 0, "Eine Einzelheit aus dem Refrain."],
      ["Un enfant demande au Père Noël d’apporter des jouets et de ne pas l’oublier.", 2, "Das ist die Bitte im Refrain."],
      ["Il attend le matin avec impatience pour voir ses cadeaux.", 4, "Darum geht es in Strophe 3."],
      ["Les enfants sont à genoux.", 0, "Eine Einzelheit aus Strophe 1."],
      ["La nuit de Noël, tout est blanc et les enfants font une prière avant de dormir.", 1, "So beginnt das Lied (Strophe 1)."]
    ],
    plan: ["Strophe 1: Was passiert in der Weihnachtsnacht?", "Refrain: Worum bittet das Kind?", "Strophe 2: Worüber macht sich das Kind Sorgen?", "Strophe 3: Worauf wartet das Kind?"],
    cover: [["Thema: Kind und Weihnachtsmann", /enfant/], ["Weihnachtsnacht: Schnee, Gebet", /neige|\bprie|\bnuit\b|dormir/], ["Bitte: Spielzeug bringen, nicht vergessen", /jouet|joujou|oubli|penser a/], ["Sorge: Dem Weihnachtsmann ist kalt.", /froid|inquiet/], ["Das Kind wartet auf den Morgen.", /matin|attend|impatien|cadeau/]],
    model: "La chanson « Petit Papa Noël » parle d’un enfant qui attend ses cadeaux. D’abord, on voit des enfants qui prient avant d’aller au lit, pendant que la neige couvre le paysage. Dans le refrain, l’enfant demande au Père Noël de penser à lui et d’apporter beaucoup de jouets. Ensuite, il s’inquiète, parce qu’il fait très froid dehors. Enfin, il attend le matin avec impatience pour découvrir ses cadeaux."
  },
  ne: {
    kd: [
      ["Les gens admirent l’enfant, parce qu’il est beau et doux.", 3, "Darum geht es in Strophe 2."],
      ["On joue du hautbois et de la musette.", 0, "Eine Einzelheit aus dem Refrain. Wichtig ist nur: Es wird gefeiert."],
      ["L’enfant dort dans une étable, sur un peu de paille.", 4, "Darum geht es in Strophe 3."],
      ["Jésus vient au monde et tout le monde fait la fête.", 1, "Das ist die Botschaft im Refrain, mit dem das Lied beginnt."],
      ["Les prophètes parlent de cet enfant.", 0, "Eine Einzelheit aus Strophe 1."],
      ["Les gens attendent cette naissance depuis très longtemps.", 2, "Darum geht es in Strophe 1."]
    ],
    plan: ["Refrain: Was ist passiert? Wie reagieren die Menschen?", "Strophe 1: Wie lange warten die Menschen schon?", "Strophe 2: Wie ist das Kind?", "Strophe 3: Wo schläft das Kind?"],
    cover: [["Thema: Geburt Jesu", /naissance|jesus|vient au monde/], ["Die Menschen feiern mit Musik.", /chante|musique|fete|jouent?\b/], ["Sie warten schon sehr lange.", /attend|longtemps|depuis|mille/], ["Das Kind ist schön und sanft.", /\bbeau\b|\bdoux\b|charmant|admir|parfait/], ["Es schläft in einem Stall.", /etable|paille/]],
    model: "La chanson « Il est né, le divin Enfant » raconte la naissance de Jésus. Dans le refrain, on fait la fête : tout le monde chante et joue de la musique. D’abord, on apprend que les gens attendent cet enfant depuis des milliers d’années. Ensuite, la chanson décrit le bébé, qui est beau et doux. Enfin, on découvre qu’il est pauvre : il dort dans une étable, sur de la paille."
  },
  minuit: {
    kd: [
      ["Grâce à lui, les hommes sont libres et deviennent des frères.", 3, "Darum geht es in Strophe 2a."],
      ["Le peuple est à genoux.", 0, "Eine Einzelheit aus Strophe 1b."],
      ["À minuit, Jésus vient sur la terre pour sauver les hommes.", 1, "So beginnt das Lied (Strophe 1a)."],
      ["Le peuple doit se lever et chanter sa liberté.", 4, "So endet das Lied (Strophe 2b)."],
      ["Dans le refrain, on répète le mot « Noël ».", 0, "Das betrifft die Form, nicht den Inhalt."],
      ["Le monde entier est plein d’espoir.", 2, "Darum geht es in Strophe 1b."]
    ],
    plan: ["Strophe 1a: Wer kommt um Mitternacht? Wozu?", "Strophe 1b: Was fühlt die Welt?", "Strophe 2a: Was ändert sich für die Menschen?", "Strophe 2b: Was soll das Volk tun?"],
    cover: [["Thema: Geburt Jesu", /naissance|jesus|vient au monde/], ["Er kommt, um die Menschen zu retten.", /sauve|liber|delivr/], ["Die Welt hofft.", /espoir|esperance|espere/], ["Die Menschen werden frei und Brüder.", /\blibres?\b|\bfreres?\b|esclave|amour/], ["Das Volk soll aufstehen und singen.", /peuple|se lever|debout/]],
    model: "La chanson « Minuit, chrétiens » parle de la naissance de Jésus. D’abord, à minuit, il arrive parmi les hommes pour les sauver. Ensuite, le monde entier est plein d’espoir. Puis, la chanson explique ce qui change : les hommes sont libres, il n’y a plus d’esclaves et l’amour unit tout le monde. Enfin, elle demande au peuple de se lever et de chanter sa liberté."
  },
  boeuf: {
    kd: [
      ["Dans le refrain, beaucoup d’anges volent autour de l’enfant.", 2, "Darum geht es im Refrain."],
      ["L’âne est gris.", 0, "Die Farbe des Esels ist nur eine Einzelheit."],
      ["À la fin, l’enfant dort près des jeunes bergers.", 4, "Darum geht es in Strophe 3."],
      ["L’enfant Jésus dort dans une étable, à côté de deux animaux.", 1, "So beginnt das Lied (Strophe 1)."],
      ["Les bergers sont jolis.", 0, "Eine Einzelheit aus Strophe 3."],
      ["Il dort aussi dans les bras de sa mère, Marie.", 3, "Darum geht es in Strophe 2."]
    ],
    plan: ["Strophe 1: Wo schläft das Kind?", "Refrain: Wer ist noch da? Was machen sie?", "Strophe 2: Bei wem schläft das Kind?", "Strophe 3: Wer ist am Ende bei dem Kind?"],
    cover: [["Thema: das schlafende Kind (Jesus)", /\bdort\b|dormir|berceuse/], ["Ort: zwischen den Tieren im Stall", /animaux|etable/], ["Engel fliegen um das Kind.", /\banges?\b/], ["Es liegt in Marias Armen.", /marie|\bmere\b|\bbras\b/], ["Die Hirten sind da.", /berger|pastoureau/]],
    model: "La chanson « Entre le bœuf et l’âne gris » est une berceuse. Elle parle de l’enfant Jésus qui dort. D’abord, il est dans une étable, entre un bœuf et un âne. Dans le refrain, des milliers d’anges volent autour de lui. Ensuite, il dort dans les bras de sa mère, Marie. Enfin, on le voit au milieu de jeunes bergers. Toute la chanson invite l’enfant à dormir."
  },
};
