export type Topic = "jagers" | "boeren" | "egypte" | "algemeen";

export type Begrip = {
  id: string;
  term: string;
  definitie: string;
  tip: string;
  topic: Topic;
};

export type Jaartal = {
  id: string;
  jaar: string;
  sortKey: number;
  gebeurtenis: string;
  topic: Topic;
};

export type OorzaakGevolg = {
  id: string;
  oorzaak: string;
  gevolg: string;
  topic: Topic;
};

export type McQuestion = {
  id: string;
  topic: Topic;
  vraag: string;
  opties: string[];
  juist: number;
  uitleg: string;
  type: "begrip" | "jaartal" | "oorzaak" | "toepassing" | "bron";
};

export type FillBlank = {
  id: string;
  topic: Topic;
  tekst: string;
  blanks: { id: string; opties: [string, string]; juist: string }[];
  uitleg: string;
};

export type SortItem = {
  id: string;
  tekst: string;
  categorie: string;
};

export const topics: Record<
  Topic,
  { titel: string; kort: string; kleur: string }
> = {
  jagers: {
    titel: "1.1 Jagers en verzamelaars",
    kort: "Prehistorie, zwervend bestaan, cultuur",
    kleur: "#3d6b5a",
  },
  boeren: {
    titel: "1.2–1.3 De eerste boeren",
    kort: "Agrarische revolutie, economie, gevolgen",
    kleur: "#8a5a2b",
  },
  egypte: {
    titel: "1.4 Egypte en de Nijl",
    kort: "Irrigatie, specialisatie, sociale lagen",
    kleur: "#2f5f7a",
  },
  algemeen: {
    titel: "Alles door elkaar",
    kort: "Gemengde toetsvragen",
    kleur: "#4a3f35",
  },
};

