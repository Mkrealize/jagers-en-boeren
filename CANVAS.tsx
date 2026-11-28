import {
  Button,
  Callout,
  Card,
  CardBody,
  CardHeader,
  Divider,
  Grid,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Text,
  useCanvasState,
  useHostTheme,
  useMemo,
  useState,
} from "cursor/canvas";

type Topic = "jagers" | "boeren" | "egypte";
type Mode =
  | "home"
  | "flash"
  | "match"
  | "mc"
  | "years"
  | "cause"
  | "task"
  | "pyramid"
  | "fill"
  | "nile"
  | "pros"
  | "exam"
  | "list"
  | "timeline";

type Begrip = { id: string; term: string; def: string; tip: string; topic: Topic };
type Year = { id: string; jaar: string; sort: number; event: string };
type Pair = { id: string; a: string; b: string };
type Mc = { id: string; q: string; opts: string[]; correct: number; why: string; topic: Topic };

const BEG: Begrip[] = [
  { id: "jv", term: "Jagers-verzamelaars", def: "Mensen die leven van jacht, visserij en verzamelen van eetbare planten.", tip: "Denk aan Otzi: boog, leer, geen landbouw.", topic: "jagers" },
  { id: "bm", term: "Bestaansmiddelen", def: "De manier waarop mensen in hun levensonderhoud voorzien.", tip: "Hoe kwamen ze aan eten?", topic: "jagers" },
  { id: "tv", term: "Taakverdeling", def: "Verdeling van werk in een groep (man/vrouw, jong/oud).", tip: "Anders werk is niet per se andere status.", topic: "jagers" },
  { id: "sv", term: "Sociale verschillen", def: "Verschillen in aanzien, macht of bezit.", tip: "Mooiere wapens / meer respect.", topic: "jagers" },
  { id: "pre", term: "Prehistorie", def: "Periode voor het schrift; vooral ongeschreven bronnen.", tip: "Geen teksten = prehistorie.", topic: "jagers" },
  { id: "his", term: "Historie", def: "Periode vanaf het moment dat mensen teksten schrijven.", tip: "Schrijven = begin historie.", topic: "jagers" },
  { id: "cul", term: "Cultuur", def: "Ideeën van mensen en hoe ze die uitdrukken (gewoonten, kunst, religie, wetenschap).", tip: "Merel/griep is geen cultuur.", topic: "jagers" },
  { id: "ob", term: "Ongeschreven bronnen", def: "Werktuigen, botten, aardewerk, rotsschilderingen e.d.", tip: "Laten zien wat mensen deden, niet altijd dachten.", topic: "jagers" },
  { id: "st", term: "Steentijd", def: "Vroegste prehistorie; genoemd naar stenen werktuigen die bewaard bleven.", tip: "Hout/leer rotten vaak weg.", topic: "jagers" },
  { id: "ar", term: "Archeoloog", def: "Onderzoekt het verleden via overblijfselen in de grond.", tip: "Graaft naar sporen.", topic: "jagers" },
  { id: "ak", term: "Akkerbouw", def: "Verbouwen van gewassen op akkers.", tip: "Zaaien/oogsten — niet vee.", topic: "boeren" },
  { id: "ve", term: "Veeteelt", def: "Houden/fokken van dieren voor melk, vlees, wol of arbeid.", tip: "Geiten, schapen, runderen, varkens.", topic: "boeren" },
  { id: "la", term: "Landbouw", def: "Akkerbouw + veeteelt.", tip: "Beide samen.", topic: "boeren" },
  { id: "agr", term: "Agrarische revolutie", def: "Overgang van jagen-verzamelen naar landbouw; langzaam maar met enorme gevolgen.", tip: "Niet een jaar, wel radical.", topic: "boeren" },
  { id: "eco", term: "Economie", def: "Alles over levensonderhoud en verdeling van arbeidsopbrengst.", tip: "Bezit/werk — niet klimaat.", topic: "boeren" },
  { id: "sp", term: "Specialisatie", def: "Niet iedereen boer; mensen kiezen andere beroepen.", tip: "Door voedseloverschot.", topic: "egypte" },
  { id: "ha", term: "Handel", def: "Ruilen/verkopen van producten of diensten.", tip: "Ivoor, hout, edelstenen.", topic: "egypte" },
  { id: "sg", term: "Stedelijke gemeenschap", def: "Stad met ambachtslieden, bestuurders, priesters, handelaren en boeren.", tip: "Memphis, Thebe.", topic: "egypte" },
  { id: "ir", term: "Irrigatielandbouw", def: "Landbouw met dijken, kanalen en bassins om water te sturen.", tip: "Actief water beheren.", topic: "egypte" },
  { id: "fa", term: "Farao", def: "Koning van Egypte met de meeste macht en veel land.", tip: "Top van de piramide.", topic: "egypte" },
  { id: "sl", term: "Slavernij", def: "Mensen als eigendom van anderen, vaak krijgsgevangenen.", tip: "Laagste status.", topic: "egypte" },
  { id: "sla", term: "Sociale lagen", def: "Groepen met verschillende status, macht en rijkdom.", tip: "Door land, beroepen, bestuur.", topic: "egypte" },
  { id: "br", term: "Brons", def: "Legering van koper en tin (rond 3000 v.C.).", tip: "Koper + tin.", topic: "egypte" },
  { id: "ni", term: "Nijverheid", def: "Maken van gereedschap, kleding, meubels, sieraden.", tip: "Dingen maken, niet verbouwen.", topic: "egypte" },
];

