import { useMemo, useState, useCallback, useRef, type ReactNode } from "react";
import {
  begrippen,
  jaartallen,
  oorzakenGevolgen,
  mcQuestions,
  fillBlanks,
  socialeLagenEgypte,
  taakOfSociaal,
  voordelenNadelenLandbouw,
  nijlSeizoenen,
  shuffle,
  pick,
  type ModuleId,
  type Topic,
  type McQuestion,
} from "../data/content";
import { recordSession } from "../lib/progress";
import {
  NileScene,
  HunterCamp,
  FarmVillage,
  PyramidLayers,
  FloodStages,
} from "./Illustrations";

type Props = {
  moduleId: ModuleId;
  onExit: () => void;
};

function Result({
  correct,
  total,
  onAgain,
  onExit,
}: {
  correct: number;
  total: number;
  onAgain: () => void;
  onExit: () => void;
}) {
  const pct = total === 0 ? 0 : Math.round((correct / total) * 100);
  let msg = "Nog even bijspijkeren — je komt er.";
  if (pct >= 90) msg = "Tot in de puntjes! Klaar voor 2 december.";
  else if (pct >= 70) msg = "Sterk bezig. Herhaal de missers nog één keer.";
  else if (pct >= 50) msg = "Goede basis. Focus nu op de begrippen die misgingen.";

  return (
    <div className="result-card">
      <p className="result-score">
        {correct}/{total}
      </p>
      <p className="result-pct">{pct}%</p>
      <p className="result-msg">{msg}</p>
      <div className="btn-row">
        <button type="button" className="btn primary" onClick={onAgain}>
          Opnieuw
        </button>
        <button type="button" className="btn ghost" onClick={onExit}>
          Terug naar overzicht
        </button>
      </div>
    </div>
  );
}

function Feedback({
  ok,
  text,
  onNext,
}: {
  ok: boolean;
  text: string;
  onNext: () => void;
}) {
  return (
    <div className={`feedback ${ok ? "ok" : "bad"}`}>
      <strong>{ok ? "Goed!" : "Nog niet"}</strong>
      <p>{text}</p>
      <button type="button" className="btn primary" onClick={onNext}>
        Verder
      </button>
    </div>
  );
}

const MODULE_TITLES: Record<ModuleId, string> = {
  flashcards: "Begrippen-flitskaarten",
  "match-begrippen": "Begrippen koppelen",
  "mc-begrippen": "Meerkeuze: begrippen",
  "jaartallen-lijn": "Tijdlijn zetten",
  "mc-jaartallen": "Meerkeuze: jaartallen",
  "oorzaak-gevolg": "Oorzaken & gevolgen",
  invullen: "Teksten kloppend maken",
  "taak-sociaal": "Taakverdeling of sociaal verschil?",
  "sociale-lagen": "Egyptische sociale piramide",
  nijl: "Nijl & seizoenen",
  "voor-nadeel": "Landbouw: voor- en nadelen",
  toets: "Toetsmodus",
  "jagers-pakket": "Paragraafpakket: jagers",
  "boeren-pakket": "Paragraafpakket: boeren",
  "egypte-pakket": "Paragraafpakket: Egypte",
};

export function QuizHost({ moduleId, onExit }: Props) {
  const [run, setRun] = useState(0);
  const onAgain = () => setRun((r) => r + 1);
  return <QuizInner key={run} moduleId={moduleId} onExit={onExit} onAgain={onAgain} />;
}