export const begrippen: Begrip[] = [
  {
    id: "jagers-verzamelaars",
    term: "Jagers-verzamelaars",
    definitie:
      "Mensen die leven van de jacht, visserij en het verzamelen van eetbare planten, noten, wortels, bessen en paddenstoelen.",
    tip: "Denk aan Ötzi: boog, pijlen, leren kleding — geen landbouw.",
    topic: "jagers",
  },
  {
    id: "bestaansmiddelen",
    term: "Bestaansmiddelen",
    definitie:
      "De manier waarop mensen in hun levensonderhoud voorzien (bijv. jagen, vissen, verzamelen, landbouw).",
    tip: "Vraag je af: hoe kwamen ze aan eten?",
    topic: "jagers",
  },
  {
    id: "taakverdeling",
    term: "Taakverdeling",
    definitie:
      "De manier waarop werk in een groep is verdeeld, bijvoorbeeld tussen mannen en vrouwen of jong en oud.",
    tip: "Iedereen doet iets anders, maar dat zegt niets over status.",
    topic: "jagers",
  },
  {
    id: "sociale-verschillen",
    term: "Sociale verschillen",
    definitie:
      "Verschillen in aanzien, macht of bezit tussen mensen in een samenleving.",
    tip: "Pas als iemand mooiere wapens of meer respect heeft dan anderen.",
    topic: "jagers",
  },
  {
    id: "prehistorie",
    term: "Prehistorie",
    definitie:
      "De periode vóórdat mensen gingen schrijven. We kennen die tijd vooral via ongeschreven bronnen.",
    tip: "Geen teksten → prehistorie.",
    topic: "jagers",
  },
  {
    id: "historie",
    term: "Historie",
    definitie:
      "De periode vanaf het moment dat mensen teksten zijn gaan schrijven.",
    tip: "Schrijven = begin van de historie (in de zin van het boek).",
    topic: "jagers",
  },
  {
    id: "cultuur",
    term: "Cultuur",
    definitie:
      "Alles wat te maken heeft met de ideeën van mensen en de manier waarop ze die uitdrukken: gewoonten, regels, godsdienst, kunst en wetenschap.",
    tip: "Gedachten + hoe je die laat zien (liedje, wet, gebouw).",
    topic: "jagers",
  },
  {
    id: "ongeschreven-bronnen",
    term: "Ongeschreven bronnen",
    definitie:
      "Overblijfselen zonder tekst, zoals werktuigen, botten, aardewerk of rotsschilderingen.",
    tip: "Laten zien wat mensen deden, niet altijd wat ze dachten.",
    topic: "jagers",
  },
  {
    id: "steentijd",
    term: "Steentijd",
    definitie:
      "Het vroegste deel van de prehistorie, genoemd naar de stenen werktuigen die het best bewaard zijn gebleven.",
    tip: "Hout en leer rotten vaak weg; steen blijft.",
    topic: "jagers",
  },
  {
    id: "archeoloog",
    term: "Archeoloog",
    definitie:
      "Onderzoeker die het verleden bestudeert door in de grond te zoeken naar overblijfselen zoals botten, aardewerk en werktuigen.",
    tip: "Graaft naar sporen van vroeger.",
    topic: "jagers",
  },
  {
    id: "akkerbouw",
    term: "Akkerbouw",
    definitie:
      "Het verbouwen van gewassen, zoals granen en groenten, op akkers.",
    tip: "Zaaien en oogsten — niet vee.",
    topic: "boeren",
  },
  {
    id: "veeteelt",
    term: "Veeteelt",
    definitie:
      "Het houden en fokken van dieren voor melk, vlees, wol of arbeid.",
    tip: "Geiten, schapen, runderen, varkens.",
    topic: "boeren",
  },
  {
    id: "landbouw",
    term: "Landbouw",
    definitie: "De combinatie van akkerbouw en veeteelt.",
    tip: "Landbouw = akkerbouw + veeteelt.",
    topic: "boeren",
  },
  {
    id: "agrarische-revolutie",
    term: "Agrarische revolutie",
    definitie:
      "De overgang van jagen-verzamelen naar landbouw. Het ging langzaam, maar had enorme gevolgen voor de mensheid.",
    tip: "Niet één snelle omwenteling, wél een radicale verandering.",
    topic: "boeren",
  },
  {
    id: "economie",
    term: "Economie",
    definitie:
      "Alles wat te maken heeft met het levensonderhoud en de verdeling van de opbrengst van arbeid.",
    tip: "Bezitten, werken, voedsel verdelen — niet klimaat of grottekeningen.",
    topic: "boeren",
  },
  {
    id: "specialisatie",
    term: "Specialisatie",
    definitie:
      "Het proces waarbij niet iedereen boer hoeft te zijn; mensen kiezen andere beroepen zoals ambachtsman of handelaar.",
    tip: "Voedseloverschot maakt andere banen mogelijk.",
    topic: "egypte",
  },
  {
    id: "handel",
    term: "Handel",
    definitie:
      "Het ruilen of verkopen van producten of diensten, binnen Egypte of met andere gebieden.",
    tip: "Ivoor, hout, edelstenen kwamen vaak van buiten.",
    topic: "egypte",
  },
  {
    id: "stedelijke-gemeenschap",
    term: "Stedelijke gemeenschap",
    definitie:
      "Een stad waarin ambachtslieden, bestuurders, priesters, handelaren en boeren samenleven.",
    tip: "Denk aan Memphis en Thebe.",
    topic: "egypte",
  },
  {
    id: "irrigatielandbouw",
    term: "Irrigatielandbouw",
    definitie:
      "Landbouw waarbij mensen met dijken, kanalen en bassins water naar de akkers brengen en vasthouden.",
    tip: "Niet alleen wachten op de overstroming — water sturen.",
    topic: "egypte",
  },
  {
    id: "farao",
    term: "Farao",
    definitie:
      "De koning van Egypte: had de meeste macht, bezat veel land en werd met grote eer begraven.",
    tip: "Top van de sociale piramide; bouwde soms piramides.",
    topic: "egypte",
  },
  {
    id: "slavernij",
    term: "Slavernij",
    definitie:
      "Situatie waarin mensen eigendom zijn van anderen, vaak krijgsgevangenen, zonder zeggenschap over hun leven.",
    tip: "Laagste status in de Egyptische samenleving.",
    topic: "egypte",
  },
  {
    id: "sociale-lagen",
    term: "Sociale lagen",
    definitie:
      "Groepen in een samenleving met verschillende status, macht en rijkdom (bijv. farao, bestuurders, boeren, slaven).",
    tip: "Door landbezit, beroepen en bestuur ontstonden lagen.",
    topic: "egypte",
  },
  {
    id: "brons",
    term: "Brons",
    definitie:
      "Een legering van koper en tin, waarmee rond 3000 v.C. sterkere en complexere werktuigen mogelijk werden.",
    tip: "Koper + tin = brons.",
    topic: "egypte",
  },
  {
    id: "nijverheid",
    term: "Nijverheid",
    definitie:
      "Het maken van producten zoals gereedschap, kleding, meubels en sieraden door ambachtslieden.",
    tip: "Niet voedsel verbouwen, maar dingen maken.",
    topic: "egypte",
  },
];