const YEARS: Year[] = [
  { id: "y1", jaar: "ca. 4 miljoen v.C.", sort: -4000000, event: "Eerste rechtop lopende aapmensen (Afrika)" },
  { id: "y2", jaar: "ca. 1,8 miljoen v.C.", sort: -1800000, event: "Rechtop lopende mens; betere werktuigen" },
  { id: "y3", jaar: "ca. 400.000 v.C.", sort: -400000, event: "Neanderthalers" },
  { id: "y4", jaar: "ca. 200.000 v.C.", sort: -200000, event: "Moderne mens in Afrika" },
  { id: "y5", jaar: "ca. 40-35.000 v.C.", sort: -37500, event: "Neanderthalers sterven uit" },
  { id: "y6", jaar: "ca. 10.000 v.C.", sort: -10000, event: "Begin overgang naar landbouw (Midden-Oosten)" },
  { id: "y7", jaar: "ca. 9000 v.C.", sort: -9000, event: "Akkerbouw: bewust granen/groenten" },
  { id: "y8", jaar: "ca. 7000-6000 v.C.", sort: -6500, event: "Catalhoyuk (dichte nederzetting)" },
  { id: "y9", jaar: "ca. 7000 v.C.", sort: -7000, event: "Jericho ongeveer 2000 inwoners" },
  { id: "y10", jaar: "ca. 4000 v.C.", sort: -4000, event: "Landbouw langs de Nijl" },
  { id: "y11", jaar: "ca. 3000 v.C.", sort: -3000, event: "Steen naar brons" },
  { id: "y12", jaar: "ca. 1450 v.C.", sort: -1450, event: "Ketting hoge bestuurder (status)" },
  { id: "y13", jaar: "ca. 1300 v.C.", sort: -1300, event: "Grafschildering Sennedjam en Iineferti" },
  { id: "y14", jaar: "1991 n.C.", sort: 1991, event: "Ontdekking Otzi" },
];

const CAUSES: Pair[] = [
  { id: "c1", a: "Uitvinding landbouw", b: "Wonen op vaste plaatsen" },
  { id: "c2", a: "Mens en dier onder een dak", b: "Meer ziektes" },
  { id: "c3", a: "Grotere groepen/dorpen", b: "Behoefte aan leiders" },
  { id: "c4", a: "Sociale verschillen", b: "Behoefte aan dure spullen" },
  { id: "c5", a: "Warmer klimaat Midden-Oosten", b: "Meer voedsel, langer op een plek" },
  { id: "c6", a: "Bevolkingsgroei", b: "Landbouw wordt noodzakelijk" },
  { id: "c7", a: "Irrigatie zorgt voor voedseloverschot", b: "Specialisatie" },
  { id: "c8", a: "Specialisatie", b: "Handel ontstaat" },
  { id: "c9", a: "Handel en specialisatie", b: "Dorpen groeien tot steden" },
  { id: "c10", a: "Land, vee en bestuur", b: "Grote sociale lagen" },
  { id: "c11", a: "Voedsel raakt op", b: "Jagers-verzamelaars trekken verder" },
  { id: "c12", a: "Jaarlijkse Nijl-overstroming", b: "Vruchtbaar slib op de oevers" },
  { id: "c13", a: "Geen geschreven bronnen", b: "Weinig kennis over gedachten en taal" },
];

const TASKS = [
  { id: "t1", t: "De mannen trekken ten oorlog.", cat: "taakverdeling" },
  { id: "t2", t: "Zonen van een vrouw krijgen meer respect.", cat: "sociaal verschil" },
  { id: "t3", t: "Oudere vrouwen zoeken wortels.", cat: "taakverdeling" },
  { id: "t4", t: "Een man maakt alle visnetten.", cat: "taakverdeling" },
  { id: "t5", t: "Een man heeft mooiere wapens.", cat: "sociaal verschil" },
];

const LAYERS = [
  "Slaven",
  "Boeren / eenvoudige ambachtslieden",
  "Schrijvers / bouwmeesters",
  "Bestuurders / priesters",
  "Farao",
];

