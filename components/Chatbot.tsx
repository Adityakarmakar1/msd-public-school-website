"use client";
import { useEffect, useRef, useState } from "react";

type Msg = { from: "bot" | "user"; text: string };

const QUICK = [
  "How do I take admission?",
  "What are the school timings?",
  "Where is the school located?",
  "What documents are needed?",
  "Is transport available?",
  "Contact number?",
];

type Lang = "en" | "hi" | "bn";
function detectLang(q: string): Lang {
  if (/[\u0980-\u09FF]/.test(q)) return "bn";
  if (/[\u0900-\u097F]/.test(q)) return "hi";
  if (/\b(kya|kaise|kahan|kab|hai|hain|chahiye|batao|school mein|admission kaise)\b/i.test(q)) return "hi";
  if (/\b(ki|kothay|kobe|ache|chai|bolo|school e|bhorti)\b/i.test(q)) return "bn";
  return "en";
}

const REFUSAL: Record<Lang, string> = {
  en: "I can only help with questions about M.S.D. Public School — admission, timings, transport, facilities, documents and contact. Please ask something about the school. 🙏",
  hi: "Main sirf M.S.D. Public School se jude sawalon mein madad kar sakta hoon — admission, timings, transport, facilities, documents aur contact. Kripya school ke baare mein kuch poochhiye. 🙏",
  bn: "Ami shudhu M.S.D. Public School somporke proshne sahajyo korte pari — bhorti, somoy, transport, subidha, documents ebong jogajog. Dayakore school somporke kichu jigges korun. 🙏",
};

const RULES: { keys: RegExp; answer: string }[] = [
  { keys: /admission|bhorti|ভর্তি|प्रवेश|दाखिला|enrol|register|registration/i,
    answer: "Admission: registration opens in December for the session starting in April. There is a test and interview, and admission is on merit (no test for Nursery). You can start from the Admission page on this website, or call +91-8439359002." },
  { keys: /document|certificate|कागज़|কাগজ|papers|birth/i,
    answer: "Documents usually needed: birth certificate, previous school report card, transfer certificate (for higher classes), Aadhaar copies of student and parents, and passport-size photographs. Please confirm the exact list with the school office at +91-8439359002." },
  { keys: /timing|time|hours|समय|সময়|somoy|kab khulta|when.*open|schedule/i,
    answer: "School timings: Classes I–VIII run 7:20 AM–1:20 PM in summer and 7:50 AM–1:50 PM in winter. Office hours are Monday–Friday 9:00 AM–3:00 PM, Saturday 9:00 AM–12:00 PM." },
  { keys: /where|location|address|kahan|kothay|पता|ঠিকানা|reach|direction/i,
    answer: "M.S.D. Public School is on Muzaffarnagar–Saharanpur Road, Sidki, Saharanpur, Uttar Pradesh. You can also open the Contact page on this website for details." },
  { keys: /transport|bus|बस|বাস|vehicle|route/i,
    answer: "Yes, the school runs its own buses with GPRS tracking for student safety. For routes and stops near your home, please call +91-8439359002." },
  { keys: /phone|contact|number|call|फोन|যোগাযোগ|jogajog|email|mail/i,
    answer: "You can reach the school at +91-8439359002. Office hours: Monday–Friday 9:00 AM–3:00 PM, Saturday 9:00 AM–12:00 PM." },
  { keys: /fee|fees|फीस|বেতন|beton|cost|charge/i,
    answer: "The fee structure is published in the Mandatory Public Disclosure section of this website. For the current session's exact fees, please call the school office at +91-8439359002." },
  { keys: /principal|प्रधानाचार्य|অধ্যক্ষ|head/i,
    answer: "The Principal of M.S.D. Public School is Minakshi Dhiman (MA, B.Ed). The Vice Principal is Shubham Tyagi (B.Com)." },
  { keys: /cbse|affiliation|board|मान्यता|স্বীকৃতি/i,
    answer: "The school is affiliated to CBSE. Affiliation number 2134233, school code 80187. Full details are in the Mandatory Public Disclosure section." },
  { keys: /lab|science|computer|library|पुस्तकालय|লাইব্রেরি|facility|facilities|infrastructure|campus/i,
    answer: "Campus facilities include separate Physics, Chemistry and Biology labs, a Wi-Fi computer lab, a well-stocked library and reading room, and spacious classrooms for 45 students. See the Campus section on the homepage." },
  { keys: /class|classes|nursery|age|umar|বয়স|कक्षा|which standard/i,
    answer: "The school runs classes from the early years through senior secondary under CBSE. For admission age criteria for a specific class, please call +91-8439359002." },
  { keys: /rule|rules|uniform|discipline|नियम|নিয়ম/i,
    answer: "School rules and the request to parents are listed on the School Rules page of this website." },
  { keys: /gallery|photo|तस्वीर|ছবি|chobi/i,
    answer: "You can see school life photos in the Gallery section of this website." },
  { keys: /result|board result|परिणाम|ফলাফল/i,
    answer: "Board results are part of the Mandatory Public Disclosure on this website. For the latest information, please contact the school office at +91-8439359002." },
  { keys: /motto|vision|mission|aim/i,
    answer: "The school motto is “Enter to Learn, Depart to Serve”. Vision, mission and aims are on the About page." },
  { keys: /teacher|staff|शिक्षक|শিক্ষক|faculty/i,
    answer: "The school has a committed, well-qualified staff of around 51 teachers. The full staff list is in the Mandatory Public Disclosure section." },
  { keys: /school|msd|m\.s\.d|विद्यालय|স্কুল|স্কুলে/i,
    answer: "M.S.D. Public School, Sidki (Saharanpur) is a CBSE-affiliated school — “Enter to Learn, Depart to Serve”. Ask me about admission, timings, transport, facilities, documents or contact." },
];