export const jaartallen: Jaartal[] = [
  {
    id: "j1",
    jaar: "ca. 4 miljoen v.C.",
    sortKey: -4000000,
    gebeurtenis: "Eerste rechtop lopende aapmensen in Afrika",
    topic: "jagers",
  },
  {
    id: "j2",
    jaar: "ca. 1,8 miljoen v.C.",
    sortKey: -1800000,
    gebeurtenis: "Rechtop lopende mens; betere werktuigen",
    topic: "jagers",
  },
  {
    id: "j3",
    jaar: "ca. 400.000 v.C.",
    sortKey: -400000,
    gebeurtenis: "Neanderthalers verschijnen",
    topic: "jagers",
  },
  {
    id: "j4",
    jaar: "ca. 200.000 v.C.",
    sortKey: -200000,
    gebeurtenis: "Moderne mens ontstaat in Afrika",
    topic: "jagers",
  },
  {
    id: "j5",
    jaar: "ca. 40.000–35.000 v.C.",
    sortKey: -37500,
    gebeurtenis: "Neanderthalers sterven uit",
    topic: "jagers",
  },
  {
    id: "j6",
    jaar: "ca. 10.000 v.C.",
    sortKey: -10000,
    gebeurtenis: "Begin overgang naar landbouw in het Midden-Oosten (warmer klimaat)",
    topic: "boeren",
  },
  {
    id: "j7",
    jaar: "ca. 9000 v.C.",
    sortKey: -9000,
    gebeurtenis: "Akkerbouw: groepen verbouwen bewust granen en groenten",
    topic: "boeren",
  },
  {
    id: "j8",
    jaar: "ca. 7000–6000 v.C.",
    sortKey: -6500,
    gebeurtenis: "Çatalhöyük: dichte nederzetting zonder straten",
    topic: "boeren",
  },
  {
    id: "j9",
    jaar: "ca. 7000 v.C.",
    sortKey: -7000,
    gebeurtenis: "Jericho telt ongeveer 2000 inwoners",
    topic: "boeren",
  },
  {
    id: "j10",
    jaar: "ca. 4000 v.C.",
    sortKey: -4000,
    gebeurtenis: "Overgang naar landbouw langs de Nijl in Egypte",
    topic: "egypte",
  },
  {
    id: "j11",
    jaar: "ca. 3000 v.C.",
    sortKey: -3000,
    gebeurtenis: "Overgang van steen naar brons (koper + tin)",
    topic: "egypte",
  },
  {
    id: "j12",
    jaar: "ca. 2000 v.C.",
    sortKey: -2000,
    gebeurtenis: "Houten model van Egyptische werkplaats (bron)",
    topic: "egypte",
  },
  {
    id: "j13",
    jaar: "ca. 1450 v.C.",
    sortKey: -1450,
    gebeurtenis: "Ketting uit graf van hoge bestuurder (rijkdom/status)",
    topic: "egypte",
  },
  {
    id: "j14",
    jaar: "ca. 1300 v.C.",
    sortKey: -1300,
    gebeurtenis: "Grafschildering van Sennedjam en Iineferti (taakverdeling)",
    topic: "egypte",
  },
  {
    id: "j15",
    jaar: "1991 n.C.",
    sortKey: 1991,
    gebeurtenis: "Ontdekking van Ötzi in de Alpen",
    topic: "jagers",
  },
];

export const oorzakenGevolgen: OorzaakGevolg[] = [
  {
    id: "og1",
    oorzaak: "Uitvinding van de landbouw",
    gevolg: "Mensen gaan wonen op vaste plaatsen",
    topic: "boeren",
  },
  {
    id: "og2",
    oorzaak: "Mens en dier onder één dak",
    gevolg: "Er zijn meer ziektes",
    topic: "boeren",
  },
  {
    id: "og3",
    oorzaak: "Grotere groepen / dorpen",
    gevolg: "Er is behoefte aan leiders",
    topic: "boeren",
  },
  {
    id: "og4",
    oorzaak: "Sociale verschillen ontstaan",
    gevolg: "Behoefte aan dure spullen om status te tonen",
    topic: "boeren",
  },
  {
    id: "og5",
    oorzaak: "Warmer klimaat in het Midden-Oosten",
    gevolg: "Meer eetbare planten → mensen blijven langer op één plek",
    topic: "boeren",
  },
  {
    id: "og6",
    oorzaak: "Bevolkingsgroei door meer voedsel",
    gevolg: "Landbouw wordt noodzakelijk (fase 3)",
    topic: "boeren",
  },
  {
    id: "og7",
    oorzaak: "Irrigatie zorgt voor voedseloverschot",
    gevolg: "Specialisatie: niet iedereen hoeft boer te zijn",
    topic: "egypte",
  },
  {
    id: "og8",
    oorzaak: "Specialisatie van ambachtslieden",
    gevolg: "Handel ontstaat (ruil van producten/diensten)",
    topic: "egypte",
  },
  {
    id: "og9",
    oorzaak: "Handel en specialisatie groeien",
    gevolg: "Dorpen groeien uit tot steden (Memphis, Thebe)",
    topic: "egypte",
  },
  {
    id: "og10",
    oorzaak: "Bezitten van land, vee en bestuur",
    gevolg: "Grote verschillen in rijkdom en macht (sociale lagen)",
    topic: "egypte",
  },
  {
    id: "og11",
    oorzaak: "Voedsel raakt op in een gebied",
    gevolg: "Jagers-verzamelaars trekken verder",
    topic: "jagers",
  },
  {
    id: "og12",
    oorzaak: "Kleine groepen (25–40) jagers-verzamelaars",
    gevolg: "Bijna geen sociale verschillen; beslissingen min of meer gelijk",
    topic: "jagers",
  },
  {
    id: "og13",
    oorzaak: "Jaarlijkse overstroming van de Nijl",
    gevolg: "Vruchtbaar slib op de oevers → goede oogsten",
    topic: "egypte",
  },
  {
    id: "og14",
    oorzaak: "Geen geschreven bronnen in de prehistorie",
    gevolg: "We weten weinig over gedachten, taal en gevoelens",
    topic: "jagers",
  },
];