const PROS = [
  { t: "Meer voedsel en bevolkingsgroei", cat: "voor" },
  { t: "Vaste woonplaatsen / dorpen", cat: "voor" },
  { t: "Overschot maakt later specialisatie mogelijk", cat: "voor" },
  { t: "Bezittingen opbouwen", cat: "voor" },
  { t: "Zwaarder werk", cat: "nadeel" },
  { t: "Meer ziektes (dicht bij vee)", cat: "nadeel" },
  { t: "Eenzijdiger dieet", cat: "nadeel" },
  { t: "Hongersnood bij mislukte oogst", cat: "nadeel" },
];

const FILLS: { id: string; parts: (string | { id: string; opts: [string, string]; ok: string })[]; why: string }[] = [
  {
    id: "f1",
    parts: [
      "Neanderthalers hebben de moderne mens ",
      { id: "a", opts: ["wel", "geen"], ok: "wel" },
      " ontmoet. Zij leefden van ",
      { id: "b", opts: ["de jacht", "de landbouw"], ok: "de jacht" },
      ". Er hebben ",
      { id: "c", opts: ["ooit nog", "nooit"], ok: "ooit nog" },
      " andere mensensoorten bestaan.",
    ],
    why: "Overlap met moderne mensen; jacht; meerdere mensensoorten.",
  },
  {
    id: "f2",
    parts: [
      "In steden verbouwden ",
      { id: "a", opts: ["Niet alle", "Alle"], ok: "Niet alle" },
      " inwoners hun eigen voedsel. ",
      { id: "b", opts: ["Een aantal inwoners", "Niemand"], ok: "Een aantal inwoners" },
      " was afhankelijk van boeren. Boeren zorgden voor ",
      { id: "c", opts: ["meer", "minder"], ok: "meer" },
      " voedsel dan jagers-verzamelaars.",
    ],
    why: "Specialisatie betekent afhankelijkheid en overschot.",
  },
  {
    id: "f3",
    parts: [
      "Brons is ",
      { id: "a", opts: ["koper", "ijzer"], ok: "koper" },
      " + ",
      { id: "b", opts: ["tin", "goud"], ok: "tin" },
      ", rond ",
      { id: "c", opts: ["3000", "9000"], ok: "3000" },
      " v.C.",
    ],
    why: "Koper + tin = brons, ca. 3000 v.C.",
  },
  {
    id: "f4",
    parts: [
      "Landbouw is ",
      { id: "a", opts: ["akkerbouw + veeteelt", "alleen jacht"], ok: "akkerbouw + veeteelt" },
      ". De overgang heet de ",
      { id: "b", opts: ["agrarische revolutie", "industriele revolutie"], ok: "agrarische revolutie" },
      ".",
    ],
    why: "Kernbegrippen uit paragraaf 2.",
  },
];

