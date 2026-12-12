type P = { lang: "en" | "ta" };
type Pair = [string, string];

export function Nav({ lang }: P) {
  const links: [string, Pair][] = [["report", ["Report", "புகார்"]], ["emergency", ["Emergency", "அவசரம்"]], ["guide", ["Guide", "வழிகாட்டி"]], ["faq", ["Questions", "கேள்விகள்"]], ["about", ["About", "பற்றி"]]];
  const i = lang === "en" ? 0 : 1;
  return <nav>{links.map(([id, l]) => <a key={id} href={`#${id}`}>{l[i]}</a>)}</nav>;
}

const numbers: [string, Pair][] = [
  ["112", ["Any emergency", "எந்த அவசரமும்"]], ["108", ["Ambulance", "ஆம்புலன்ஸ்"]], ["101", ["Fire", "தீயணைப்பு"]],
  ["100", ["Police", "காவல்துறை"]], ["181", ["Women's helpline", "பெண்கள் உதவி"]], ["1098", ["Child helpline", "குழந்தைகள் உதவி"]], ["1930", ["Cyber fraud", "இணைய மோசடி"]],
];
const guide: [string, Pair, Pair][] = [
  ["💡", ["Streetlight", "தெருவிளக்கு"], ["Note the pole number, nearest landmark and how many nights it has been off.", "கம்ப எண், அருகிலுள்ள அடையாளம், எத்தனை நாட்கள் எரியவில்லை என்பதைக் குறிப்பிடவும்."]],
  ["🗑️", ["Garbage", "குப்பை"], ["Take a photo and note how many days it has not been collected.", "புகைப்படம் எடுத்து, எத்தனை நாட்களாக அகற்றப்படவில்லை என்பதைக் குறிப்பிடவும்."]],
  ["🚧", ["Road damage", "சாலை சேதம்"], ["Give the street name and size of the damage. Photograph it from a safe spot.", "தெருப் பெயர், சேதத்தின் அளவைக் கூறவும். பாதுகாப்பான இடத்திலிருந்து படம் எடுக்கவும்."]],
];
const safety: Pair[] = [
  ["Stay well away from fallen or exposed electric wires and call for help.", "அறுந்த அல்லது வெளியே தெரியும் மின்கம்பிகளிடமிருந்து விலகி, உதவிக்கு அழைக்கவும்."],
  ["Never enter a drain or manhole.", "வடிகால் அல்லது சாக்கடைக் குழிக்குள் இறங்க வேண்டாம்."],
  ["Do not share your OTP or bank details with anyone about a complaint.", "புகார் தொடர்பாக யாரிடமும் OTP அல்லது வங்கி விவரங்களைப் பகிர வேண்டாம்."],
];
const faq: [Pair, Pair][] = [
  [["Does this site send my complaint?", "இந்தத் தளம் புகாரை அனுப்புமா?"], ["No. It prepares a draft. You send it yourself.", "இல்லை. வரைவு மட்டும் தயாரிக்கும். நீங்களே அனுப்ப வேண்டும்."]],
  [["What should I do after sending?", "அனுப்பிய பின் என்ன செய்வது?"], ["Keep the complaint number and add a follow-up here.", "புகார் எண்ணைக் குறித்து வைத்து, இங்கு பின்தொடர்தல் சேர்க்கவும்."]],
  [["Where is my data kept?", "என் தகவல் எங்கே சேமிக்கப்படும்?"], ["Follow-ups stay in your browser. Report text goes to our server to prepare the draft and is not stored by the app.", "பின்தொடர்தல்கள் உங்கள் உலாவியில் இருக்கும். வரைவு தயாரிக்க புகார் உரை சேவையகத்திற்குச் செல்லும்; செயலி அதைச் சேமிக்காது."]],
];

export default function Extras({ lang }: P) {
  const i = lang === "en" ? 0 : 1;
  const t = (en: string, ta: string) => (i ? ta : en);
  return <>
    <section id="emergency">
      <h2>{t("Emergency numbers", "அவசர எண்கள்")}</h2>
      <p>{t("In danger? Call first, report later. Tap a number on your phone.", "ஆபத்தா? முதலில் அழையுங்கள். எண்ணைத் தட்டவும்.")}</p>
      <div className="grid">{numbers.map(([n, l]) => <a className="card call" key={n} href={`tel:${n}`}><b>{n}</b>{l[i]}</a>)}</div>
    </section>
    <section id="guide">
      <h2>{t("Before you report", "புகார் அளிக்கும் முன்")}</h2>
      <div className="grid">{guide.map(([icon, h, d]) => <div className="card" key={icon}><span className="icon" aria-hidden="true">{icon}</span><b>{h[i]}</b><p>{d[i]}</p></div>)}</div>
      <h2>{t("Stay safe", "பாதுகாப்பாக இருங்கள்")}</h2>
      <ul>{safety.map(s => <li key={s[0]}>{s[i]}</li>)}</ul>
    </section>
    <section id="faq">
      <h2>{t("Common questions", "பொதுவான கேள்விகள்")}</h2>
      {faq.map(([q, a]) => <details key={q[0]}><summary>{q[i]}</summary><p>{a[i]}</p></details>)}
    </section>
    <section id="about">
      <h2>{t("Why CivicBridge", "ஏன் CivicBridge")}</h2>
      <p>{t("Many people see a public problem but do not know whom to tell or how to write it. CivicBridge guides them in English or Tamil: describe, get a draft, follow up.", "பலருக்கு பொதுப் பிரச்சனையை யாரிடம், எப்படிச் சொல்வது என்று தெரியாது. CivicBridge தமிழிலும் ஆங்கிலத்திலும் வழிகாட்டுகிறது.")}</p>
      <p><b>{t("Next:", "அடுத்து:")}</b> {t("AI assistant, photo upload, community map and more issue types.", "AI உதவியாளர், புகைப்படப் பதிவேற்றம், சமூக வரைபடம், மேலும் பல பிரச்சனை வகைகள்.")}</p>
      <p><small>{t("A student project, not an official government website.", "இது மாணவர் திட்டம்; அரசு அதிகாரப்பூர்வ தளம் அல்ல.")}</small></p>
    </section>
  </>;
}