export const mcQuestions: McQuestion[] = [
  {
    id: "mc1",
    topic: "jagers",
    type: "begrip",
    vraag: "Wat is het verschil tussen prehistorie en historie?",
    opties: [
      "In de prehistorie gebruikten mensen alleen steen; in de historie metaal.",
      "In de prehistorie kon niemand lezen en schrijven; in de historie konden (sommige) mensen dat wel.",
      "Prehistorie speelde zich alleen in Afrika af; historie overal.",
      "Er is geen verschil; de woorden betekenen hetzelfde.",
    ],
    juist: 1,
    uitleg:
      "Prehistorie = vóór het schrift. Historie begint wanneer mensen teksten schrijven.",
  },
  {
    id: "mc2",
    topic: "jagers",
    type: "begrip",
    vraag: "Wat is volgens het boek het verschil tussen ‘historie’ en ‘geschiedenis’?",
    opties: [
      "Historie begint later dan geschiedenis.",
      "Historie begint eerder dan geschiedenis.",
      "Er is geen verschil.",
      "Dat valt niet te zeggen.",
    ],
    juist: 2,
    uitleg:
      "In het dagelijks taalgebruik en in deze toetsstof betekenen ze hetzelfde; het boek maakt geen inhoudelijk verschil.",
  },
  {
    id: "mc3",
    topic: "jagers",
    type: "toepassing",
    vraag:
      "Welke van deze dingen horen bij ‘cultuur’? (Denk aan de definitie uit het boek.)",
    opties: [
      "Het lied van een merel én wat er gebeurt als je griep krijgt.",
      "Het idee dat je niet mag stelen, een liedje, een jasontwerp en de Eiffeltoren.",
      "Alleen religie en kunst, niets anders.",
      "Alleen wat archeologen opgraven.",
    ],
    juist: 1,
    uitleg:
      "Cultuur = ideeën + manieren om die uit te drukken. Natuurlijke dingen (merel, griep) horen er niet bij.",
  },
  {
    id: "mc4",
    topic: "jagers",
    type: "toepassing",
    vraag:
      "‘De mannen trekken ten oorlog.’ Is dit taakverdeling of een sociaal verschil?",
    opties: [
      "Sociaal verschil — oorlog geeft status.",
      "Taakverdeling — een groep doet een bepaalde taak.",
      "Geen van beide.",
      "Allebei even sterk.",
    ],
    juist: 1,
    uitleg:
      "Een groep die een bepaalde taak doet = taakverdeling. Pas bij meer respect/rijkdom spreek je van sociale verschillen.",
  },
  {
    id: "mc5",
    topic: "jagers",
    type: "toepassing",
    vraag:
      "‘De zonen van één vrouw krijgen meer respect dan anderen.’ Wat is dit?",
    opties: [
      "Taakverdeling",
      "Sociaal verschil",
      "Bestaansmiddel",
      "Cultuur, maar geen van beide",
    ],
    juist: 1,
    uitleg: "Meer respect = verschil in aanzien = sociaal verschil.",
  },
  {
    id: "mc6",
    topic: "jagers",
    type: "begrip",
    vraag: "Waarom bouwden jagers-verzamelaars meestal geen vaste huizen?",
    opties: [
      "Ze konden nog geen muren maken.",
      "Ze trokken rond achter voedsel aan; vaste huizen waren onhandig.",
      "Er was geen hout.",
      "Ze woonden liever bij dieren.",
    ],
    juist: 1,
    uitleg:
      "Ze leefden een zwervend bestaan: als voedsel op was, moesten ze verder. Tenten waren makkelijk mee te nemen.",
  },
  {
    id: "mc7",
    topic: "jagers",
    type: "begrip",
    vraag: "Hoe groot waren groepen jagers-verzamelaars ongeveer?",
    opties: ["5–10", "25–40", "200–300", "Duizenden, zoals in steden"],
    juist: 1,
    uitleg:
      "Kleine groepen van 25 tot 40 mensen — groter zou te veel voedsel vragen in één gebied.",
  },
  {
    id: "mc8",
    topic: "jagers",
    type: "bron",
    vraag:
      "Waarom vinden archeologen bijna nooit touw van gras uit de prehistorie, maar soms wel vuurstenen?",
    opties: [
      "Gras bestond nog niet.",
      "Organisch materiaal rot meestal weg; steen blijft bewaard.",
      "Mensen maakten geen touw.",
      "Vuursteen was duurder en werd dus bewaard.",
    ],
    juist: 1,
    uitleg:
      "Hout, riet, leer en gras rotten weg, tenzij ze in ijs of veen bewaard blijven (zoals bij Ötzi).",
  },
  {
    id: "mc9",
    topic: "jagers",
    type: "jaartal",
    vraag: "Wanneer ontstond de moderne mens ongeveer?",
    opties: [
      "4 miljoen v.C.",
      "400.000 v.C.",
      "200.000 v.C.",
      "10.000 v.C.",
    ],
    juist: 2,
    uitleg: "De moderne mens ontstond circa 200.000 v.C. in Afrika.",
  },
  {
    id: "mc10",
    topic: "jagers",
    type: "toepassing",
    vraag:
      "Waarom is het moeilijk te weten wat prehistorische mensen dachten toen ze boer werden?",
    opties: [
      "Ze hadden kleinere hersenen en verwarde gedachten.",
      "De overgang duurde duizenden jaren in kleine stapjes én er zijn geen geschreven bronnen.",
      "Taal bestond pas na de agrarische revolutie.",
      "Er is helemaal niets bewaard gebleven van jagers-verzamelaars.",
    ],
    juist: 1,
    uitleg:
      "Juist zijn: langzame, onbewuste overgang + geen geschreven bronnen. Hersenen/taal-claims kloppen niet.",
  },
  {
    id: "mc11",
    topic: "boeren",
    type: "begrip",
    vraag: "Wat is landbouw?",
    opties: [
      "Alleen akkerbouw",
      "Alleen veeteelt",
      "Akkerbouw + veeteelt",
      "Handel in voedsel",
    ],
    juist: 2,
    uitleg: "Landbouw = akkerbouw én veeteelt samen.",
  },
  {
    id: "mc12",
    topic: "boeren",
    type: "begrip",
    vraag: "Waarom noemen archeologen de overgang naar landbouw een ‘revolutie’?",
    opties: [
      "Omdat het in één jaar gebeurde.",
      "Omdat er oorlogen bij kwamen kijken.",
      "Omdat het (voor die tijd) relatief snel ging en enorme gevolgen had.",
      "Omdat koningen het bevolen.",
    ],
    juist: 2,
    uitleg:
      "Het duurde duizenden jaren, maar was tóch een snelle, ingrijpende verandering op de lange termijn.",
  },
  {
    id: "mc13",
    topic: "boeren",
    type: "oorzaak",
    vraag: "Waar begonnen mensen als eerste met landbouw?",
    opties: ["Egypte", "China", "Midden-Oosten", "Europa"],
    juist: 2,
    uitleg:
      "In het Midden-Oosten (rond 10.000–9000 v.C.), door wild graan/bonen en dieren die te temmen waren.",
  },
  {
    id: "mc14",
    topic: "boeren",
    type: "oorzaak",
    vraag: "Welke oorzaken hoorden bij de agrarische revolutie?",
    opties: [
      "Alleen betere kennis van de natuur.",
      "Klimaatverandering, bevolkingsgroei en kennis van planten/dieren.",
      "Alleen de uitvinding van het wiel.",
      "Het verdwijnen van alle wilde dieren.",
    ],
    juist: 1,
    uitleg:
      "Warmer klimaat → meer voedsel → sedentair; later experimenteren; daarna noodzaak door groei.",
  },
  {
    id: "mc15",
    topic: "boeren",
    type: "toepassing",
    vraag: "Welke zinnen horen bij ‘economie’?",
    opties: [
      "Klimaat en grottekeningen.",
      "Meer bezit dan anderen + keuze om geen boer te worden.",
      "Alleen leiderschap in de groep.",
      "Alleen godsdienst.",
    ],
    juist: 1,
    uitleg:
      "Economie = levensonderhoud en verdeling van arbeid/opbrengst — bezit en beroepskeuze horen daarbij.",
  },
  {
    id: "mc16",
    topic: "boeren",
    type: "toepassing",
    vraag: "Noem een nadeel van de komst van de landbouw.",
    opties: [
      "Mensen hadden een gevarieerder dieet.",
      "Minder ziektes door dieren.",
      "Zwaarder werk, meer ziektes, risico op hongersnood bij mislukte oogst.",
      "Mensen konden niet meer in dorpen wonen.",
    ],
    juist: 2,
    uitleg:
      "Landbouw bracht ook nadelen: zwaarder werk, ziektes (dicht bij vee), eenzijdiger dieet, hongersnood.",
  },
  {
    id: "mc17",
    topic: "boeren",
    type: "jaartal",
    vraag: "Wat zie je in Çatalhöyük (ca. 7000–6000 v.C.)?",
    opties: [
      "Losse tenten van jagers.",
      "Dichte lemen huizen zonder straten; leven deels op daken.",
      "Piramides langs de Nijl.",
      "Alleen grotten.",
    ],
    juist: 1,
    uitleg:
      "Çatalhöyük toont vaste nederzetting en een grote verandering in de prehistorie.",
  },
  {
    id: "mc18",
    topic: "boeren",
    type: "oorzaak",
    vraag:
      "Koppeling: ‘Mens en dier onder één dak’ hoort bij welk gevolg?",
    opties: [
      "Behoefte aan leiders",
      "Meer ziektes",
      "Vaste woonplaatsen",
      "Behoefte aan dure spullen",
    ],
    juist: 1,
    uitleg: "Dicht bij vee leven → meer ziektes.",
  },
  {
    id: "mc19",
    topic: "egypte",
    type: "begrip",
    vraag: "Wat is irrigatielandbouw?",
    opties: [
      "Alleen wachten tot de Nijl overstroomt en dan zaaien.",
      "Met dijken, kanalen en bassins water naar akkers brengen en vasthouden.",
      "Landbouw zonder water.",
      "Alleen vissen in de Nijl.",
    ],
    juist: 1,
    uitleg:
      "Egyptenaren stuurden en bewaarden water actief, ook verder van de rivier.",
  },
  {
    id: "mc20",
    topic: "egypte",
    type: "oorzaak",
    vraag: "Welke kant stroomt de Nijl op?",
    opties: [
      "Van noord naar zuid (van zee naar bergen).",
      "Van zuid naar noord (van bergen/Afrika naar de Middellandse Zee).",
      "Van oost naar west.",
      "De Nijl stroomt niet; het is een meer.",
    ],
    juist: 1,
    uitleg:
      "Een rivier stroomt van hoog naar zee. De Nijl stroomt van Centraal-Afrika/zuiden naar de Middellandse Zee in het noorden.",
  },
  {
    id: "mc21",
    topic: "egypte",
    type: "toepassing",
    vraag:
      "Waarom bouwden Egyptische boeren hun huizen naast het groene gebied, niet erop?",
    opties: [
      "Het groene gebied was heilig.",
      "Het groene land was akkerland (en overstroomde); huizen op hoger/droger land bleven veilig.",
      "Er mocht niemand in het groen wonen van de farao.",
      "Steen was alleen naast het groen te vinden.",
    ],
    juist: 1,
    uitleg:
      "Vruchtbaar groen = voedselproductie + jaarlijkse overstroming. Wonen ernaast spaarde akkers en hield voeten droog.",
  },
  {
    id: "mc22",
    topic: "egypte",
    type: "begrip",
    vraag: "Wat is specialisatie?",
    opties: [
      "Iedereen verbouwt zijn eigen voedsel.",
      "Niet iedereen hoeft boer te zijn; mensen kiezen andere beroepen.",
      "Alleen de farao mag werken.",
      "Het temmen van dieren.",
    ],
    juist: 1,
    uitleg: "Voedseloverschot → ruimte voor nijverheid, handel, bestuur.",
  },
  {
    id: "mc23",
    topic: "egypte",
    type: "jaartal",
    vraag: "Rond wanneer gingen Egyptenaren over van steen naar brons?",
    opties: ["9000 v.C.", "4000 v.C.", "3000 v.C.", "1300 v.C."],
    juist: 2,
    uitleg: "Rond 3000 v.C.: brons = koper + tin.",
  },
  {
    id: "mc24",
    topic: "egypte",
    type: "begrip",
    vraag: "Zet de sociale lagen van laag naar hoog (status).",
    opties: [
      "Farao → boeren → slaven → bestuurders",
      "Slaven → boeren/ambachtslieden → schrijvers/bestuurders/priesters → farao",
      "Boeren → farao → slaven → priesters",
      "Iedereen was gelijk in Egypte",
    ],
    juist: 1,
    uitleg:
      "Slaven onderaan; boeren/eenvoudige ambachtslieden; dan hoogopgeleiden/bestuurders/priesters; farao bovenaan.",
  },
  {
    id: "mc25",
    topic: "egypte",
    type: "toepassing",
    vraag:
      "Thebe en Memphis: niet alle inwoners verbouwden hun eigen voedsel. Wat volgt daaruit?",
    opties: [
      "Niemand was afhankelijk van boeren; boeren produceerden minder dan jagers.",
      "Een aantal inwoners was afhankelijk van boeren; boeren produceerden meer voedsel dan jagers-verzamelaars.",
      "Alle inwoners waren jagers.",
      "Er was geen handel.",
    ],
    juist: 1,
    uitleg:
      "Specialisatie betekent: sommigen eten van andermans oogst. Boeren leverden een overschot.",
  },
  {
    id: "mc26",
    topic: "egypte",
    type: "bron",
    vraag:
      "Op één afbeelding doet een man iets anders dan een vrouw. Is dat automatisch taakverdeling?",
    opties: [
      "Ja, altijd — verschil in activiteit = taakverdeling.",
      "Nee, niet zeker: je weet van één plaatje niet of mannen én vrouwen structureel andere taken hadden.",
      "Nee, want beiden doen landbouw, dus het kan nooit taakverdeling zijn.",
      "Ja, want in Egypte was alles taakverdeling.",
    ],
    juist: 1,
    uitleg:
      "Taakverdeling betekent dat groepen structureel andere taken doen. Eén bron is daarvoor te weinig bewijs.",
  },
  {
    id: "mc27",
    topic: "egypte",
    type: "begrip",
    vraag: "Wat bracht de Nijl tijdens de jaarlijkse overstroming mee?",
    opties: [
      "Zout dat de grond onbruikbaar maakte",
      "Vruchtbaar slib op de oevers",
      "Alleen vis, geen slib",
      "IJs voor bewaring",
    ],
    juist: 1,
    uitleg: "Slib maakte de oevers vruchtbaar — daarom was Egypte een ‘geschenk van de Nijl’.",
  },
  {
    id: "mc28",
    topic: "egypte",
    type: "toepassing",
    vraag: "Welke rechten hadden Egyptische vrouwen volgens het boek?",
    opties: [
      "Geen rechten; ze mochten niets bezitten.",
      "Ze konden wel bezit hebben en voor de rechter gelijk behandeld worden, maar werden zelden hoge bestuurder.",
      "Ze werden allemaal farao.",
      "Ze deden precies hetzelfde als mannen in bestuur.",
    ],
    juist: 1,
    uitleg:
      "Meer rechten dan in veel andere samenlevingen toen, maar dagelijks vooral huishouden/kinderen; geen hoge bestuursfuncties.",
  },
  {
    id: "mc29",
    topic: "boeren",
    type: "oorzaak",
    vraag:
      "Uitvinding van de landbouw → … ?",
    opties: [
      "Meer ziektes",
      "Wonen op vaste plaatsen",
      "Behoefte aan dure spullen",
      "Behoefte aan leiders",
    ],
    juist: 1,
    uitleg: "Landbouw vraagt om bij de akkers te blijven → vaste woonplaatsen.",
  },
  {
    id: "mc30",
    topic: "algemeen",
    type: "toepassing",
    vraag: "Welke volgorde klopt chronologisch?",
    opties: [
      "Brons → moderne mens → landbouw Midden-Oosten → Ötzi ontdekt",
      "Moderne mens → landbouw Midden-Oosten → brons → Ötzi ontdekt (1991)",
      "Landbouw → moderne mens → prehistorie → historie",
      "Egypte 4000 v.C. → Çatalhöyük → Neanderthalers",
    ],
    juist: 1,
    uitleg:
      "200.000 v.C. moderne mens → ~10.000/9000 landbouw → ~3000 brons → 1991 Ötzi gevonden.",
  },
];