const MCS: Mc[] = [
  { id: "m1", topic: "jagers", q: "Verschil prehistorie / historie?", opts: ["Steen vs metaal", "Geen schrift vs wel (sommige) mensen die schrijven", "Alleen Afrika vs wereld", "Geen verschil"], correct: 1, why: "Prehistorie = voor schrift." },
  { id: "m2", topic: "jagers", q: "Groepsgrootte jagers-verzamelaars?", opts: ["5-10", "25-40", "200-300", "Duizenden"], correct: 1, why: "Kleine groepen van 25-40." },
  { id: "m3", topic: "jagers", q: "Waarom geen vaste huizen?", opts: ["Geen muren kunnen maken", "Zwervend achter voedsel; tenten handiger", "Geen hout", "Verboden"], correct: 1, why: "Nomadisch bestaan." },
  { id: "m4", topic: "jagers", q: "Waarom bijna nooit touw van gras bewaard?", opts: ["Gras bestond niet", "Organisch materiaal rot; steen blijft", "Geen touw gemaakt", "Te duur"], correct: 1, why: "Behalve in ijs/veen (Otzi)." },
  { id: "m5", topic: "jagers", q: "Moderne mens ontstond circa…", opts: ["4 miljoen v.C.", "400.000 v.C.", "200.000 v.C.", "10.000 v.C."], correct: 2, why: "Ca. 200.000 v.C. in Afrika." },
  { id: "m6", topic: "boeren", q: "Wat is landbouw?", opts: ["Alleen akkerbouw", "Alleen veeteelt", "Akkerbouw + veeteelt", "Handel"], correct: 2, why: "Beide samen." },
  { id: "m7", topic: "boeren", q: "Waarom agrarische revolutie?", opts: ["In een jaar", "Oorlogen", "Relatief snel voor die tijd + enorme gevolgen", "Koning beval het"], correct: 2, why: "Langzaam maar radical." },
  { id: "m8", topic: "boeren", q: "Waar begon landbouw eerst?", opts: ["Egypte", "China", "Midden-Oosten", "Europa"], correct: 2, why: "Wild graan + tembare dieren." },
  { id: "m9", topic: "boeren", q: "Mens en dier onder een dak leidt tot…", opts: ["Leiders", "Meer ziektes", "Vaste woonplaats", "Dure spullen"], correct: 1, why: "Ziektes door vee." },
  { id: "m10", topic: "boeren", q: "Nadeel van landbouw?", opts: ["Gevarieerder dieet", "Minder ziektes", "Zwaarder werk, ziektes, hongersnood-risico", "Geen dorpen"], correct: 2, why: "Nadelen naast voordelen." },
  { id: "m11", topic: "egypte", q: "Nijl stroomt…", opts: ["Noord naar zuid", "Zuid naar noord (naar zee)", "Oost naar west", "Stroomt niet"], correct: 1, why: "Van hoogland naar Middellandse Zee." },
  { id: "m12", topic: "egypte", q: "Irrigatielandbouw is…", opts: ["Alleen wachten op overstroming", "Water sturen met dijken/kanalen/bassins", "Zonder water", "Alleen vissen"], correct: 1, why: "Actief waterbeheer." },
  { id: "m13", topic: "egypte", q: "Specialisatie betekent…", opts: ["Iedereen boer", "Niet iedereen boer; andere beroepen", "Alleen farao werkt", "Dieren temmen"], correct: 1, why: "Door overschot." },
  { id: "m14", topic: "egypte", q: "Overgang naar brons rond…", opts: ["9000 v.C.", "4000 v.C.", "3000 v.C.", "1300 v.C."], correct: 2, why: "Ca. 3000 v.C." },
  { id: "m15", topic: "egypte", q: "Sociale lagen laag naar hoog?", opts: ["Farao, boeren, slaven", "Slaven, boeren, schrijvers, bestuurders, farao", "Iedereen gelijk", "Boeren, farao, slaven"], correct: 1, why: "Piramide van onder naar boven." },
  { id: "m16", topic: "egypte", q: "Overstroming bracht vooral…", opts: ["Zout", "Vruchtbaar slib", "IJs", "Alleen vis"], correct: 1, why: "Slib = vruchtbaarheid." },
  { id: "m17", topic: "jagers", q: "Moeilijk te weten wat prehistorische mensen dachten omdat…", opts: ["Kleinere hersenen", "Langzame overgang + geen geschreven bronnen", "Geen taal voor landbouw", "Niets bewaard"], correct: 1, why: "Twee juiste redenen uit het boek." },
  { id: "m18", topic: "egypte", q: "Huizen naast groen gebied omdat…", opts: ["Heilig", "Akkers + overstroming; hoger/droger wonen", "Farao verbood groen", "Alleen daar steen"], correct: 1, why: "Bescherm akkers en voeten." },
];

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
function pick<T>(arr: T[], n: number): T[] {
  return shuffle(arr).slice(0, Math.min(n, arr.length));
}

function NileSvg() {
  const t = useHostTheme();
  return (
    <svg viewBox="0 0 640 160" width="100%" height="120" aria-hidden>
      <rect width="640" height="160" fill={t.fill.tertiary} />
      <path d="M0 100 Q160 80 320 95 T640 90 L640 160 L0 160 Z" fill={t.fill.secondary} />
      <path d="M300 0 C310 40 290 80 305 120 C318 145 300 155 310 160 L270 160 C260 140 280 110 268 80 C255 40 275 20 265 0 Z" fill={t.accent.primary} opacity={0.55} />
      <ellipse cx="320" cy="36" rx="70" ry="28" fill={t.fill.primary} opacity={0.5} />
    </svg>
  );
}

type Progress = { done: Record<string, number>; known: string[] };

const MODES: { id: Mode; title: string; focus: string; blurb: string }[] = [
  { id: "flash", title: "Begrippen-flitskaarten", focus: "Begrippen", blurb: "Term en definitie tot je ze droomt." },
  { id: "match", title: "Begrippen koppelen", focus: "Begrippen", blurb: "Koppel 6 termen aan definities." },
  { id: "mc", title: "Meerkeuze gemengd", focus: "Alles", blurb: "10 vragen uit alle paragrafen." },
  { id: "years", title: "Tijdlijn zetten", focus: "Jaartallen", blurb: "Zet gebeurtenissen oud naar nieuw." },
  { id: "cause", title: "Oorzaken en gevolgen", focus: "Schema", blurb: "Zoals het docent-schema." },
  { id: "task", title: "Taakverdeling of sociaal?", focus: "Begrippen", blurb: "Klassieker op toetsen." },
  { id: "pyramid", title: "Sociale piramide Egypte", focus: "Egypte", blurb: "Laagste status naar farao." },
  { id: "fill", title: "Tekst kloppend maken", focus: "Toepassing", blurb: "Kies het juiste woord." },
  { id: "nile", title: "Nijl-quiz", focus: "Egypte", blurb: "Stroming, slib, irrigatie, seizoenen." },
  { id: "pros", title: "Landbouw voor/nadeel", focus: "Gevolgen", blurb: "Sorteer uitspraken." },
  { id: "exam", title: "Toetsmodus", focus: "2 dec", blurb: "15 gemengde toetsvragen." },
  { id: "list", title: "Begrippenlijst", focus: "Stampen", blurb: "Alle begrippen op een rij." },
  { id: "timeline", title: "Jaartallen-overzicht", focus: "Stampen", blurb: "Volledige tijdlijn." },
];

