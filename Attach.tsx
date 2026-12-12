import { useEffect, useState } from "react";
type Lang = "en" | "ta";

export function LocationButton({ lang, onFound }: { lang: Lang; onFound: (link: string) => void }) {
  const [msg, setMsg] = useState("");
  const t = (en: string, ta: string) => (lang === "en" ? en : ta);
  function find() {
    if (!navigator.geolocation) return setMsg(t("Location is not supported here.", "இருப்பிட வசதி இல்லை."));
    setMsg(t("Finding you…", "தேடுகிறது…"));
    navigator.geolocation.getCurrentPosition(
      p => { onFound(`https://maps.google.com/?q=${p.coords.latitude.toFixed(6)},${p.coords.longitude.toFixed(6)}`); setMsg(t("Location added.", "இருப்பிடம் சேர்க்கப்பட்டது.")); },
      () => setMsg(t("Could not get your location. Allow access or type it.", "இருப்பிடம் கிடைக்கவில்லை. அனுமதி அளிக்கவும் அல்லது தட்டச்சு செய்யவும்.")),
      { enableHighAccuracy: true, timeout: 10000 });
  }
  return <p><button type="button" className="plain" onClick={find}>📍 {t("Use my current location", "என் தற்போதைய இருப்பிடம்")}</button> <span role="status">{msg}</span></p>;
}

export function Media({ lang, text }: { lang: Lang; text: string }) {
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [msg, setMsg] = useState("");
  const t = (en: string, ta: string) => (lang === "en" ? en : ta);
  useEffect(() => {
    if (!file) return setUrl("");
    const next = URL.createObjectURL(file);
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);
  async function share() {
    const data: ShareData = file ? { text, files: [file] } : { text };
    if (!navigator.share || (file && !navigator.canShare?.(data)))
      return setMsg(t("Sharing isn't supported here. Use the WhatsApp button and attach the file there.", "இங்கு பகிர முடியாது. WhatsApp பொத்தானைப் பயன்படுத்தி கோப்பை இணைக்கவும்."));
    try { await navigator.share(data); } catch { /* user closed the share sheet */ }
  }
  return <div className="attach">
    <label>{t("Add a photo or video", "புகைப்படம் அல்லது வீடியோ சேர்")}
      <input type="file" accept="image/*,video/*" onChange={e => { setFile(e.target.files?.[0] ?? null); setMsg(""); }} /></label>
    {url && (file!.type.startsWith("video") ? <video src={url} controls /> : <img src={url} alt={t("Selected photo", "தேர்ந்த படம்")} />)}
    <p><button type="button" onClick={share}>{t("Share report", "புகாரைப் பகிர்")}</button>{" "}
      <a className="wa" href={`https://wa.me/919600112811?text=${encodeURIComponent(text)}`} target="_blank" rel="noreferrer">{t("Open Corporation WhatsApp", "மாநகராட்சி WhatsApp")}</a></p>
    <p role="status">{msg}</p>
  </div>;
}