export const fillBlanks: FillBlank[] = [
  {
    id: "fb1",
    topic: "jagers",
    tekst:
      "Neanderthalers stierven ongeveer 35.000–40.000 jaar geleden uit. Zij hebben de moderne mens {a} ontmoet. Zij leefden van {b}. Naast moderne mensen en Neanderthalers hebben er {c} andere mensensoorten bestaan.",
    blanks: [
      { id: "a", opties: ["wel", "geen"], juist: "wel" },
      {
        id: "b",
        opties: ["de jacht", "de landbouw"],
        juist: "de jacht",
      },
      { id: "c", opties: ["ooit nog", "nooit"], juist: "ooit nog" },
    ],
    uitleg:
      "Neanderthalers en moderne mensen overlapten; Neanderthalers jaagden; er zijn meer mensensoorten geweest.",
  },
  {
    id: "fb2",
    topic: "boeren",
    tekst:
      "In het Midden-Oosten groeiden vanzelf {a}. Mensen gingen later granen en {b} verbouwen. Dieren die zich lieten temmen waren onder andere {c}.",
    blanks: [
      {
        id: "a",
        opties: ["wilde eetbare planten", "rivieren van metaal"],
        juist: "wilde eetbare planten",
      },
      {
        id: "b",
        opties: ["bonen", "alleen fruit"],
        juist: "bonen",
      },
      {
        id: "c",
        opties: ["geiten/schapen/runderen/varkens", "alleen wilde leeuwen"],
        juist: "geiten/schapen/runderen/varkens",
      },
    ],
    uitleg:
      "Het Midden-Oosten had de juiste wilde planten én dieren voor domesticatie.",
  },
  {
    id: "fb3",
    topic: "egypte",
    tekst:
      "In Thebe en Memphis verbouwden {a} inwoners hun eigen voedsel. {b} was dus afhankelijk van de boeren. Egyptische boeren zorgden voor {c} voedsel dan jagers-verzamelaars.",
    blanks: [
      { id: "a", opties: ["Niet alle", "Alle"], juist: "Niet alle" },
      {
        id: "b",
        opties: ["Een aantal inwoners", "Niemand"],
        juist: "Een aantal inwoners",
      },
      { id: "c", opties: ["meer", "minder"], juist: "meer" },
    ],
    uitleg:
      "Specialisatie → niet iedereen boer → afhankelijkheid → overschot mogelijk.",
  },
  {
    id: "fb4",
    topic: "boeren",
    tekst:
      "Landbouw is {a}. De overgang ernaartoe heet de {b}, omdat die verandering grote gevolgen had.",
    blanks: [
      {
        id: "a",
        opties: ["akkerbouw + veeteelt", "alleen jacht"],
        juist: "akkerbouw + veeteelt",
      },
      {
        id: "b",
        opties: ["agrarische revolutie", "industriële revolutie"],
        juist: "agrarische revolutie",
      },
    ],
    uitleg: "Kernbegrippen uit paragraaf 2 — stamp ze letterlijk.",
  },
  {
    id: "fb5",
    topic: "egypte",
    tekst:
      "Brons is een legering van {a} en {b}. Rond {c} v.C. gingen mensen dit gebruiken.",
    blanks: [
      { id: "a", opties: ["koper", "ijzer"], juist: "koper" },
      { id: "b", opties: ["tin", "goud"], juist: "tin" },
      { id: "c", opties: ["3000", "9000"], juist: "3000" },
    ],
    uitleg: "Koper + tin = brons, rond 3000 v.C.",
  },
];

