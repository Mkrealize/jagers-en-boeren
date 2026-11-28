import { useMemo, useState } from "react";
import { modules, topics, begrippen, jaartallen, type ModuleId } from "./data/content";
import { QuizHost } from "./components/Quizzes";
import { HeroBanner, NileScene, HunterCamp, FarmVillage } from "./components/Illustrations";
import { loadProgress, resetProgress, type Progress } from "./lib/progress";

export default function App() {
  const [view, setView] = useState<"home" | "module" | "begrippenlijst" | "tijdlijn">(
    "home",
  );
  const [active, setActive] = useState<ModuleId | null>(null);
  const [remount, setRemount] = useState(0);
  const [progress, setProgress] = useState<Progress>(() => loadProgress());

  const doneCount = useMemo(
    () => Object.keys(progress.completedModules).length,
    [progress],
  );

  const openModule = (id: ModuleId) => {
    setActive(id);
    setRemount((n) => n + 1);
    setView("module");
  };

  const exitModule = () => {
    setProgress(loadProgress());
    setActive(null);
    setView("home");
  };

  if (view === "module" && active) {
    return (
      <div className="app">
        <QuizHost key={`${active}-${remount}`} moduleId={active} onExit={exitModule} />
      </div>
    );
  }

  if (view === "begrippenlijst") {
    return (
      <div className="app">
        <div className="page">
          <button type="button" className="btn ghost small" onClick={() => setView("home")}>
            ← Terug
          </button>
          <h1 className="page-title">Alle begrippen</h1>
          <p className="lead">
            Stamp deze lijst. Op de toets: begrippen, oorzaken-gevolgen én jaartallen.
          </p>
          <div className="begrip-list">
            {begrippen.map((b) => (
              <article key={b.id} className="begrip-card">
                <header>
                  <h3>{b.term}</h3>
                  <span className="tag">{topics[b.topic].titel}</span>
                </header>
                <p>{b.definitie}</p>
                <p className="tip">Tip: {b.tip}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (view === "tijdlijn") {
    const sorted = [...jaartallen].sort((a, b) => a.sortKey - b.sortKey);
    return (
      <div className="app">
        <div className="page">
          <button type="button" className="btn ghost small" onClick={() => setView("home")}>
            ← Terug
          </button>
          <h1 className="page-title">Jaartallen-overzicht</h1>
          <ol className="year-list">
            {sorted.map((j) => (
              <li key={j.id}>
                <time>{j.jaar}</time>
                <span>{j.gebeurtenis}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="hero">
        <HeroBanner className="hero-bg" />
        <div className="hero-content">
          <p className="eyebrow">MEMO 1A · Toets 2 december</p>
          <h1>Jagers en boeren</h1>
          <p className="hero-sub">
            Interactief oefenen tot in de puntjes: begrippen, jaartallen en
            oorzaken-gevolgen uit §1.1–1.4.
          </p>
          <div className="hero-stats">
            <div>
              <strong>{doneCount}</strong>
              <span>modi geoefend</span>
            </div>
            <div>
              <strong>{progress.streak}</strong>
              <span>dagen streak</span>
            </div>
            <div>
              <strong>{progress.knownBegrippen.length}</strong>
              <span>begrippen “ken ik”</span>
            </div>
          </div>
        </div>
      </header>

      <main className="page">
        <section className="topics-row">
          <article className="topic-panel">
            <HunterCamp className="topic-illu" />
            <h2>{topics.jagers.titel}</h2>
            <p>{topics.jagers.kort}</p>
          </article>
          <article className="topic-panel">
            <FarmVillage className="topic-illu" />
            <h2>{topics.boeren.titel}</h2>
            <p>{topics.boeren.kort}</p>
          </article>
          <article className="topic-panel">
            <NileScene className="topic-illu" />
            <h2>{topics.egypte.titel}</h2>
            <p>{topics.egypte.kort}</p>
          </article>
        </section>

        <section className="study-plan">
          <h2>Hoe oefen je slim?</h2>
          <ol>
            <li>Leer eerst de <button type="button" className="text-link" onClick={() => setView("begrippenlijst")}>begrippenlijst</button>.</li>
            <li>Zet daarna de <button type="button" className="text-link" onClick={() => setView("tijdlijn")}>jaartallen</button> op een rij.</li>
            <li>Train oorzaken-gevolgen (schema van de docent).</li>
            <li>Sluit af met een paragraafpakket of de toetsmodus.</li>
          </ol>
        </section>

        <section>
          <div className="section-head">
            <h2>15 oefenmodi</h2>
            <p>Elke ronde schudt de vragen — herhalen blijft nuttig.</p>
          </div>
          <div className="module-grid">
            {modules.map((m) => {
              const times = progress.completedModules[m.id] ?? 0;
              const score = progress.scores[m.id];
              return (
                <button
                  key={m.id}
                  type="button"
                  className="module-card"
                  onClick={() => openModule(m.id)}
                >
                  <span className="module-focus">{m.focus}</span>
                  <strong>{m.titel}</strong>
                  <span className="module-desc">{m.beschrijving}</span>
                  <span className="module-meta">
                    {times > 0
                      ? `${times}× gedaan${score ? ` · laatst ${score.correct}/${score.total}` : ""}`
                      : "Nog niet gedaan"}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        <section className="footnote-actions">
          <button
            type="button"
            className="btn ghost"
            onClick={() => {
              if (confirm("Voortgang wissen?")) {
                resetProgress();
                setProgress(loadProgress());
              }
            }}
          >
            Voortgang wissen
          </button>
        </section>
      </main>
    </div>
  );
}
