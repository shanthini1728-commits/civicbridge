import { FormEvent, useState } from "react";

const answers: { keys: string[]; en: string; ta: string }[] = [
  { keys: ["emergency", "danger", "fire", "accident", "wire", "shock", "ambulance", "அவசர", "ஆபத்", "தீ", "விபத்து", "மின்"], en: "If anyone is in danger, call 112 now. Ambulance 108, Fire 101. Stay away from loose wires.", ta: "ஆபத்து என்றால் உடனே 112 அழைக்கவும். ஆம்புலன்ஸ் 108, தீயணைப்பு 101. கம்பிகளைத் தொடாதீர்கள்." },
  { keys: ["light", "lamp", "விளக்கு"], en: "For a streetlight, note the pole number, landmark and how long it has been off. Then use the Report form above.", ta: "தெருவிளக்கு: கம்ப எண், அடையாளம், எத்தனை நாட்கள் என்பதைக் குறித்து, மேலே உள்ள படிவத்தில் பதிவு செய்யவும்." },
  { keys: ["garbage", "waste", "trash", "குப்பை"], en: "For garbage, take a photo and note how many days it has been there. Then use the Report form.", ta: "குப்பை: படம் எடுத்து, எத்தனை நாட்கள் என்பதைக் குறித்து, படிவத்தில் பதிவு செய்யவும்." },
  { keys: ["road", "pothole", "சாலை", "பள்ளம்"], en: "For road damage, give the street name and photograph it from a safe spot. Then use the Report form.", ta: "சாலை சேதம்: தெருப் பெயரைக் கூறி, பாதுகாப்பான இடத்திலிருந்து படம் எடுத்து, படிவத்தில் பதிவு செய்யவும்." },
  { keys: ["number", "whatsapp", "contact", "call", "எண்", "தொடர்பு"], en: "Madurai Corporation: call 90039 90030 or WhatsApp 96001 12811.", ta: "மதுரை மாநகராட்சி: 90039 90030 அழைக்கவும் அல்லது WhatsApp 96001 12811." },
  { keys: ["photo", "video", "location", "படம்", "இருப்பிட"], en: "Tap 'Use my current location' in the form. After the draft appears you can add a photo or video and share it.", ta: "படிவத்தில் இருப்பிடப் பொத்தானைத் தட்டவும். வரைவு வந்த பின் படம்/வீடியோ சேர்த்துப் பகிரலாம்." },
];

export default function Shh({ lang }: { lang: "en" | "ta" }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [chat, setChat] = useState<{ me: boolean; text: string }[]>([]);
  const t = (en: string, ta: string) => (lang === "en" ? en : ta);
  function send(e: FormEvent) {
    e.preventDefault();
    if (!q.trim()) return;
    const hit = answers.find(a => a.keys.some(k => q.toLowerCase().includes(k)));
    const reply = hit ? hit[lang] : t("I can help with streetlights, garbage, roads, contacts and photos. In danger, call 112.", "தெருவிளக்கு, குப்பை, சாலை, தொடர்பு எண்கள், படங்கள் பற்றி உதவுவேன். ஆபத்து என்றால் 112.");
    setChat(c => [...c, { me: true, text: q }, { me: false, text: reply }]);
    setQ("");
  }
  return <div className="shh">
    {open && <div className="chat">
      <b>SHH · {t("your civic helper", "உங்கள் உதவியாளர்")}</b>
      <div className="log" aria-live="polite">
        <p>{t("Hi, I'm SHH. What problem do you see?", "வணக்கம், நான் SHH. என்ன பிரச்சனை?")}</p>
        {chat.map((m, i) => <p key={i} className={m.me ? "me" : ""}>{m.text}</p>)}
      </div>
      <form onSubmit={send}><input aria-label={t("Message SHH", "SHH-க்கு செய்தி")} value={q} onChange={e => setQ(e.target.value)} /><button>{t("Send", "அனுப்பு")}</button></form>
    </div>}
    <button type="button" onClick={() => setOpen(!open)} aria-expanded={open}>{open ? "✕" : "💬 SHH"}</button>
  </div>;
}