export const socialeLagenEgypte: { id: string; laag: string; rang: number; uitleg: string }[] =
  [
    {
      id: "sl1",
      laag: "Slaven (vaak krijgsgevangenen)",
      rang: 1,
      uitleg: "Laagste status; eigendom van anderen.",
    },
    {
      id: "sl2",
      laag: "Boeren en eenvoudige ambachtslieden",
      rang: 2,
      uitleg: "Grootste groep, weinig status.",
    },
    {
      id: "sl3",
      laag: "Schrijvers en bouwmeesters",
      rang: 3,
      uitleg: "Meer respect door opleiding/vakmanschap.",
    },
    {
      id: "sl4",
      laag: "Belangrijke bestuurders en priesters",
      rang: 4,
      uitleg: "Veel macht en aanzien.",
    },
    {
      id: "sl5",
      laag: "Farao",
      rang: 5,
      uitleg: "Meeste macht; veel land; soms piramides.",
    },
  ];

export const taakOfSociaal: SortItem[] = [
  {
    id: "ts1",
    tekst: "De mannen trekken ten oorlog tegen de vijand.",
    categorie: "taakverdeling",
  },
  {
    id: "ts2",
    tekst:
      "De zonen van één vrouw uit de groep krijgen meer respect dan de andere groepsleden.",
    categorie: "sociaal verschil",
  },
  {
    id: "ts3",
    tekst: "De oudere vrouwen trekken eropuit om wortels te zoeken.",
    categorie: "taakverdeling",
  },
  {
    id: "ts4",
    tekst: "Eén man maakt alle visnetten voor de groep.",
    categorie: "taakverdeling",
  },
  {
    id: "ts5",
    tekst: "Eén man heeft veel mooiere wapens dan de andere mannen.",
    categorie: "sociaal verschil",
  },
];