export default function GeschiedenisOefenen() {
  const [mode, setMode] = useState<Mode>("home");
  const [run, setRun] = useState(0);
  const [progress, setProgress] = useCanvasState<Progress>("progress-v1", { done: {}, known: [] });

  const markDone = (id: string, knownIds: string[] = []) => {
    setProgress((p) => ({
      done: { ...p.done, [id]: (p.done[id] ?? 0) + 1 },
      known: Array.from(new Set([...p.known, ...knownIds])),
    }));
  };

  const open = (m: Mode) => {
    setRun((r) => r + 1);
    setMode(m);
  };

  if (mode !== "home") {
    return (
      <Stack gap={16} style={{ padding: 16 }}>
        <Row align="center" justify="space-between">
          <Button variant="secondary" onClick={() => setMode("home")}>
            Terug naar overzicht
          </Button>
          <Pill>{MODES.find((m) => m.id === mode)?.title}</Pill>
        </Row>
        <QuizBody key={`${mode}-${run}`} mode={mode} onDone={markDone} onHome={() => setMode("home")} onAgain={() => setRun((r) => r + 1)} />
      </Stack>
    );
  }

  const doneCount = Object.keys(progress.done).length;

  return (
    <Stack gap={20} style={{ padding: 16 }}>
      <Stack gap={8}>
        <Text tone="secondary" size="small" weight="semibold">
          MEMO 1A · Toets woensdag 2 december · paragrafen 1.1-1.4
        </Text>
        <H1>Jagers en boeren</H1>
        <Text tone="secondary">
          Oefen begrippen, jaartallen en oorzaken-gevolgen. Elke ronde schudt de vragen.
        </Text>
      </Stack>

      <NileSvg />

      <Grid columns={3} gap={12}>
        <Stat value={String(doneCount)} label="Modi geoefend" />
        <Stat value={String(progress.known.length)} label="Begrippen ken ik" />
        <Stat value={String(Object.values(progress.done).reduce((a, b) => a + b, 0))} label="Sessies totaal" />
      </Grid>

      <Callout tone="info" title="Slim oefenen">
        1) Begrippenlijst stampen. 2) Jaartallen. 3) Oorzaken-gevolgen. 4) Meerkeuze. 5) Toetsmodus.
      </Callout>

      <H2>Oefenmodi</H2>
      <Grid columns={2} gap={12}>
        {MODES.map((m) => (
          <Card key={m.id}>
            <CardHeader trailing={<Pill size="sm">{m.focus}</Pill>}>{m.title}</CardHeader>
            <CardBody>
              <Stack gap={10}>
                <Text tone="secondary" size="small">{m.blurb}</Text>
                <Text size="small" tone="tertiary">
                  {progress.done[m.id] ? `${progress.done[m.id]}x gedaan` : "Nog niet gedaan"}
                </Text>
                <Button variant="primary" onClick={() => open(m.id)}>
                  Start
                </Button>
              </Stack>
            </CardBody>
          </Card>
        ))}
      </Grid>

      <Divider />
      <Text size="small" tone="tertiary">
        Stof: jagers-verzamelaars, agrarische revolutie, Egypte en de Nijl — uit MEMO 1A.
      </Text>
    </Stack>
  );
}