function answerFor(q: string): string {
  for (const r of RULES) if (r.keys.test(q)) return r.answer;
  return REFUSAL[detectLang(q)];
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Namaste! 🙏 I'm the M.S.D. Public School assistant. Ask me anything about the school — in English, Hindi, Bengali or any language you like." },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [compact, setCompact] = useState(false);
  const [flying, setFlying] = useState<number | null>(null);
  const [asked, setAsked] = useState<string[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const [closing, setClosing] = useState(false);
  const [settled, setSettled] = useState(false);

  const genie = (reverse: boolean, done?: () => void) => {
    const panel = panelRef.current; const btn = btnRef.current;
    if (!panel || !btn) { done?.(); return; }
    const p = panel.getBoundingClientRect(); const b = btn.getBoundingClientRect();
    const dx = (b.left + b.width / 2) - (p.right - 34);
    const dy = (b.top + b.height / 2) - (p.bottom - 10);
    const frames: Keyframe[] = [
      { transform: `translate3d(${dx}px,${dy}px,0) scale(.07,.045)`, opacity: .6 },
      { transform: `translate3d(${dx * .42}px,${dy * .34}px,0) scale(.58,1.05)`, opacity: 1, offset: .48 },
      { transform: `translate3d(${dx * .1}px,${dy * .06}px,0) scale(1.035,.975)`, opacity: 1, offset: .74 },
      { transform: "translate3d(0,0,0) scale(1)", opacity: 1 },
    ];
    const use = reverse
      ? [...frames].reverse().map((f, i, a) => ({ ...f, offset: i / (a.length - 1) }))
      : frames;
    document.body.classList.add("chat-animating");
    panel.classList.add("morphing");
    panel.style.backdropFilter = "none";
    (panel.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = "none";
    const restore = () => { document.body.classList.remove("chat-animating"); panel.classList.remove("morphing"); panel.style.backdropFilter = ""; (panel.style as CSSStyleDeclaration & { webkitBackdropFilter?: string }).webkitBackdropFilter = ""; };
    try {
      const anim = panel.animate(use,
        { duration: reverse ? 300 : 390, easing: reverse ? "cubic-bezier(.5,0,.75,.4)" : "cubic-bezier(.34,1.3,.4,1)", fill: "forwards" });
      anim.onfinish = () => { restore(); done?.(); };
      window.setTimeout(() => { restore(); done?.(); }, reverse ? 380 : 470);
    } catch { restore(); done?.(); }
  };

  const toggle = () => {
    if (!open) { setSettled(false); setOpen(true); requestAnimationFrame(() => genie(false, () => setSettled(true))); }
    else if (!closing) {
      setClosing(true);
      let finished = false;
      genie(true, () => { if (!finished) { finished = true; setOpen(false); setClosing(false); } });
    }
  };

  useEffect(() => {
    if (msgs.length <= 1 && !typing) return;
    bodyRef.current?.scrollTo({ top: bodyRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  const askFromChip = (q: string, i: number, ev: React.MouseEvent<HTMLButtonElement>) => {
    if (flying !== null) return;
    setFlying(i);
    const btn = ev.currentTarget;
    const from = btn.getBoundingClientRect();
    const body = bodyRef.current?.getBoundingClientRect();
    const clone = btn.cloneNode(true) as HTMLElement;
    clone.className = "chip-clone";
    Object.assign(clone.style, {
      left: `${from.left}px`, top: `${from.top}px`, width: `${from.width}px`, height: `${from.height}px`,
    });
    document.body.appendChild(clone);
    const targetW = Math.min(from.width + 26, 300);
    const targetX = body ? body.right - targetW - 16 : from.left + 60;
    const targetY = body ? body.bottom - 58 : from.top - 160;
    const dx = targetX - from.left;
    const dy = targetY - from.top;
    const anim = clone.animate([
      { transform: "translate(0,0) scale(1)", background: "linear-gradient(145deg,rgba(255,255,255,.9),rgba(247,223,167,.75))", color: "#102A42", borderRadius: "999px", width: `${from.width}px`, opacity: 1 },
      { transform: `translate(${dx * 0.55}px,${dy - 64}px) scale(1.07) rotate(-2deg)`, background: "linear-gradient(145deg,#8a6a2a,#3d4a63)", color: "#FFF6DE", borderRadius: "26px 26px 10px 26px", width: `${(from.width + targetW) / 2}px`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px,${dy}px) scale(1) rotate(0deg)`, background: "linear-gradient(145deg,#16324f,#0B1F33)", color: "#FFF6DE", borderRadius: "22px 22px 8px 22px", width: `${targetW}px`, opacity: 1 },
    ], { duration: 640, easing: "cubic-bezier(.34,1.25,.4,1)", fill: "forwards" });
    anim.onfinish = () => {
      ask(q); setCompact(true); setFlying(null);
      clone.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 180, fill: "forwards" }).onfinish = () => clone.remove();
    };
  };

  const ask = (raw: string) => {
    const q = raw.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setAsked((a) => [...a, q]);
    setInput("");
    setTyping(true);
    window.setTimeout(() => {
      setMsgs((m) => [...m, { from: "bot", text: answerFor(q) }]);
      setTyping(false);
    }, 650);
  };

  return (
    <>
      <nav className="side-dock" aria-label="Quick actions">
        <button ref={btnRef} type="button" className="dock-ai" aria-label="Ask the school assistant" aria-expanded={open} onClick={toggle}>
          {open ? "✕" : "✦"}
        </button>
        <a className="dock-gold" href="/admission/" aria-label="Admission">→</a>
        <a href="/gallery/" aria-label="Gallery">▦</a>
      </nav>
      {open && (
        <section ref={panelRef} className={`chat-panel genie${settled ? " settled" : ""}`} role="dialog" aria-label="M.S.D. Public School assistant">
          <header className="chat-head">
            <img src="/media/msd/emblem.webp" alt="" width={38} height={38} />
            <div>
              <strong>School Assistant</strong>
              <span>M.S.D. Public School · Sidki</span>
            </div>
            <button type="button" aria-label="Close chat" onClick={toggle}>✕</button>
          </header>
          <div className="chat-body" ref={bodyRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`chat-msg ${m.from}`}>{m.text}</div>
            ))}
            {typing && <div className="chat-msg bot typing"><span /><span /><span /></div>}
          </div>
          <div className={`chat-chips${compact ? " compact" : ""}${flying !== null ? " vanishing" : ""}`} aria-label="Suggested questions">
            {QUICK.filter((q) => !compact || !asked.includes(q)).map((q, i) => (
              <button key={q} type="button" className={flying === i ? "flying" : ""} style={{ animationDelay: `${i * 0.35}s`, transitionDelay: flying !== null && flying !== i ? `${i * 45}ms` : "0ms" }} onClick={(e) => askFromChip(q, i, e)}>{q}</button>
            ))}
          </div>
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); ask(input); }}>
            <input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask about the school…" aria-label="Ask about the school" />
            <button type="submit" aria-label="Send">↑</button>
          </form>
        </section>
      )}
    </>
  );
}