export const voordelenNadelenLandbouw = {
  voordelen: [
    "Meer voedsel → bevolkingsgroei",
    "Vaste woonplaatsen / dorpen",
    "Overschot mogelijk → specialisatie later",
    "Bezittingen opbouwen",
  ],
  nadelen: [
    "Zwaarder en tijdrovender werk",
    "Meer ziektes (dicht bij vee)",
    "Eenzijdiger dieet",
    "Hongersnood als oogst mislukt",
  ],
};

export const nijlSeizoenen = [
  {
    id: "ns1",
    naam: "Overstromingstijd",
    beschrijving: "Nijl treedt buiten oevers; land onder water; slib wordt afgezet.",
  },
  {
    id: "ns2",
    naam: "Zaaitijd",
    beschrijving: "Water zakt; natte, vruchtbare grond; boeren zaaien.",
  },
  {
    id: "ns3",
    naam: "Oogsttijd",
    beschrijving: "Gewassen groeien en worden geoogst; kanalen houden water vast.",
  },
];

export const modules = [
  {
    id: "flashcards",
    titel: "Begrippen-flitskaarten",
    beschrijving: "Term ↔ definitie. Oefen tot je ze droomt.",
    icon: "cards",
    focus: "Begrippen",
  },
  {
    id: "match-begrippen",
    titel: "Begrippen koppelen",
    beschrijving: "Sleep of tik de juiste definitie bij elke term.",
    icon: "link",
    focus: "Begrippen",
  },
  {
    id: "mc-begrippen",
    titel: "Meerkeuze: begrippen",
    beschrijving: "Definitie → begrip en omgekeerd.",
    icon: "quiz",
    focus: "Begrippen",
  },
  {
    id: "jaartallen-lijn",
    titel: "Tijdlijn zetten",
    beschrijving: "Zet gebeurtenissen in de juiste volgorde.",
    icon: "timeline",
    focus: "Jaartallen",
  },
  {
    id: "mc-jaartallen",
    titel: "Meerkeuze: jaartallen",
    beschrijving: "Welk jaar hoort bij welke gebeurtenis?",
    icon: "quiz",
    focus: "Jaartallen",
  },
  {
    id: "oorzaak-gevolg",
    titel: "Oorzaken & gevolgen",
    beschrijving: "Koppel zoals op het schema van de docent.",
    icon: "cause",
    focus: "Oorzaken-gevolgen",
  },
  {
    id: "invullen",
    titel: "Teksten kloppend maken",
    beschrijving: "Kies het juiste woord — net als in het boek.",
    icon: "blank",
    focus: "Toepassing",
  },
  {
    id: "taak-sociaal",
    titel: "Taakverdeling of sociaal verschil?",
    beschrijving: "Een klassieker op toetsen — train het verschil.",
    icon: "sort",
    focus: "Begrippen",
  },
  {
    id: "sociale-lagen",
    titel: "Egyptische sociale piramide",
    beschrijving: "Zet de lagen van laag naar hoog.",
    icon: "pyramid",
    focus: "Egypte",
  },
  {
    id: "nijl",
    titel: "Nijl & seizoenen",
    beschrijving: "Overstroming, zaaien, oogsten — en irrigatie.",
    icon: "nile",
    focus: "Egypte",
  },
  {
    id: "voor-nadeel",
    titel: "Landbouw: voor- en nadelen",
    beschrijving: "Sorteer uitspraken in de juiste kolom.",
    icon: "balance",
    focus: "Oorzaken-gevolgen",
  },
  {
    id: "toets",
    titel: "Toetsmodus (gemengd)",
    beschrijving: "15 gemengde vragen — alsof het 2 december is.",
    icon: "exam",
    focus: "Alles",
  },
  {
    id: "jagers-pakket",
    titel: "Paragraafpakket: jagers",
    beschrijving: "Alles over 1.1 in één ronde.",
    icon: "pack",
    focus: "1.1",
  },
  {
    id: "boeren-pakket",
    titel: "Paragraafpakket: boeren",
    beschrijving: "Agrarische revolutie tot in de puntjes.",
    icon: "pack",
    focus: "1.2–1.3",
  },
  {
    id: "egypte-pakket",
    titel: "Paragraafpakket: Egypte",
    beschrijving: "Nijl, specialisatie, farao, lagen.",
    icon: "pack",
    focus: "1.4",
  },
] as const;

export type ModuleId = (typeof modules)[number]["id"];

export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function pick<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}