function QuizBody({
  mode,
  onDone,
  onHome,
  onAgain,
}: {
  mode: Mode;
  onDone: (id: string, known?: string[]) => void;
  onHome: () => void;
  onAgain: () => void;
}) {
  switch (mode) {
    case "flash":
      return <Flash onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "match":
      return <Match modeId="match" pairs={pick(BEG, 6).map((b) => ({ id: b.id, a: b.term, b: b.def }))} onDone={onDone} onAgain={onAgain} onHome={onHome} left="Begrip" right="Definitie" />;
    case "cause":
      return <Match modeId="cause" pairs={pick(CAUSES, 6)} onDone={onDone} onAgain={onAgain} onHome={onHome} left="Oorzaak" right="Gevolg" />;
    case "mc":
      return <McQuiz modeId="mc" items={pick(MCS, 10)} onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "exam":
      return <McQuiz modeId="exam" items={pick(MCS, 15)} onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "years":
      return <OrderQuiz modeId="years" items={pick(YEARS, 6).map((y) => ({ id: y.id, label: `${y.event} (${y.jaar})`, sort: y.sort }))} onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "pyramid":
      return <OrderQuiz modeId="pyramid" items={shuffle(LAYERS.map((l, i) => ({ id: String(i), label: l, sort: i })))} onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "task":
      return <Binary modeId="task" items={shuffle(TASKS).map((x) => ({ id: x.id, q: x.t, ok: x.cat, opts: ["taakverdeling", "sociaal verschil"] as [string, string] }))} onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "pros":
      return <Binary modeId="pros" items={shuffle(PROS).map((x, i) => ({ id: String(i), q: x.t, ok: x.cat === "voor" ? "voordeel" : "nadeel", opts: ["voordeel", "nadeel"] as [string, string] }))} onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "fill":
      return <FillQuiz onDone={onDone} onAgain={onAgain} onHome={onHome} />;
    case "nile":
      return (
        <McQuiz
          modeId="nile"
          items={[
            { id: "n1", topic: "egypte", q: "Welke kant stroomt de Nijl?", opts: ["Noord naar zuid", "Zuid naar noord naar de zee", "Oost naar west"], correct: 1, why: "Van zuidelijke hooglanden naar de Middellandse Zee." },
            { id: "n2", topic: "egypte", q: "Wat bracht de overstroming?", opts: ["Zout", "Vruchtbaar slib", "IJs"], correct: 1, why: "Slib maakte oevers vruchtbaar." },
            { id: "n3", topic: "egypte", q: "Irrigatielandbouw?", opts: ["Alleen regen", "Dijken, kanalen, bassins", "Alleen vissen"], correct: 1, why: "Actief water sturen." },
            { id: "n4", topic: "egypte", q: "Land onder water, slib afzetten =", opts: ["Zaaitijd", "Overstromingstijd", "Oogsttijd"], correct: 1, why: "Overstromingstijd." },
            { id: "n5", topic: "egypte", q: "Water zakt, natte grond, zaaien =", opts: ["Overstromingstijd", "Zaaitijd", "Oogsttijd"], correct: 1, why: "Zaaitijd." },
            { id: "n6", topic: "egypte", q: "Gewassen oogsten =", opts: ["Zaaitijd", "Overstromingstijd", "Oogsttijd"], correct: 2, why: "Oogsttijd." },
          ]}
          onDone={onDone}
          onAgain={onAgain}
          onHome={onHome}
        />
      );
    case "list":
      return <BegList />;
    case "timeline":
      return <YearList />;
    default:
      return null;
  }
}

function Result({ correct, total, onAgain, onHome }: { correct: number; total: number; onAgain: () => void; onHome: () => void }) {
  const pct = total ? Math.round((correct / total) * 100) : 0;
  let msg = "Nog even bijspijkeren.";
  if (pct >= 90) msg = "Tot in de puntjes — klaar voor 2 december.";
  else if (pct >= 70) msg = "Sterk. Herhaal vooral de missers.";
  else if (pct >= 50) msg = "Goede basis. Focus op begrippen die misgingen.";
  return (
    <Card>
      <CardHeader>Resultaat</CardHeader>
      <CardBody>
        <Stack gap={12}>
          <H2>{correct}/{total} ({pct}%)</H2>
          <Text>{msg}</Text>
          <Row gap={8}>
            <Button variant="primary" onClick={onAgain}>Opnieuw</Button>
            <Button variant="secondary" onClick={onHome}>Overzicht</Button>
          </Row>
        </Stack>
      </CardBody>
    </Card>
  );
}

