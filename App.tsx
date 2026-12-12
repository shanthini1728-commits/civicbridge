import { FormEvent, useState } from "react";
import Extras, { Nav } from "./Extras";
import { Media, LocationButton } from "./Attach";
import Shh from "./Shh";

const API = import.meta.env.VITE_API_URL ?? "http://localhost:8000";
type Lang = "en" | "ta";
type Result = { title: string; channel: string; source: string | null; checked: string | null; draft: string };
type Task = { id: number; title: string; location: string; due: string; done: boolean };

const T = {
  en: { head: "Get a street problem in front of the right people", what: "What is wrong?", where: "Where is it?", go: "Prepare complaint", busy: "Preparing…", channel: "Where to report", unverified: "Sample entry, not verified. Confirm before sending.", draft: "Your draft (edit before sending)", copy: "Copy draft", copied: "Draft copied", save: "Add follow-up", tasks: "Your follow-ups", empty: "No follow-ups yet. Prepare a complaint to add one.", done: "Mark resolved", due: "Check on", note: "CivicBridge does not submit complaints for you.", steps: ["Describe", "Review", "Follow up"] },
  ta: { head: "தெருப் பிரச்சனையை உரியவர்களிடம் கொண்டு செல்லுங்கள்", what: "என்ன பிரச்சனை?", where: "எங்கே?", go: "புகார் தயாரி", busy: "தயாராகிறது…", channel: "எங்கு புகார் அளிப்பது", unverified: "மாதிரித் தகவல், சரிபார்க்கப்படவில்லை. அனுப்பும் முன் உறுதி செய்யவும்.", draft: "உங்கள் வரைவு (அனுப்பும் முன் திருத்தவும்)", copy: "வரைவை நகலெடு", copied: "நகலெடுக்கப்பட்டது", save: "பின்தொடர்தல் சேர்", tasks: "உங்கள் பின்தொடர்தல்கள்", empty: "இன்னும் எதுவும் இல்லை. முதலில் ஒரு புகார் தயாரிக்கவும்.", done: "தீர்ந்தது", due: "சரிபார்க்கும் நாள்", note: "CivicBridge உங்கள் சார்பாக புகார் அனுப்பாது.", steps: ["விவரி", "சரிபார்", "பின்தொடர்"] },
};

const load = (): Task[] => { try { return JSON.parse(localStorage.getItem("tasks") ?? "[]"); } catch { return []; } };

export default function App() {
  const [lang, setLang] = useState<Lang>("en");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tasks, setTasks] = useState<Task[]>(load);
  const t = T[lang];
  const step = result ? 1 : tasks.length ? 2 : 0;

  const update = (next: Task[]) => { setTasks(next); try { localStorage.setItem("tasks", JSON.stringify(next)); } catch {} };

  async function submit(e: FormEvent) {
    e.preventDefault(); setBusy(true); setError(""); setResult(null); setCopied(false);
    try {
      const res = await fetch(`${API}/api/analyze`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ description, location, language: lang }) });
      const data = await res.json();
      if (!res.ok) throw new Error(typeof data.detail === "string" ? data.detail : "Check the description and location.");
      setResult(data);
    } catch (err) {
      setError(err instanceof TypeError ? "Cannot reach the server. Start the backend and try again." : (err as Error).message);
    } finally { setBusy(false); }
  }

  function save() {
    const due = new Date(Date.now() + 7 * 864e5).toLocaleDateString("en-IN");
    update([{ id: Date.now(), title: result!.title, location, due, done: false }, ...tasks]);
    setResult(null); setDescription(""); setLocation("");
  }

  return (
    <div lang={lang}>
      <header>
        <strong>CivicBridge</strong>
        <button className="plain" onClick={() => { setLang(lang === "en" ? "ta" : "en"); setResult(null); }}>{lang === "en" ? "தமிழ்" : "English"}</button>
      </header>
      <Nav lang={lang} />
      <main>
        <h1>{t.head}</h1>
        <ol className="route">{t.steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined}>{s}</li>)}</ol>

        <form id="report" onSubmit={submit}>
          <label>{t.what}<textarea required minLength={10} maxLength={1000} rows={4} value={description} onChange={e => setDescription(e.target.value)} /></label>
          <label>{t.where}<input required minLength={3} maxLength={200} value={location} onChange={e => setLocation(e.target.value)} /></label>
          <LocationButton lang={lang} onFound={link => setLocation(v => `${v.replace(/ ?https:\/\/maps\S+/, "")} ${link}`.trim().slice(0, 200))} />
          <Media lang={lang} text={result?.draft ?? `${description}\n${location}`} />
          <button disabled={busy}>{busy ? t.busy : t.go}</button>
          {error && <p role="alert">{error}</p>}
        </form>

        {result && <section aria-live="polite">
          <h2>{result.title}</h2>
          <p>{t.channel}: <b>{result.channel}</b></p>
          {result.source ? <p><a href={result.source}>{result.source}</a> ({result.checked})</p> : <p className="warn">{t.unverified}</p>}
          <label>{t.draft}<textarea rows={11} value={result.draft} onChange={e => { setResult({ ...result, draft: e.target.value }); setCopied(false); }} /></label>
          <button onClick={() => navigator.clipboard.writeText(result.draft).then(() => setCopied(true))}>{copied ? t.copied : t.copy}</button>{" "}
          <button className="plain" onClick={save}>{t.save}</button>
          <p>{t.note}</p>
        </section>}

        <section>
          <h2>{t.tasks}</h2>
          {!tasks.length && <p>{t.empty}</p>}
          {tasks.map(k => <div className="task" key={k.id}>
            <span><b>{k.done ? "✓ " : ""}{k.title}</b><br />{k.location}. {t.due} {k.due}</span>
            {!k.done && <button className="plain" onClick={() => update(tasks.map(x => x.id === k.id ? { ...x, done: true } : x))}>{t.done}</button>}
          </div>)}
        </section>
        <Extras lang={lang} />
        <Shh lang={lang} />
      </main>
    </div>
  );
}