function QuizInner({
  moduleId,
  onExit,
  onAgain,
}: Props & { onAgain: () => void }) {
  const title = MODULE_TITLES[moduleId];
  switch (moduleId) {
    case "flashcards":
      return <Flashcards onExit={onExit} onAgain={onAgain} />;
    case "match-begrippen":
      return <MatchBegrippen onExit={onExit} onAgain={onAgain} />;
    case "mc-begrippen":
      return <McQuiz title={title} filter="begrip" onExit={onExit} onAgain={onAgain} moduleId={moduleId} />;
    case "jaartallen-lijn":
      return <TimelineQuiz onExit={onExit} onAgain={onAgain} />;
    case "mc-jaartallen":
      return <JaartallenMc onExit={onExit} onAgain={onAgain} />;
    case "oorzaak-gevolg":
      return <OorzaakGevolgQuiz onExit={onExit} onAgain={onAgain} />;
    case "invullen":
      return <FillBlankQuiz onExit={onExit} onAgain={onAgain} />;
    case "taak-sociaal":
      return <TaakSociaalQuiz onExit={onExit} onAgain={onAgain} />;
    case "sociale-lagen":
      return <SocialeLagenQuiz onExit={onExit} onAgain={onAgain} />;
    case "nijl":
      return <NijlQuiz onExit={onExit} onAgain={onAgain} />;
    case "voor-nadeel":
      return <VoorNadeelQuiz onExit={onExit} onAgain={onAgain} />;
    case "toets":
      return <McQuiz title={title} filter="all" onExit={onExit} onAgain={onAgain} moduleId={moduleId} count={15} />;
    case "jagers-pakket":
      return <McQuiz title={title} filter="jagers" onExit={onExit} onAgain={onAgain} moduleId={moduleId} count={12} />;
    case "boeren-pakket":
      return <McQuiz title={title} filter="boeren" onExit={onExit} onAgain={onAgain} moduleId={moduleId} count={12} />;
    case "egypte-pakket":
      return <McQuiz title={title} filter="egypte" onExit={onExit} onAgain={onAgain} moduleId={moduleId} count={12} />;
    default:
      return null;
  }
}

function Shell({
  title,
  illustration,
  children,
  onExit,
  progress,
}: {
  title: string;
  illustration?: ReactNode;
  children: ReactNode;
  onExit: () => void;
  progress?: string;
}) {
  return (
    <div className="quiz-shell">
      <header className="quiz-header">
        <button type="button" className="btn ghost small" onClick={onExit}>
          ← Overzicht
        </button>
        <h2>{title}</h2>
        {progress ? <span className="quiz-progress">{progress}</span> : <span />}
      </header>
      {illustration && <div className="quiz-illu">{illustration}</div>}
      <div className="quiz-body">{children}</div>
    </div>
  );
}