function Flash({ onDone, onAgain, onHome }: { onDone: (id: string, known?: string[]) => void; onAgain: () => void; onHome: () => void }) {
  const deck = useMemo(() => shuffle(BEG), []);
  const [i, setI] = useState(0);
  const [flip, setFlip] = useState(false);
  const [known, setKnown] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const card = deck[i];
  if (done) return <Result correct={known.length} total={deck.length} onAgain={onAgain} onHome={onHome} />;
  const advance = (knew: boolean) => {
    const nextKnown = knew ? [...known, card.id] : known;
    if (knew) setKnown(nextKnown);
    setFlip(false);
    if (i + 1 >= deck.length) { onDone("flash", nextKnown); setDone(true); }
    else setI(i + 1);
  };
  return (
    <Stack gap={12}>
      <Text tone="secondary">Kaart {i + 1}/{deck.length}</Text>
      <Card>
        <CardHeader trailing={<Pill size="sm">{card.topic}</Pill>}>{flip ? "Definitie" : "Begrip"}</CardHeader>
        <CardBody>
          <Stack gap={10}>
            <H3>{flip ? card.def : card.term}</H3>
            {flip ? <Text tone="secondary">Tip: {card.tip}</Text> : <Text tone="tertiary">Draai om de definitie te zien</Text>}
            <Button variant="secondary" onClick={() => setFlip(!flip)}>{flip ? "Toon begrip" : "Toon definitie"}</Button>
            {flip && (
              <Row gap={8}>
                <Button variant="secondary" onClick={() => advance(false)}>Nog oefenen</Button>
                <Button variant="primary" onClick={() => advance(true)}>Ken ik</Button>
              </Row>
            )}
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}

function Match({ modeId, pairs, left, right, onDone, onAgain, onHome }: { modeId: string; pairs: Pair[]; left: string; right: string; onDone: (id: string) => void; onAgain: () => void; onHome: () => void }) {
  const rights = useMemo(() => shuffle(pairs.map((p) => p.b)), [pairs]);
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);
  if (done) return <Result correct={Math.max(0, pairs.length - mistakes)} total={pairs.length} onAgain={onAgain} onHome={onHome} />;
  const tryRight = (b: string) => {
    if (!sel) return;
    const item = pairs.find((p) => p.id === sel)!;
    if (item.b === b) {
      const next = { ...matched, [sel]: b };
      setMatched(next);
      setSel(null);
      if (Object.keys(next).length === pairs.length) { onDone(modeId); setDone(true); }
    } else setMistakes((m) => m + 1);
  };
  return (
    <Stack gap={12}>
      <Text tone="secondary">Kies links, daarna rechts de match.</Text>
      <Grid columns={2} gap={12}>
        <Stack gap={8}>
          <Text weight="semibold">{left}</Text>
          {pairs.map((p) => (
            <Button key={p.id} variant={matched[p.id] ? "secondary" : sel === p.id ? "primary" : "secondary"} disabled={!!matched[p.id]} onClick={() => setSel(p.id)}>{p.a}</Button>
          ))}
        </Stack>
        <Stack gap={8}>
          <Text weight="semibold">{right}</Text>
          {rights.map((b) => {
            const used = Object.values(matched).includes(b);
            return <Button key={b} variant="secondary" disabled={used} onClick={() => tryRight(b)}>{b}</Button>;
          })}
        </Stack>
      </Grid>
      {mistakes > 0 && <Text tone="secondary">Foutpogingen: {mistakes}</Text>}
    </Stack>
  );
}

function McQuiz({ modeId, items, onDone, onAgain, onHome }: { modeId: string; items: Mc[]; onDone: (id: string) => void; onAgain: () => void; onHome: () => void }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; why: string } | null>(null);
  const [done, setDone] = useState(false);
  const q = items[i];
  if (done) return <Result correct={score} total={items.length} onAgain={onAgain} onHome={onHome} />;
  return (
    <Stack gap={12}>
      <Text tone="secondary">Vraag {i + 1}/{items.length}</Text>
      <Card>
        <CardHeader>{q.q}</CardHeader>
        <CardBody>
          <Stack gap={8}>
            {q.opts.map((o, idx) => (
              <Button key={o} variant="secondary" disabled={!!fb} onClick={() => { const ok = idx === q.correct; if (ok) setScore((s) => s + 1); setFb({ ok, why: q.why }); }}>
                {String.fromCharCode(65 + idx)}. {o}
              </Button>
            ))}
            {fb && <Callout tone={fb.ok ? "success" : "danger"} title={fb.ok ? "Goed" : "Nog niet"}>{fb.why}</Callout>}
            {fb && (
              <Button variant="primary" onClick={() => { setFb(null); if (i + 1 >= items.length) { onDone(modeId); setDone(true); } else setI(i + 1); }}>
                Verder
              </Button>
            )}
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}

function OrderQuiz({ modeId, items, onDone, onAgain, onHome }: { modeId: string; items: { id: string; label: string; sort: number }[]; onDone: (id: string) => void; onAgain: () => void; onHome: () => void }) {
  const correct = useMemo(() => [...items].sort((a, b) => a.sort - b.sort), [items]);
  const [order, setOrder] = useState(() => shuffle(items.map((x) => x.id)));
  const [checked, setChecked] = useState(false);
  const move = (id: string, dir: -1 | 1) => {
    setOrder((prev) => {
      const i = prev.indexOf(id);
      const j = i + dir;
      if (j < 0 || j >= prev.length) return prev;
      const n = [...prev];
      [n[i], n[j]] = [n[j], n[i]];
      return n;
    });
  };
  if (checked) {
    const score = order.filter((id, idx) => id === correct[idx].id).length;
    return (
      <Stack gap={12}>
        <H3>Juiste volgorde</H3>
        {correct.map((c, idx) => <Text key={c.id}>{idx + 1}. {c.label}</Text>)}
        <Result correct={score} total={order.length} onAgain={onAgain} onHome={onHome} />
      </Stack>
    );
  }
  return (
    <Stack gap={12}>
      <Text tone="secondary">Zet van boven (eerst/laagst) naar onder (later/hoogst).</Text>
      {order.map((id) => {
        const item = items.find((x) => x.id === id)!;
        return (
          <Row key={id} align="center" justify="space-between" gap={8}>
            <Text>{item.label}</Text>
            <Row gap={4}>
              <Button variant="secondary" onClick={() => move(id, -1)}>Omhoog</Button>
              <Button variant="secondary" onClick={() => move(id, 1)}>Omlaag</Button>
            </Row>
          </Row>
        );
      })}
      <Button variant="primary" onClick={() => { onDone(modeId); setChecked(true); }}>Controleren</Button>
    </Stack>
  );
}

function Binary({ modeId, items, onDone, onAgain, onHome }: { modeId: string; items: { id: string; q: string; ok: string; opts: [string, string] }[]; onDone: (id: string) => void; onAgain: () => void; onHome: () => void }) {
  const [i, setI] = useState(0);
  const [score, setScore] = useState(0);
  const [fb, setFb] = useState<{ ok: boolean; text: string } | null>(null);
  const [done, setDone] = useState(false);
  const item = items[i];
  if (done) return <Result correct={score} total={items.length} onAgain={onAgain} onHome={onHome} />;
  return (
    <Stack gap={12}>
      <Text tone="secondary">{i + 1}/{items.length}</Text>
      <H3>{item.q}</H3>
      <Row gap={8}>
        {item.opts.map((o) => (
          <Button key={o} variant="primary" disabled={!!fb} onClick={() => { const ok = o === item.ok; if (ok) setScore((s) => s + 1); setFb({ ok, text: ok ? "Juist." : `Dit is: ${item.ok}.` }); }}>{o}</Button>
        ))}
      </Row>
      {fb && <Callout tone={fb.ok ? "success" : "danger"} title={fb.ok ? "Goed" : "Nog niet"}>{fb.text}</Callout>}
      {fb && <Button variant="secondary" onClick={() => { setFb(null); if (i + 1 >= items.length) { onDone(modeId); setDone(true); } else setI(i + 1); }}>Verder</Button>}
    </Stack>
  );
}

function FillQuiz({ onDone, onAgain, onHome }: { onDone: (id: string) => void; onAgain: () => void; onHome: () => void }) {
  const items = useMemo(() => shuffle(FILLS), []);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [fb, setFb] = useState<{ ok: boolean; why: string } | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const item = items[i];
  const blanks = item.parts.filter((p): p is { id: string; opts: [string, string]; ok: string } => typeof p !== "string");
  if (done) return <Result correct={score} total={items.length} onAgain={onAgain} onHome={onHome} />;
  return (
    <Stack gap={12}>
      <Text tone="secondary">Tekst {i + 1}/{items.length}</Text>
      <Card>
        <CardBody>
          <Stack gap={10}>
            <Text>
              {item.parts.map((p, idx) =>
                typeof p === "string" ? (
                  <span key={idx}>{p}</span>
                ) : (
                  <Button
                    key={p.id}
                    variant={answers[p.id] ? "primary" : "secondary"}
                    disabled={!!fb}
                    onClick={() => {
                      const cur = answers[p.id];
                      const next = !cur ? p.opts[0] : cur === p.opts[0] ? p.opts[1] : p.opts[0];
                      setAnswers({ ...answers, [p.id]: next });
                    }}
                  >
                    {answers[p.id] || "…"}
                  </Button>
                ),
              )}
            </Text>
            {!fb && (
              <Button variant="primary" disabled={blanks.some((b) => !answers[b.id])} onClick={() => {
                const ok = blanks.every((b) => answers[b.id] === b.ok);
                if (ok) setScore((s) => s + 1);
                setFb({ ok, why: item.why });
              }}>Controleren</Button>
            )}
            {fb && <Callout tone={fb.ok ? "success" : "danger"} title={fb.ok ? "Goed" : "Nog niet"}>{fb.why}</Callout>}
            {fb && <Button variant="secondary" onClick={() => { setFb(null); setAnswers({}); if (i + 1 >= items.length) { onDone("fill"); setDone(true); } else setI(i + 1); }}>Verder</Button>}
          </Stack>
        </CardBody>
      </Card>
    </Stack>
  );
}

function BegList() {
  return (
    <Stack gap={12}>
      {BEG.map((b) => (
        <Card key={b.id}>
          <CardHeader trailing={<Pill size="sm">{b.topic}</Pill>}>{b.term}</CardHeader>
          <CardBody>
            <Stack gap={6}>
              <Text>{b.def}</Text>
              <Text size="small" tone="secondary">Tip: {b.tip}</Text>
            </Stack>
          </CardBody>
        </Card>
      ))}
    </Stack>
  );
}

function YearList() {
  const sorted = [...YEARS].sort((a, b) => a.sort - b.sort);
  return (
    <Stack gap={8}>
      {sorted.map((y) => (
        <Row key={y.id} gap={12} align="start">
          <Pill>{y.jaar}</Pill>
          <Text>{y.event}</Text>
        </Row>
      ))}
    </Stack>
  );
}