function Flashcards({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const deck = useMemo(() => shuffle(begrippen), []);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState<string[]>([]);
  const [done, setDone] = useState(false);
  const card = deck[i];

  const finish = useCallback(() => {
    recordSession("flashcards", known.length, deck.length, known);
    setDone(true);
  }, [known, deck.length]);

  if (done) {
    return (
      <Shell title="Begrippen-flitskaarten" onExit={onExit}>
        <Result
          correct={known.length}
          total={deck.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  const next = (knew: boolean) => {
    const k = knew ? [...known, card.id] : known;
    if (knew) setKnown(k);
    setFlipped(false);
    if (i + 1 >= deck.length) {
      recordSession("flashcards", k.length, deck.length, k);
      setDone(true);
    } else setI(i + 1);
  };

  return (
    <Shell
      title="Begrippen-flitskaarten"
      onExit={onExit}
      progress={`${i + 1}/${deck.length}`}
      illustration={
        card.topic === "egypte" ? (
          <NileScene className="illu" />
        ) : card.topic === "boeren" ? (
          <FarmVillage className="illu" />
        ) : (
          <HunterCamp className="illu" />
        )
      }
    >
      <button
        type="button"
        className={`flashcard ${flipped ? "flipped" : ""}`}
        onClick={() => setFlipped(!flipped)}
      >
        <span className="flash-label">{flipped ? "Definitie" : "Begrip"}</span>
        <span className="flash-main">{flipped ? card.definitie : card.term}</span>
        {!flipped && <span className="flash-hint">Tik om te draaien</span>}
        {flipped && <span className="flash-tip">Tip: {card.tip}</span>}
      </button>
      {flipped && (
        <div className="btn-row">
          <button type="button" className="btn danger" onClick={() => next(false)}>
            Nog oefenen
          </button>
          <button type="button" className="btn primary" onClick={() => next(true)}>
            Ken ik
          </button>
        </div>
      )}
      {!flipped && (
        <button type="button" className="btn ghost" onClick={finish}>
          Afronden
        </button>
      )}
    </Shell>
  );
}

function MatchBegrippen({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const round = useMemo(() => pick(begrippen, 6), []);
  const defs = useMemo(() => shuffle(round.map((b) => b.definitie)), [round]);
  const [selectedTerm, setSelectedTerm] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [wrong, setWrong] = useState<string | null>(null);
  const [done, setDone] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const tryMatch = (def: string) => {
    if (!selectedTerm || matched[selectedTerm]) return;
    const term = round.find((b) => b.id === selectedTerm)!;
    if (term.definitie === def) {
      const next = { ...matched, [selectedTerm]: def };
      setMatched(next);
      setSelectedTerm(null);
      setWrong(null);
      if (Object.keys(next).length === round.length) {
        recordSession("match-begrippen", round.length - mistakes, round.length);
        setDone(true);
      }
    } else {
      setMistakes((m) => m + 1);
      setWrong(def);
      setTimeout(() => setWrong(null), 700);
    }
  };

  if (done) {
    return (
      <Shell title="Begrippen koppelen" onExit={onExit}>
        <Result
          correct={Math.max(0, round.length - mistakes)}
          total={round.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell title="Begrippen koppelen" onExit={onExit}>
      <p className="lead">Kies links een begrip, daarna rechts de juiste definitie.</p>
      <div className="match-grid">
        <div className="match-col">
          {round.map((b) => (
            <button
              key={b.id}
              type="button"
              disabled={!!matched[b.id]}
              className={`match-chip ${selectedTerm === b.id ? "active" : ""} ${matched[b.id] ? "done" : ""}`}
              onClick={() => setSelectedTerm(b.id)}
            >
              {b.term}
            </button>
          ))}
        </div>
        <div className="match-col">
          {defs.map((d) => {
            const used = Object.values(matched).includes(d);
            return (
              <button
                key={d}
                type="button"
                disabled={used}
                className={`match-chip def ${wrong === d ? "shake" : ""} ${used ? "done" : ""}`}
                onClick={() => tryMatch(d)}
              >
                {d}
              </button>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

function McQuiz({
  title = "Meerkeuze",
  filter,
  onExit,
  onAgain,
  moduleId,
  count = 10,
}: {
  title?: string;
  filter: "begrip" | "all" | Topic;
  onExit: () => void;
  onAgain: () => void;
  moduleId: ModuleId;
  count?: number;
}) {
  const questions = useMemo(() => {
    let pool: McQuestion[] = mcQuestions;
    if (filter === "begrip") pool = mcQuestions.filter((q) => q.type === "begrip");
    else if (filter !== "all") pool = mcQuestions.filter((q) => q.topic === filter);
    return pick(pool, count);
  }, [filter, count]);

  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const scoreRef = useRef(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [done, setDone] = useState(false);
  const q = questions[i];

  const answer = (idx: number) => {
    if (feedback) return;
    const ok = idx === q.juist;
    if (ok) {
      scoreRef.current += 1;
      setCorrect(scoreRef.current);
    }
    setPicked(idx);
    setFeedback({ ok, text: q.uitleg });
  };

  const next = () => {
    setFeedback(null);
    setPicked(null);
    if (i + 1 >= questions.length) {
      recordSession(moduleId, scoreRef.current, questions.length);
      setDone(true);
    } else setI(i + 1);
  };

  if (done || questions.length === 0) {
    return (
      <Shell title={title} onExit={onExit}>
        <Result
          correct={correct}
          total={questions.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell
      title={title}
      onExit={onExit}
      progress={`${i + 1}/${questions.length}`}
    >
      <p className="question">{q.vraag}</p>
      <div className="options">
        {q.opties.map((o, idx) => {
          let cls = "option";
          if (feedback) {
            if (idx === q.juist) cls += " correct";
            else if (idx === picked) cls += " wrong";
          }
          return (
            <button
              key={o}
              type="button"
              className={cls}
              disabled={!!feedback}
              onClick={() => answer(idx)}
            >
              <span className="opt-letter">{String.fromCharCode(65 + idx)}</span>
              {o}
            </button>
          );
        })}
      </div>
      {feedback && (
        <Feedback ok={feedback.ok} text={feedback.text} onNext={next} />
      )}
    </Shell>
  );
}

function TimelineQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const items = useMemo(() => pick(jaartallen, 6), []);
  const sorted = useMemo(
    () => [...items].sort((a, b) => a.sortKey - b.sortKey),
    [items],
  );
  const [order, setOrder] = useState(() => shuffle(items.map((x) => x.id)));
  const [checked, setChecked] = useState(false);
  const [done, setDone] = useState(false);

  const move = (id: string, dir: -1 | 1) => {
    if (checked) return;
    setOrder((prev) => {
      const i = prev.indexOf(id);
      const j = i + dir;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  const check = () => {
    const ok = order.every((id, idx) => id === sorted[idx].id);
    const score = order.filter((id, idx) => id === sorted[idx].id).length;
    recordSession("jaartallen-lijn", score, order.length);
    setChecked(true);
    setDone(ok);
  };

  if (checked) {
    const score = order.filter((id, idx) => id === sorted[idx].id).length;
    return (
      <Shell title="Tijdlijn zetten" onExit={onExit}>
        <p className="lead">Juiste volgorde (oud → nieuw):</p>
        <ol className="timeline-list correct">
          {sorted.map((j) => (
            <li key={j.id}>
              <strong>{j.jaar}</strong> — {j.gebeurtenis}
            </li>
          ))}
        </ol>
        <Result
          correct={score}
          total={order.length}
          onAgain={onAgain}
          onExit={onExit}
        />
        {!done && (
          <p className="hint">
            Jouw volgorde had {order.length - score} fout(en). Leer de jaartallen
            opnieuw met de meerkeuze.
          </p>
        )}
      </Shell>
    );
  }

  return (
    <Shell title="Tijdlijn zetten" onExit={onExit}>
      <p className="lead">Zet van oud (boven) naar nieuw (onder) met de pijlen.</p>
      <ul className="timeline-list">
        {order.map((id) => {
          const j = items.find((x) => x.id === id)!;
          return (
            <li key={id} className="timeline-item">
              <div>
                <strong>{j.gebeurtenis}</strong>
                <span className="muted"> ({j.jaar})</span>
              </div>
              <div className="arrow-btns">
                <button type="button" onClick={() => move(id, -1)} aria-label="Omhoog">
                  ↑
                </button>
                <button type="button" onClick={() => move(id, 1)} aria-label="Omlaag">
                  ↓
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <button type="button" className="btn primary" onClick={check}>
        Controleren
      </button>
    </Shell>
  );
}

function JaartallenMc({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const qs = useMemo(() => {
    return pick(jaartallen, 8).map((j) => {
      const wrongs = pick(
        jaartallen.filter((x) => x.id !== j.id),
        3,
      ).map((x) => x.jaar);
      const opties = shuffle([j.jaar, ...wrongs]);
      return {
        id: j.id,
        vraag: `Wanneer: ${j.gebeurtenis}?`,
        opties,
        juist: opties.indexOf(j.jaar),
        uitleg: `${j.gebeurtenis} → ${j.jaar}`,
      };
    });
  }, []);

  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [done, setDone] = useState(false);
  const q = qs[i];

  if (done) {
    return (
      <Shell title="Meerkeuze: jaartallen" onExit={onExit}>
        <Result
          correct={correct}
          total={qs.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell
      title="Meerkeuze: jaartallen"
      onExit={onExit}
      progress={`${i + 1}/${qs.length}`}
    >
      <p className="question">{q.vraag}</p>
      <div className="options">
        {q.opties.map((o, idx) => (
          <button
            key={o + idx}
            type="button"
            className="option"
            disabled={!!feedback}
            onClick={() => {
              const ok = idx === q.juist;
              if (ok) setCorrect((c) => c + 1);
              setFeedback({ ok, text: q.uitleg });
            }}
          >
            {o}
          </button>
        ))}
      </div>
      {feedback && (
        <Feedback
          ok={feedback.ok}
          text={feedback.text}
          onNext={() => {
            setFeedback(null);
            if (i + 1 >= qs.length) {
              recordSession(
                "mc-jaartallen",
                correct + (feedback.ok ? 1 : 0),
                qs.length,
              );
              // correct already updated if ok; use functional approach
              setDone(true);
            } else setI(i + 1);
          }}
        />
      )}
    </Shell>
  );
}

function OorzaakGevolgQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const round = useMemo(() => pick(oorzakenGevolgen, 6), []);
  const gevolgen = useMemo(
    () => shuffle(round.map((x) => x.gevolg)),
    [round],
  );
  const [sel, setSel] = useState<string | null>(null);
  const [matched, setMatched] = useState<Record<string, string>>({});
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const tryMatch = (gevolg: string) => {
    if (!sel) return;
    const item = round.find((x) => x.id === sel)!;
    if (item.gevolg === gevolg) {
      const next = { ...matched, [sel]: gevolg };
      setMatched(next);
      setSel(null);
      if (Object.keys(next).length === round.length) {
        recordSession("oorzaak-gevolg", round.length - mistakes, round.length);
        setDone(true);
      }
    } else {
      setMistakes((m) => m + 1);
    }
  };

  if (done) {
    return (
      <Shell title="Oorzaken & gevolgen" onExit={onExit}>
        <Result
          correct={Math.max(0, round.length - mistakes)}
          total={round.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell
      title="Oorzaken & gevolgen"
      onExit={onExit}
      illustration={<FarmVillage className="illu" />}
    >
      <p className="lead">Koppel elke oorzaak aan het juiste gevolg.</p>
      <div className="match-grid">
        <div className="match-col">
          <h3 className="col-title">Oorzaak</h3>
          {round.map((x) => (
            <button
              key={x.id}
              type="button"
              disabled={!!matched[x.id]}
              className={`match-chip ${sel === x.id ? "active" : ""} ${matched[x.id] ? "done" : ""}`}
              onClick={() => setSel(x.id)}
            >
              {x.oorzaak}
            </button>
          ))}
        </div>
        <div className="match-col">
          <h3 className="col-title">Gevolg</h3>
          {gevolgen.map((g) => {
            const used = Object.values(matched).includes(g);
            return (
              <button
                key={g}
                type="button"
                disabled={used}
                className={`match-chip def ${used ? "done" : ""}`}
                onClick={() => tryMatch(g)}
              >
                {g}
              </button>
            );
          })}
        </div>
      </div>
    </Shell>
  );
}

function FillBlankQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const items = useMemo(() => shuffle(fillBlanks), []);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [correct, setCorrect] = useState(0);
  const [done, setDone] = useState(false);
  const item = items[i];

  const parts = item.tekst.split(/\{([a-z])\}/g);

  const submit = () => {
    const allOk = item.blanks.every((b) => answers[b.id] === b.juist);
    if (allOk) setCorrect((c) => c + 1);
    setFeedback({ ok: allOk, text: item.uitleg });
  };

  if (done) {
    return (
      <Shell title="Teksten kloppend maken" onExit={onExit}>
        <Result
          correct={correct}
          total={items.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell
      title="Teksten kloppend maken"
      onExit={onExit}
      progress={`${i + 1}/${items.length}`}
    >
      <p className="fill-text">
        {parts.map((part, idx) => {
          if (idx % 2 === 1) {
            const blank = item.blanks.find((b) => b.id === part)!;
            return (
              <select
                key={part + idx}
                className="blank-select"
                disabled={!!feedback}
                value={answers[blank.id] ?? ""}
                onChange={(e) =>
                  setAnswers({ ...answers, [blank.id]: e.target.value })
                }
              >
                <option value="">…</option>
                {blank.opties.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            );
          }
          return <span key={idx}>{part}</span>;
        })}
      </p>
      {!feedback && (
        <button
          type="button"
          className="btn primary"
          onClick={submit}
          disabled={item.blanks.some((b) => !answers[b.id])}
        >
          Controleren
        </button>
      )}
      {feedback && (
        <Feedback
          ok={feedback.ok}
          text={feedback.text}
          onNext={() => {
            setFeedback(null);
            setAnswers({});
            if (i + 1 >= items.length) {
              recordSession("invullen", correct + (feedback.ok ? 1 : 0), items.length);
              setDone(true);
            } else setI(i + 1);
          }}
        />
      )}
    </Shell>
  );
}

function TaakSociaalQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const items = useMemo(() => shuffle(taakOfSociaal), []);
  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [done, setDone] = useState(false);
  const item = items[i];

  if (done) {
    return (
      <Shell title="Taakverdeling of sociaal verschil?" onExit={onExit}>
        <Result
          correct={correct}
          total={items.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  const choose = (cat: string) => {
    const ok = cat === item.categorie;
    if (ok) setCorrect((c) => c + 1);
    setFeedback({
      ok,
      text: ok
        ? `Juist: ${item.categorie}.`
        : `Dit is ${item.categorie}. Taakverdeling = wie doet welk werk. Sociaal verschil = meer respect/rijkdom/macht.`,
    });
  };

  return (
    <Shell
      title="Taakverdeling of sociaal verschil?"
      onExit={onExit}
      progress={`${i + 1}/${items.length}`}
      illustration={<HunterCamp className="illu" />}
    >
      <p className="question">{item.tekst}</p>
      <div className="btn-row wrap">
        <button
          type="button"
          className="btn primary"
          disabled={!!feedback}
          onClick={() => choose("taakverdeling")}
        >
          Taakverdeling
        </button>
        <button
          type="button"
          className="btn primary"
          disabled={!!feedback}
          onClick={() => choose("sociaal verschil")}
        >
          Sociaal verschil
        </button>
      </div>
      {feedback && (
        <Feedback
          ok={feedback.ok}
          text={feedback.text}
          onNext={() => {
            setFeedback(null);
            if (i + 1 >= items.length) {
              recordSession("taak-sociaal", correct + (feedback.ok ? 1 : 0), items.length);
              setDone(true);
            } else setI(i + 1);
          }}
        />
      )}
    </Shell>
  );
}

function SocialeLagenQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const [order, setOrder] = useState(() =>
    shuffle(socialeLagenEgypte.map((x) => x.id)),
  );
  const [checked, setChecked] = useState(false);

  const move = (id: string, dir: -1 | 1) => {
    setOrder((prev) => {
      const i = prev.indexOf(id);
      const j = i + dir;
      if (j < 0 || j >= prev.length) return prev;
      const next = [...prev];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  };

  const correctOrder = [...socialeLagenEgypte].sort((a, b) => a.rang - b.rang);
  const score = checked
    ? order.filter((id, idx) => id === correctOrder[idx].id).length
    : 0;

  if (checked) {
    return (
      <Shell
        title="Egyptische sociale piramide"
        onExit={onExit}
        illustration={<PyramidLayers className="illu" />}
      >
        <p className="lead">Van laag (onder) naar hoog (boven) in jouw lijst = rang 1→5.</p>
        <Result
          correct={score}
          total={order.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell
      title="Egyptische sociale piramide"
      onExit={onExit}
      illustration={<PyramidLayers className="illu" />}
    >
      <p className="lead">Zet van laagste status (boven in de lijst) naar hoogste (onder).</p>
      <ul className="timeline-list">
        {order.map((id) => {
          const item = socialeLagenEgypte.find((x) => x.id === id)!;
          return (
            <li key={id} className="timeline-item">
              <div>{item.laag}</div>
              <div className="arrow-btns">
                <button type="button" onClick={() => move(id, -1)}>
                  ↑
                </button>
                <button type="button" onClick={() => move(id, 1)}>
                  ↓
                </button>
              </div>
            </li>
          );
        })}
      </ul>
      <button
        type="button"
        className="btn primary"
        onClick={() => {
          const s = order.filter((id, idx) => id === correctOrder[idx].id).length;
          recordSession("sociale-lagen", s, order.length);
          setChecked(true);
        }}
      >
        Controleren
      </button>
    </Shell>
  );
}

function NijlQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const [step, setStep] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [done, setDone] = useState(false);

  const qs = useMemo(() => {
    const base = [
      {
        vraag: "Welke kant stroomt de Nijl?",
        opties: ["Noord → zuid", "Zuid → noord (naar de zee)", "Oost → west"],
        juist: 1,
        uitleg:
          "Van de hooglanden in het zuiden naar de Middellandse Zee in het noorden.",
      },
      {
        vraag: "Wat bracht de jaarlijkse overstroming vooral?",
        opties: ["Zout", "Vruchtbaar slib", "IJs"],
        juist: 1,
        uitleg: "Slib maakte de oevers vruchtbaar.",
      },
      {
        vraag: "Wat is irrigatielandbouw?",
        opties: [
          "Alleen hopen op regen",
          "Water sturen met dijken, kanalen en bassins",
          "Alleen vissen",
        ],
        juist: 1,
        uitleg: "Actief water beheren, ook verder van de rivier.",
      },
    ];
    const seasons = nijlSeizoenen.map((s) => {
      const opties = shuffle(nijlSeizoenen.map((x) => x.naam));
      return {
        vraag: `Welk seizoen past hierbij: “${s.beschrijving}”?`,
        opties,
        juist: opties.indexOf(s.naam),
        uitleg: `${s.naam}: ${s.beschrijving}`,
      };
    });
    return [...base, ...seasons];
  }, []);

  if (done) {
    return (
      <Shell title="Nijl & seizoenen" onExit={onExit}>
        <Result
          correct={correct}
          total={qs.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  const q = qs[step];

  return (
    <Shell
      title="Nijl & seizoenen"
      onExit={onExit}
      progress={`${step + 1}/${qs.length}`}
      illustration={
        <>
          <NileScene className="illu" />
          <FloodStages className="illu" />
        </>
      }
    >
      <p className="question">{q.vraag}</p>
      <div className="options">
        {q.opties.map((o, idx) => (
          <button
            key={o}
            type="button"
            className="option"
            disabled={!!feedback}
            onClick={() => {
              const ok = idx === q.juist;
              if (ok) setCorrect((c) => c + 1);
              setFeedback({ ok, text: q.uitleg });
            }}
          >
            {o}
          </button>
        ))}
      </div>
      {feedback && (
        <Feedback
          ok={feedback.ok}
          text={feedback.text}
          onNext={() => {
            setFeedback(null);
            if (step + 1 >= qs.length) {
              recordSession("nijl", correct + (feedback.ok ? 1 : 0), qs.length);
              setDone(true);
            } else setStep(step + 1);
          }}
        />
      )}
    </Shell>
  );
}

function VoorNadeelQuiz({ onExit, onAgain }: { onExit: () => void; onAgain: () => void }) {
  const all = useMemo(
    () =>
      shuffle([
        ...voordelenNadelenLandbouw.voordelen.map((t) => ({
          t,
          cat: "voordeel" as const,
        })),
        ...voordelenNadelenLandbouw.nadelen.map((t) => ({
          t,
          cat: "nadeel" as const,
        })),
      ]),
    [],
  );
  const [i, setI] = useState(0);
  const [correct, setCorrect] = useState(0);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(
    null,
  );
  const [done, setDone] = useState(false);
  const item = all[i];

  if (done) {
    return (
      <Shell title="Landbouw: voor- en nadelen" onExit={onExit}>
        <Result
          correct={correct}
          total={all.length}
          onAgain={onAgain}
          onExit={onExit}
        />
      </Shell>
    );
  }

  return (
    <Shell
      title="Landbouw: voor- en nadelen"
      onExit={onExit}
      progress={`${i + 1}/${all.length}`}
      illustration={<FarmVillage className="illu" />}
    >
      <p className="question">{item.t}</p>
      <div className="btn-row wrap">
        <button
          type="button"
          className="btn primary"
          disabled={!!feedback}
          onClick={() => {
            const ok = item.cat === "voordeel";
            if (ok) setCorrect((c) => c + 1);
            setFeedback({
              ok,
              text: ok ? "Voordeel van landbouw." : "Dit is een nadeel.",
            });
          }}
        >
          Voordeel
        </button>
        <button
          type="button"
          className="btn primary"
          disabled={!!feedback}
          onClick={() => {
            const ok = item.cat === "nadeel";
            if (ok) setCorrect((c) => c + 1);
            setFeedback({
              ok,
              text: ok ? "Nadeel van landbouw." : "Dit is een voordeel.",
            });
          }}
        >
          Nadeel
        </button>
      </div>
      {feedback && (
        <Feedback
          ok={feedback.ok}
          text={feedback.text}
          onNext={() => {
            setFeedback(null);
            if (i + 1 >= all.length) {
              recordSession("voor-nadeel", correct + (feedback.ok ? 1 : 0), all.length);
              setDone(true);
            } else setI(i + 1);
          }}
        />
      )}
    </Shell>
  );
}
