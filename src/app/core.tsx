import { useEffect, useMemo, useRef, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { money, products } from "./data";
import { useStore } from "./store";
import { Icon, PageHead } from "./ui";

const roomTypes = ["פינה בבית", "חדר אחד", "בית שלם", "משרד", "חנות", "מסעדה", "מספרה / מכון יופי", "פריט בודד"];

export function SimpleHome() {
  const navigate = useNavigate();
  return <div className="content simple-home">
    <section className="simple-hero">
      <div className="simple-hero-copy">
        <span className="simple-kicker">SPACORA AI</span>
        <h1>מתכננים. מעצבים.<br /><em>מדייקים.</em></h1>
        <p>מזמינים ומגשימים את כל החלומות שלכם — במקום אחד.</p>
        <div className="hero-actions">
          <button className="primary hero-primary" onClick={() => navigate("/new-project")}>עיצוב חדש <Icon name="arrow" /></button>
          <button className="secondary" onClick={() => navigate("/projects/apartment")}>לצפייה בדוגמה</button>
        </div>
        <small><Icon name="check" size={15} /> פינה, חדר, בית שלם או עסק</small>
      </div>
      <div className="simple-hero-image">
        <img src="/assets/spacora-hero.png" alt="סלון אדריכלי בגוונים טבעיים" />
        <button className="hero-hotspot sofa" onClick={() => navigate("/product/lune")}><span>ספה</span><small>{money(8900)}</small></button>
        <button className="hero-hotspot table" onClick={() => navigate("/product/travertine")}><span>שולחן</span><small>{money(4850)}</small></button>
        <button className="hero-hotspot rug" onClick={() => navigate("/product/soft-rug")}><span>שטיח</span><small>{money(2380)}</small></button>
        <div><strong>לחצו על מוצר בחלל</strong><span>לפרטים, מחיר וחלופות</span></div>
      </div>
    </section>

    <section className="home-purpose">
      <div><span>מה זה SPACORA?</span><h2>מעיצוב החלל ועד להזמנה — במקום אחד.</h2><p>מעלים תמונה או סרטון, מאמתים מידות ומספרים לנו איך אתם חיים. המערכת בונה עיצוב מלא לפי הסגנון והתקציב שלכם.</p></div>
      <div className="purpose-points">
        <span><Icon name="sparkles" /><b>מקבלים עיצוב מלא</b><small>רהיטים, תאורה, אחסון ואקססוריז</small></span>
        <span><Icon name="grid" /><b>רואים כל מוצר</b><small>פרטים, מידות, מחיר וחלופות</small></span>
        <span><Icon name="cart" /><b>משנים ומזמינים</b><small>המחיר מתעדכן בכל שינוי</small></span>
      </div>
    </section>

    <section className="home-benefits">
      <div className="section-head"><div><span className="simple-kicker">למה SPACORA?</span><h2>במקום להתרוצץ בין חנויות — הכול מתחבר כאן.</h2><p>עיצוב, מוצרים, תקציב והזמנה בתהליך אחד ברור.</p></div></div>
      <div className="benefits-grid">
        <article><Icon name="grid" /><h3>כל הרהיטים במקום אחד</h3><p>משווים ובוחרים ריהוט, תאורה ואקססוריז מקטלוג אחד.</p></article>
        <article><Icon name="palette" /><h3>הכול באמת מתאים</h3><p>כל פריט נבחר כחלק מאותו סגנון, צבעים וחומרים.</p></article>
        <article><Icon name="image" /><h3>רואים לפני שמזמינים</h3><p>נכנסים להדמיה ומבינים איך כל החלל ייראה יחד.</p></article>
        <article><Icon name="budget" /><h3>תשלום מרוכז</h3><p>סל אחד וסיכום מחיר אחד, במקום תשלומים מפוזרים.</p></article>
        <article><Icon name="orders" /><h3>אספקה מתואמת</h3><p>ההזמנות מתואמות למועד מרוכז ככל שניתן ובהתאם לזמינות.</p></article>
        <article><Icon name="message" /><h3>בלי לרדוף אחרי ספקים</h3><p>נקודת קשר אחת למוצרים, שינויים, עדכונים ושאלות.</p></article>
      </div>
    </section>

    <section className="simple-process compact">
      <div><Icon name="image" /><span><strong>מעלים</strong> תמונה או סרטון</span></div>
      <i />
      <div><Icon name="ruler" /><span><strong>מאמתים</strong> מידות ותקציב</span></div>
      <i />
      <div><Icon name="sparkles" /><span><strong>מקבלים</strong> עיצוב מלא</span></div>
    </section>
    <p className="home-style-note">אפשר לעצב חדר אחד, או ליצור שפה אחידה לכל הבית — עם טאץ׳ אישי שמתאים לכל חלל.</p>

    <DemoVideos />
  </div>;
}

const demoScenarios = [
  { id: "teen-room", title: "חדר לנער בן 18", subtitle: "שינה, לימודים ואירוח חברים", image: "/assets/teen-bedroom.png", budget: 32000, prompt: "חדר לנער בן 18 שמשמש לשינה, לימודים, מחשב ואירוח חברים. צריך מיטה רחבה, שולחן עבודה נוח, אחסון סגור ומראה בוגר.", tags: ["בן 18", "לימודים ומחשב", "אירוח חברים"], measurements: ["3.60 מ׳", "4.10 מ׳", "2.80 מ׳"], style: "מודרני בוגר, עץ טבעי, אפור עמוק ותאורה חמה", productIds: ["cloud-bed", "grow-desk", "linea-wardrobe"], hotspots: [{ x: 25, y: 68 }, { x: 79, y: 39 }, { x: 50, y: 31 }] },
  { id: "girl-room", title: "חדר לילדה בת 9", subtitle: "חדר שגדל יחד איתה", image: "/assets/girl-bedroom.png", budget: 28000, prompt: "חדר שינה לילדה בת 9. צריך שולחן לימודים שגדל איתה, תאורה טובה, הרבה אחסון ומראה אלגנטי בבז׳, לבן וקצת ורוד.", tags: ["בת 9", "שולחן מתכוונן", "הרבה אחסון"], measurements: ["3.20 מ׳", "3.80 מ׳", "2.75 מ׳"], style: "אלגנטי ומואר, בז׳–לבן עם נגיעות ורוד", productIds: ["noya-bed", "grow-desk", "linea-wardrobe"], hotspots: [{ x: 25, y: 67 }, { x: 82, y: 48 }, { x: 49, y: 35 }] },
  { id: "home-office", title: "חדר עבודה בבית", subtitle: "עבודה שקטה לאורך היום", image: "/assets/home-office.png", budget: 24000, prompt: "חדר עבודה ביתי לשני ימי עבודה מלאים בשבוע. חשוב שיהיו שולחן ארגונומי, תאורת עבודה, רקע מסודר לשיחות וידאו ואחסון למסמכים.", tags: ["עבודה מהבית", "שיחות וידאו", "אחסון מסמכים"], measurements: ["2.80 מ׳", "3.40 מ׳", "2.70 מ׳"], style: "נקי ושקט, אלון בהיר, לבן וירוק עמוק", productIds: ["grow-desk", "linen-chair", "arc-lamp"], hotspots: [{ x: 45, y: 63 }, { x: 55, y: 69 }, { x: 24, y: 35 }] },
  { id: "master-room", title: "חדר הורים", subtitle: "רגוע, אלגנטי ומסודר", image: "/assets/master-bedroom.png", budget: 48000, prompt: "חדר הורים רגוע ואלגנטי עם מיטת King, תאורה רכה לקריאה, ארון גדול, שטיח נעים והרבה אחסון בלי להעמיס על החלל.", tags: ["זוג", "מיטת King", "אחסון שקט"], measurements: ["4.10 מ׳", "4.60 מ׳", "2.85 מ׳"], style: "Quiet Luxury בגווני אבן, שמנת ועץ טבעי", productIds: ["cloud-bed", "linea-wardrobe", "soft-rug"], hotspots: [{ x: 42, y: 61 }, { x: 81, y: 39 }, { x: 50, y: 85 }] },
  { id: "beauty-salon", title: "סלון יופי משולב", subtitle: "קוסמטיקאית, 3 ספרים ו־2 מניקוריסטיות", image: "/assets/beauty-salon.png", budget: 185000, prompt: "סלון יופי עם חדר לקוסמטיקאית, שלוש עמדות ספר ושתי עמדות ציפורניים. חשוב שיהיו מעברים נוחים, פרטיות, אחסון לציוד ותאורת עבודה מדויקת.", tags: ["6 אנשי צוות", "3 אזורי עבודה", "קבלת לקוחות"], measurements: ["9.20 מ׳", "14.50 מ׳", "3.20 מ׳"], style: "יוקרתי ונקי, שמנת, אבן, ורוד מעושן וירוק עמוק", productIds: ["salon-chair", "nail-station", "treatment-bed"], hotspots: [{ x: 81, y: 56 }, { x: 31, y: 62 }, { x: 12, y: 50 }] },
];

function DemoVideos() {
  const [scenario, setScenario] = useState(0);
  const [scene, setScene] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [demoProductId, setDemoProductId] = useState("cloud-bed");
  const demo = demoScenarios[scenario];
  const demoProduct = products.find((product) => product.id === demoProductId) || products[0];
  const demoProductIds = demo.productIds;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => setScene((value) => (value + 1) % 4), 2400);
    return () => window.clearInterval(timer);
  }, [playing, scenario]);
  const choose = (index: number) => { setScenario(index); setScene(0); setDemoProductId(demoScenarios[index].productIds[0]); setPlaying(true); };
  return <section className="demo-videos">
    <div className="section-head">
      <div><h2>כך זה עובד</h2><p>מהצילום ועד לעיצוב שאפשר לשנות.</p></div>
      <span className="demo-video-label"><i /> הדמיית מסך אינטראקטיבית</span>
    </div>
    <div className="demo-video-layout">
      <div className="demo-player">
        <div className="demo-browser-bar"><i /><i /><i /><span>app.spacora.design</span></div>
        <div className={`demo-scene scene-${scene}`}>
          {scene === 0 && <div className="demo-form-screen">
            <div className="demo-mini-step">שלב 3 מתוך 5</div><h3>איך משתמשים בחלל ביום־יום?</h3>
            <label>ספרו לנו על החלל<div className="demo-typing">{demo.prompt}<b /></div></label>
            <div className="demo-choice-row">{demo.tags.map((tag, index) => <span className={index === 0 ? "selected" : ""} key={tag}>{tag}</span>)}</div>
            <button>המשך</button><div className="fake-cursor"><Icon name="arrow" size={13} /></div>
          </div>}
          {scene === 1 && <div className="demo-measure-screen">
            <Icon name="ruler" size={32} /><h3>המידות אומתו</h3>
            <div><span>רוחב<strong>{demo.measurements[0]}</strong></span><span>אורך<strong>{demo.measurements[1]}</strong></span><span>גובה<strong>{demo.measurements[2]}</strong></span></div>
            <p><Icon name="check" /> המדידות נבדקו מול הלקוח</p>
          </div>}
          {scene === 2 && <div className="demo-generating">
            <div className="generation-image"><img src={demo.image} alt="" /><span /></div>
            <div className="generating-orb"><Icon name="sparkles" size={25} /></div>
            <h3>מרכיבים את העיצוב שלכם</h3><p>{demo.style} · ריהוט, תאורה ואחסון עד {money(demo.budget)}</p>
            <div className="generation-progress"><i /></div>
          </div>}
          {scene === 3 && <div className="demo-result-screen">
            <img src={demo.image} alt={`עיצוב לדוגמה — ${demo.title}`} />
            {demoProductIds.map((productId, index) => { const item = products.find((product) => product.id === productId); const position = demo.hotspots[index]; return <button aria-label={`פתיחת פרטי ${item?.name}`} style={{ right: `${position.x}%`, top: `${position.y}%` }} className={`mini-hotspot ${demoProductId === productId ? "active" : ""}`} onClick={() => { setDemoProductId(productId); setPlaying(false); }} key={productId}>{item?.category}</button>; })}
            <div className="demo-product-pop"><img src={demoProduct.image} alt={demoProduct.name} /><span><strong>{demoProduct.name}</strong><small>{demoProduct.material} · {money(demoProduct.price)}</small></span><Link to={`/product/${demoProduct.id}`}>כל הפרטים</Link></div>
            <div className="demo-live-total"><span>מחיר העיצוב</span><strong>{money(Math.round(demo.budget * .84))}</strong><small>בתוך התקציב</small></div>
          </div>}
        </div>
        <div className="demo-controls">
          <button className="play-control" onClick={() => setPlaying(!playing)} aria-label={playing ? "עצירת ההדגמה" : "הפעלת ההדגמה"}>{playing ? "Ⅱ" : "▶"}</button>
          <div className="demo-timeline">{["ממלאים פרטים", "מאמתים מידות", "יוצרים עיצוב", "משנים מוצרים"].map((label, i) => <button className={scene === i ? "active" : ""} onClick={() => { setScene(i); setPlaying(false); }} key={label}><i /><span>{label}</span></button>)}</div>
          <span>00:{String((scene + 1) * 6).padStart(2, "0")}</span>
        </div>
      </div>
      <aside className="demo-playlist">
        <h3>בחרו דוגמה</h3>
        {demoScenarios.map((item, i) => <button className={scenario === i ? "active" : ""} onClick={() => choose(i)} key={item.id}><div><img src={item.image} alt="" /><span className="play-icon">▶</span></div><span><strong>{item.title}</strong><small>{item.subtitle}</small></span><b>0:24</b></button>)}
        <Link to="/new-project">עכשיו תורכם — מתחילים לעצב <Icon name="arrow" /></Link>
      </aside>
    </div>
  </section>;
}

const steps = ["מה מעצבים?", "החלל והמידות", "החיים בחלל", "סגנון ותקציב", "יוצרים עיצוב"];
const stepIdeas = [
  [
    { title: "פינה שלא מנוצלת", text: "נהפוך אותה לפינת קריאה, עבודה או אירוח", value: "פינה בבית" },
    { title: "חדר רב־שימושי", text: "עבודה ביום ואירוח בלילה", value: "חדר אחד" },
    { title: "שפה לכל הבית", text: "קו אחד שמחבר בין כל החללים", value: "בית שלם" },
  ],
  [
    { title: "צלמו גם את הפתחים", text: "דלתות וחלונות משפיעים על כל התכנון", value: "חשוב להתחשב בכל הפתחים ובכיוון האור" },
    { title: "סמנו מה נשאר", text: "צלמו רהיטים קיימים שנרצה לשלב", value: "לשלב ריהוט קיים בתוך העיצוב" },
    { title: "בדקו את האור", text: "תמונה בבוקר ובערב עוזרת לתכנן תאורה", value: "לתכנן תאורה טבעית ומלאכותית" },
  ],
  [
    { title: "אירוח בלי עומס", text: "מקומות ישיבה נשלפים ואחסון נסתר", value: "חשוב לי לארח בנוחות, עם פתרונות גמישים ואחסון נסתר." },
    { title: "חיים עם ילדים", text: "בדים רחיצים, פינות רכות ומקום למשחק", value: "החלל משמש ילדים וצריך להיות בטוח, עמיד וקל לניקוי." },
    { title: "גם עבודה מהבית", text: "פינה שקטה שנעלמת בסוף היום", value: "אני צריך גם מקום עבודה שקט שמשתלב בחלל ולא משתלט עליו." },
  ],
  [
    { title: "מלון בוטיק בבית", text: "אבן, טקסטיל ותאורה שכבתית", value: "יוקרתי" },
    { title: "טבע שקט", text: "עץ, פשתן, ירוק וצורות אורגניות", value: "אורגני" },
    { title: "חם אבל נקי", text: "שמנת, עץ וקווים מינימליסטיים", value: "מודרני חם" },
  ],
  [
    { title: "נגרות שמסדרת הכול", text: "אחסון מקיר לקיר שנראה חלק מהאדריכלות", value: "להוסיף נגרות ואחסון נסתר כחלק מהאדריכלות." },
    { title: "תאורה שמשנה אווירה", text: "כללית, עבודה ואווירה בשלושה מעגלים", value: "להוסיף תכנון תאורה שכבתית עם כמה מצבים." },
    { title: "הטאץ׳ האחרון", text: "אמנות, וילונות, צמחייה וטקסטיל", value: "להשלים את החלל עם אמנות, וילונות, צמחייה וטקסטיל." },
  ],
];

export function SimpleNewProject() {
  const navigate = useNavigate();
  const { notify } = useStore();
  const fileRef = useRef<HTMLInputElement>(null);
  const [step, setStep] = useState(0);
  const [files, setFiles] = useState<string[]>([]);
  const [form, setForm] = useState({
    type: "חדר אחד", width: "", length: "", height: "", verified: false,
    use: "", people: "2–4", style: "מודרני חם", budget: 35000, existing: false, notes: "",
    designPlan: "בסיס אחיד עם טאץ׳ לכל חדר", extras: ["תאורה", "טקסטיל", "אחסון"] as string[],
    household: "3–4", hosting: "פעם בשבוע", guests: "6–10",
    activities: ["בישול", "אירוח", "זמן משפחתי"] as string[],
    priorities: ["אחסון", "קל לניקוי"] as string[],
    kitchenUse: "מבשל/ת כל יום",
  });
  const upload = (list: FileList | null) => list && setFiles(Array.from(list).map((f) => f.name));
  const toggleExtra = (name: string) => setForm((current) => ({ ...current, extras: current.extras.includes(name) ? current.extras.filter((item) => item !== name) : [...current.extras, name] }));
  const toggleLifestyle = (field: "activities" | "priorities", name: string) => setForm((current) => ({ ...current, [field]: current[field].includes(name) ? current[field].filter((item) => item !== name) : [...current[field], name] }));
  const applyIdea = (value: string) => {
    if (step === 0) setForm((current) => ({ ...current, type: value }));
    else if (step === 2) setForm((current) => ({ ...current, use: value }));
    else if (step === 3) setForm((current) => ({ ...current, style: value }));
    else setForm((current) => ({ ...current, notes: [current.notes, value].filter(Boolean).join(" ") }));
    notify("הרעיון נוסף לבקשות שלכם");
  };
  return <div className="content simple-wizard">
    <PageHead eyebrow={`שלב ${step + 1} מתוך 5`} title="בואו נעצב את החלל שלכם" text="שאלות קצרות בלבד. תמיד אפשר לחזור ולשנות." />
    <div className="simple-stepper">{steps.map((x, i) => <button onClick={() => i <= step && setStep(i)} className={i === step ? "active" : i < step ? "done" : ""} key={x}><i>{i < step ? "✓" : i + 1}</i><span>{x}</span></button>)}</div>
    <section className="simple-wizard-card">
      {step === 0 && <><h2>מה תרצו לעצב?</h2><p>אפשר להתחיל בקטן ולהוסיף חללים בהמשך.</p><div className="type-grid">{roomTypes.map((x) => <button className={form.type === x ? "selected" : ""} onClick={() => setForm({ ...form, type: x })} key={x}>{x}{form.type === x && <Icon name="check" />}</button>)}</div><div className="design-plan"><span>איך לחבר בין החללים?</span>{["סגנון אחיד לכל הבית", "בסיס אחיד עם טאץ׳ לכל חדר", "כל חדר בפני עצמו"].map((option) => <button className={form.designPlan === option ? "selected" : ""} onClick={() => setForm({ ...form, designPlan: option })} key={option}><Icon name={form.designPlan === option ? "check" : "grid"} size={15} /><span><strong>{option}</strong><small>{option === "סגנון אחיד לכל הבית" ? "אותם צבעים, חומרים ושפה עיצובית" : option === "כל חדר בפני עצמו" ? "סגנון עצמאי לפי מי שמשתמש בחדר" : "חומרים משותפים עם אופי ייחודי בכל חלל"}</small></span></button>)}</div></>}
      {step === 1 && <><h2>נכיר את החלל</h2><p>העלו תמונה, סרטון או תוכנית והזינו מידות שאומתו בפועל.</p><input ref={fileRef} type="file" multiple hidden accept="image/*,video/*,.pdf" onChange={(e) => upload(e.target.files)} /><button className="simple-upload" onClick={() => fileRef.current?.click()}><Icon name="image" size={30} /><strong>{files.length ? `${files.length} קבצים נבחרו` : "העלאת תמונות, סרטון או תוכנית"}</strong><span>{files.length ? files.join(" · ") : "JPG, PNG, MP4 או PDF · נשמר מקומית בהדגמה"}</span></button><div className="measure-grid"><label>רוחב במטרים<input inputMode="decimal" value={form.width} onChange={(e) => setForm({ ...form, width: e.target.value })} placeholder="4.20" /></label><label>אורך במטרים<input inputMode="decimal" value={form.length} onChange={(e) => setForm({ ...form, length: e.target.value })} placeholder="5.10" /></label><label>גובה במטרים<input inputMode="decimal" value={form.height} onChange={(e) => setForm({ ...form, height: e.target.value })} placeholder="2.80" /></label></div><label className="verify-row"><input type="checkbox" checked={form.verified} onChange={(e) => setForm({ ...form, verified: e.target.checked })} /><span><strong>מדדתי ואימתתי את המידות</strong><small>לא נסתמך על הערכת מידות מתמונה בלבד.</small></span></label></>}
      {step === 2 && <><h2>איך אתם חיים בבית?</h2><p>כמה שאלות קצרות יעזרו לנו לתכנן בית שבאמת מתאים לכם.</p><div className="lifestyle-grid">
        <div className="lifestyle-question"><span>כמה אנשים גרים בבית?</span><div>{["1–2", "3–4", "5–6", "7 ומעלה"].map((x) => <button className={form.household === x ? "selected" : ""} onClick={() => setForm({ ...form, household: x, people: x })} key={x}>{x}</button>)}</div></div>
        <div className="lifestyle-question"><span>באיזו תדירות אתם מארחים?</span><div>{["כמעט לא", "פעם בחודש", "פעם בשבוע", "כמה פעמים בשבוע"].map((x) => <button className={form.hosting === x ? "selected" : ""} onClick={() => setForm({ ...form, hosting: x })} key={x}>{x}</button>)}</div></div>
        <div className="lifestyle-question"><span>כמה אורחים מגיעים בדרך כלל?</span><div>{["2–4", "6–10", "10–15", "יותר מ־15"].map((x) => <button className={form.guests === x ? "selected" : ""} onClick={() => setForm({ ...form, guests: x })} key={x}>{x}</button>)}</div></div>
        <div className="lifestyle-question full"><span>מה אתם אוהבים לעשות בבית?</span><div>{["בישול", "אירוח", "זמן משפחתי", "טלוויזיה וסרטים", "עבודה מהבית", "קריאה", "משחק עם ילדים", "ספורט"].map((x) => <button className={form.activities.includes(x) ? "selected" : ""} onClick={() => toggleLifestyle("activities", x)} key={x}>{form.activities.includes(x) && <Icon name="check" size={12} />}{x}</button>)}</div></div>
        <div className="lifestyle-question full"><span>מה הכי חשוב לכם כהורים או כמשפחה?</span><div>{["אחסון", "קל לניקוי", "בטיחות לילדים", "עמידות", "מרחב פתוח", "פינות פרטיות", "סדר", "נגישות"].map((x) => <button className={form.priorities.includes(x) ? "selected" : ""} onClick={() => toggleLifestyle("priorities", x)} key={x}>{form.priorities.includes(x) && <Icon name="check" size={12} />}{x}</button>)}</div></div>
        <div className="lifestyle-question full"><span>איך משתמשים במטבח?</span><div>{["כמעט לא מבשלים", "בישול קל", "מבשל/ת כל יום", "מבשלים יחד", "מארחים סביב האי", "צריך הרבה אחסון"].map((x) => <button className={form.kitchenUse === x ? "selected" : ""} onClick={() => setForm({ ...form, kitchenUse: x })} key={x}>{x}</button>)}</div></div>
      </div><label className="wide-label compact-textarea">משהו נוסף שחשוב שנדע?<textarea value={form.use} onChange={(e) => setForm({ ...form, use: e.target.value })} placeholder="הרגל מיוחד, צורך של אחד מבני הבית או משהו שתמיד רציתם..." /></label><label className="verify-row"><input type="checkbox" checked={form.existing} onChange={(e) => setForm({ ...form, existing: e.target.checked })} /><span><strong>יש לי רהיט שאני רוצה לשמור</strong><small>תוכלו לצלם אותו, ונשלב אותו בעיצוב כדי לחסוך בתקציב.</small></span></label></>}
      {step === 3 && <><h2>הסגנון והתקציב שלכם</h2><p>נמקסם את התוצאה בתוך המסגרת שתבחרו.</p><div className="style-pills">{["מודרני חם", "מינימליסטי", "אורגני", "Japandi", "יוקרתי", "ים תיכוני"].map((x) => <button className={form.style === x ? "selected" : ""} onClick={() => setForm({ ...form, style: x })} key={x}>{x}</button>)}</div><div className="design-ideas"><span>מה יעזור להשלים את הסגנון?</span><div>{["תאורה", "טקסטיל", "צבעי קיר", "אחסון", "אמנות", "צמחייה", "וילונות", "אקססוריז"].map((item) => <button className={form.extras.includes(item) ? "selected" : ""} onClick={() => toggleExtra(item)} key={item}>{form.extras.includes(item) && <Icon name="check" size={13} />}{item}</button>)}</div><small>המלצה: בחרו 3–5 שכבות כדי שהחלל ירגיש שלם, לא עמוס.</small></div><div className="budget-focus"><span>התקציב הכולל</span><strong>{money(form.budget)}</strong><input type="range" min="5000" max="250000" step="5000" value={form.budget} onChange={(e) => setForm({ ...form, budget: Number(e.target.value) })} /><small>כולל ריהוט, תאורה ואקססוריז. נציג תמיד את המחיר המעודכן.</small></div><label className="wide-label">משהו ספציפי שחשוב לכם?<textarea value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="צבע אהוב, מוצר שראיתם, חומר מועדף או כל בקשה אחרת..." /></label></>}
      {step === 4 && <div className="ready-design"><div className="ai-orb"><Icon name="sparkles" /></div><h2>יש לנו כל מה שצריך</h2><p>נבנה עיצוב מלא ל־{form.type}, בסגנון {form.style}, תוך שמירה על תקציב של {money(form.budget)}.</p><div className="ready-summary"><span><Icon name="user" />{form.household} דיירים · אירוח {form.hosting}</span><span><Icon name="ruler" />מידות {form.verified ? "אומתו" : "דורשות אימות"}</span><span><Icon name="grid" />{form.designPlan}</span><span><Icon name="palette" />{form.extras.length ? form.extras.join(", ") : "ריהוט בלבד"}</span><span><Icon name="budget" />מחיר חי ומתעדכן</span>{form.existing && <span><Icon name="heart" />שילוב ריהוט קיים</span>}</div><small>העיצוב הבא הוא סביבת הדגמה ואינו נוצר על ידי שירות AI מחובר.</small></div>}
      <div className="wizard-inspiration"><div><Icon name="inspire" size={17} /><span><strong>רעיונות שאולי לא חשבתם עליהם</strong><small>לחצו על רעיון כדי להוסיף אותו לבריף</small></span></div><div className="wizard-idea-cards">{stepIdeas[step].map((idea) => <button onClick={() => applyIdea(idea.value)} key={idea.title}><strong>{idea.title}</strong><span>{idea.text}</span><b>+ הוספה</b></button>)}</div></div>
      <div className="simple-wizard-actions"><button className="secondary" disabled={step === 0} onClick={() => setStep(step - 1)}>חזרה</button><button className="primary" onClick={() => { if (step === 1 && !form.verified) { notify("חשוב לאמת את המידות לפני שממשיכים"); return; } if (step < 4) setStep(step + 1); else navigate("/projects/apartment"); }}>{step === 4 ? "צפייה בעיצוב שלי" : "המשך"}</button></div>
    </section>
  </div>;
}

const rooms = [
  { id: "living", name: "סלון לאירוח", image: "/assets/classic-living.png", spots: [
    { productId: "milano-sofa", x: 60, y: 65, label: "ספת אירוח" }, { productId: "travertine", x: 48, y: 70, label: "שולחן סלון" }, { productId: "noma", x: 18, y: 61, label: "כורסה" }, { productId: "soft-rug", x: 49, y: 86, label: "שטיח" }, { productId: "arc-lamp", x: 78, y: 35, label: "תאורה" },
  ] },
  { id: "kitchen", name: "מטבח עם אי", image: "/assets/classic-kitchen.png", spots: [
    { productId: "verona-island", x: 48, y: 61, label: "אי מטבח" }, { productId: "linen-chair", x: 38, y: 70, label: "כיסא אי" }, { productId: "arc-lamp", x: 49, y: 25, label: "תאורת אי" },
  ] },
  { id: "dining", name: "פינת אוכל", image: "/assets/classic-dining.png", spots: [
    { productId: "heritage-table", x: 50, y: 65, label: "שולחן אירוח" }, { productId: "linen-chair", x: 27, y: 70, label: "כיסא אוכל" }, { productId: "arc-lamp", x: 50, y: 26, label: "נברשת" },
  ] },
  { id: "girl", name: "חדר הילדה", image: "/assets/girl-bedroom.png", spots: [
    { productId: "noya-bed", x: 25, y: 67, label: "מיטת ילדה" }, { productId: "grow-desk", x: 82, y: 48, label: "שולחן לימודים" }, { productId: "linea-wardrobe", x: 49, y: 35, label: "ארון אחסון" },
  ] },
  { id: "guest", name: "חדר אורחים", image: "/assets/guest-bedroom.png", spots: [
    { productId: "belle-guest-bed", x: 42, y: 65, label: "מיטת אורחים" }, { productId: "linea-wardrobe", x: 82, y: 40, label: "ארון" }, { productId: "noma", x: 88, y: 61, label: "כורסת קריאה" }, { productId: "soft-rug", x: 48, y: 85, label: "שטיח" },
  ] },
  { id: "master", name: "חדר הורים", image: "/assets/master-bedroom.png", spots: [
    { productId: "cloud-bed", x: 42, y: 61, label: "מיטת King" }, { productId: "linea-wardrobe", x: 81, y: 39, label: "ארון הורים" }, { productId: "soft-rug", x: 50, y: 85, label: "שטיח" }, { productId: "arc-lamp", x: 18, y: 38, label: "תאורת קריאה" },
  ] },
];

export function DesignStudio() {
  const { id } = useParams();
  const { addCart, notify } = useStore();
  const [viewMode, setViewMode] = useState<"overview" | "eye">("overview");
  const [roomIndex, setRoomIndex] = useState(0);
  const [chosen, setChosen] = useState<Record<string, string[]>>(() => Object.fromEntries(rooms.map((r) => [r.id, r.spots.map((spot) => spot.productId)])));
  const [selected, setSelected] = useState<string | null>("milano-sofa");
  const [existing, setExisting] = useState<string[]>([]);
  const [removed, setRemoved] = useState<string[]>([]);
  const [accessories, setAccessories] = useState(true);
  const [aiOpen, setAiOpen] = useState(false);
  const [aiInput, setAiInput] = useState("");
  const [aiMessages, setAiMessages] = useState<string[]>(["מה תרצו לשנות בעיצוב? אפשר לכתוב בשפה חופשית או לבחור פעולה מהירה."]);
  const budget = id === "office" ? 240000 : id === "bedroom" ? 35000 : 250000;
  const room = rooms[roomIndex];
  const currentIds = chosen[room.id];
  const total = useMemo(() => Object.values(chosen).flat().reduce((sum, productId) => sum + (existing.includes(productId) || removed.includes(productId) ? 0 : products.find((p) => p.id === productId)?.price || 0), accessories ? 3200 : 0), [chosen, existing, removed, accessories]);
  const activeProduct = products.find((p) => p.id === selected);
  const replace = (nextId: string) => {
    if (!selected) return;
    setChosen((old) => ({ ...old, [room.id]: old[room.id].map((x) => x === selected ? nextId : x) }));
    setExisting((old) => old.filter((x) => x !== selected));
    setSelected(nextId);
    notify("המוצר הוחלף והמחיר עודכן");
  };
  const enterRoom = (index: number) => {
    setRoomIndex(index);
    setSelected(chosen[rooms[index].id][0]);
    setViewMode("eye");
  };
  const runAiAction = (request: string) => {
    if (!request.trim()) return;
    let response = "קיבלתי. שמרתי את הבקשה לשינוי בעיצוב ההדגמה.";
    const lower = request.toLowerCase();
    if ((lower.includes("הסר") || lower.includes("להוריד")) && activeProduct) {
      setRemoved((old) => [...new Set([...old, activeProduct.id])]);
      response = `${activeProduct.name} הוסר מהעיצוב והמחיר עודכן.`;
      setSelected(null);
    } else if (lower.includes("החזר")) {
      setRemoved([]);
      response = "כל המוצרים שהוסרו הוחזרו לעיצוב.";
    } else if ((lower.includes("רהיט קיים") || lower.includes("כבר יש")) && activeProduct) {
      setExisting((old) => [...new Set([...old, activeProduct.id])]);
      response = `${activeProduct.name} סומן כרהיט שכבר קיים אצלכם, ולכן העלות ירדה מהתקציב.`;
    } else if (lower.includes("בלי אקססוריז") || lower.includes("הסר אקססוריז")) {
      setAccessories(false);
      response = "חבילת האקססוריז הוסרה והמחיר עודכן.";
    } else if (lower.includes("אקססוריז") || lower.includes("להוסיף")) {
      setAccessories(true);
      response = "הוספתי חבילת אקססוריז משלימה לעיצוב.";
    } else if ((lower.includes("זול") || lower.includes("חלופה")) && activeProduct) {
      const cheaper = products.filter((product) => product.category === activeProduct.category && product.price < activeProduct.price).sort((a, b) => a.price - b.price)[0];
      if (cheaper) {
        replace(cheaper.id);
        response = `החלפתי ל־${cheaper.name}. חסכתם ${money(activeProduct.price - cheaper.price)}.`;
      } else {
        response = `לא מצאתי כרגע חלופה מאומתת וזולה יותר ל־${activeProduct.name}.`;
      }
    } else if (lower.includes("תקציב")) {
      response = total <= budget ? `העיצוב עומד בתקציב. נשארו ${money(budget - total)}.` : `העיצוב חורג ב־${money(total - budget)}. אפשר לבקש ממני להסיר או להחליף מוצר.`;
    }
    setAiMessages((old) => [...old, `אתם: ${request}`, `SPACORA: ${response}`]);
    setAiInput("");
  };
  return <div className="design-studio-page">
    <div className="studio-top">
      <div><Link to="/projects"><Icon name="arrow" />העיצובים שלי</Link><span>הבית הקלאסי ברחוב הגפן</span></div>
      <div className="studio-center-controls">
        <div className="view-switch"><button className={viewMode === "overview" ? "active" : ""} onClick={() => setViewMode("overview")}><Icon name="grid" size={14} />מבט־על</button><button className={viewMode === "eye" ? "active" : ""} onClick={() => setViewMode("eye")}><Icon name="image" size={14} />גובה עיניים</button></div>
        {viewMode === "eye" && <div className="studio-room-tabs">{rooms.map((r, i) => <button className={roomIndex === i ? "active" : ""} onClick={() => enterRoom(i)} key={r.id}>{r.name}</button>)}</div>}
      </div>
      <button className="secondary" onClick={() => notify("העיצוב נשמר בדפדפן")}>שמירת העיצוב</button>
    </div>
    {viewMode === "overview" ? <section className="architectural-overview">
      <div className="overview-heading"><span>מבט־על על העיצוב</span><h1>בחרו חדר כדי להיכנס אליו</h1><p>בכל חדר תוכלו לנוע בגובה העיניים, ללחוץ על מוצרים ולהחליף אותם.</p></div>
      <div className="top-view-plan">
        <img src="/assets/apartment-top-view.png" alt="מבט על אדריכלי של הדירה" />
        {[
          { room: 3, left: 14, top: 19 }, { room: 1, left: 43, top: 20 }, { room: 2, left: 80, top: 20 },
          { room: 5, left: 15, top: 76 }, { room: 0, left: 50, top: 68 }, { room: 4, left: 82, top: 76 },
        ].map((item) => <button style={{ left: `${item.left}%`, top: `${item.top}%` }} onClick={() => enterRoom(item.room)} key={item.room}><span>{rooms[item.room].name}</span><small>כניסה לגובה עיניים <Icon name="arrow" size={12} /></small></button>)}
        <div className="top-view-compass">N</div>
      </div>
      <div className="overview-legend"><span><i /> לחצו על שם החדר</span><span><Icon name="image" size={14} /> מעבר לתצוגה אינטראקטיבית</span><span><Icon name="budget" size={14} /> המחיר נשאר מעודכן</span></div>
    </section> : <>
    <div className="studio-main">
      <section className="room-view">
        <div className="swipe-hint"><span>החליקו כדי לנוע בחלל</span><i>↔</i></div>
        <div className="panorama">
          <img src={room.image} alt={`הדמיית ${room.name}`} />
          {currentIds.map((productId, i) => { if (removed.includes(productId)) return null; const spot = room.spots[i]; const product = products.find((item) => item.id === productId); return <button aria-label={`פתיחת פרטי ${spot.label}: ${product?.name}`} style={{ right: `${spot.x}%`, top: `${spot.y}%` }} className={`product-hotspot ${selected === productId ? "active" : ""} ${existing.includes(productId) ? "existing" : ""}`} onClick={() => setSelected(productId)} key={`${room.id}-${i}`}><span>{i + 1}</span><small><b>{spot.label}</b>{existing.includes(productId) ? "קיים בבית" : `${product?.name} · ${money(product?.price || 0)}`}</small></button>; })}
        </div>
        <div className="room-note"><Icon name="image" /><span><strong>הדמיה להמחשה</strong>המוצרים והמידות דורשים אימות סופי לפני רכישה.</span></div>
      </section>
      <aside className={`studio-product-drawer ${activeProduct ? "open" : ""}`}>
        {activeProduct ? <><button className="drawer-close" onClick={() => setSelected(null)}><Icon name="x" /></button><img src={activeProduct.image} alt={activeProduct.name} /><span className="demo-badge">פריט בעיצוב</span><h2>{activeProduct.name}</h2><p>{activeProduct.material} · {activeProduct.color}<br />{activeProduct.dimensions}</p><strong className="drawer-price">{existing.includes(activeProduct.id) ? "הריהוט שלכם · ללא עלות" : money(activeProduct.price)}</strong><div className="drawer-actions"><Link to={`/product/${activeProduct.id}`}>לכל הפרטים</Link><button onClick={() => addCart(activeProduct.id)}>הוספה לסל</button></div><label className="existing-toggle"><input type="checkbox" checked={existing.includes(activeProduct.id)} onChange={() => setExisting((old) => old.includes(activeProduct.id) ? old.filter((x) => x !== activeProduct.id) : [...old, activeProduct.id])} /><span><strong>יש לי רהיט דומה</strong><small>נשלב את הקיים ונחסוך בעלות</small></span></label><div className="replacement-list"><h3>אפשר להחליף ל־</h3>{products.filter((p) => p.category === activeProduct.category && p.id !== activeProduct.id).concat(products.filter((p) => p.id !== activeProduct.id)).slice(0, 3).map((p) => <button onClick={() => replace(p.id)} key={p.id}><img src={p.image} alt="" /><span><strong>{p.name}</strong><small>{money(p.price)}</small></span><Icon name="chevron" /></button>)}</div></> : <div className="drawer-empty"><Icon name="sparkles" size={30} /><h3>בחרו מוצר בחלל</h3><p>לחצו על אחת הנקודות כדי לראות פרטים וחלופות.</p></div>}
      </aside>
    </div>
    <div className="studio-accessories"><label><input type="checkbox" checked={accessories} onChange={(e) => setAccessories(e.target.checked)} /><span><strong>להשלים עם אקססוריז</strong><small>כריות, צמחייה, פריטי נוי וטקסטיל שנבחרו לעיצוב</small></span></label><b>{accessories ? money(3200) : "לא נכלל"}</b></div>
    </>}
    <div className="live-budget">
      <div><span>מחיר העיצוב הנוכחי</span><strong>{money(total)}</strong></div>
      <div className="budget-live-bar"><span style={{ width: `${Math.min(100, (total / budget) * 100)}%` }} /><small>{total <= budget ? `נשארו ${money(budget - total)} מתוך ${money(budget)}` : `חריגה של ${money(total - budget)}`}</small></div>
      <button className="primary" onClick={() => { [...new Set(Object.values(chosen).flat())].filter((productId) => !existing.includes(productId) && !removed.includes(productId)).forEach(addCart); notify("כל המוצרים החדשים בעיצוב נוספו לסל"); }}>הוספת העיצוב לסל</button>
    </div>
    <button className={`studio-ai-button ${aiOpen ? "open" : ""}`} onClick={() => setAiOpen(!aiOpen)}><Icon name={aiOpen ? "x" : "sparkles"} /><span>{aiOpen ? "סגירה" : "שינוי עם AI"}</span></button>
    {aiOpen && <aside className="studio-ai-panel">
      <div className="studio-ai-head"><div className="ai-orb small"><Icon name="sparkles" size={15} /></div><span><strong>SPACORA AI</strong><small>עוזר העיצוב · הדגמה</small></span><button onClick={() => setAiOpen(false)}><Icon name="x" size={17} /></button></div>
      <div className="studio-ai-context"><span>{viewMode === "overview" ? "כל הבית" : room.name}</span>{activeProduct && <b>פריט נבחר: {activeProduct.name}</b>}</div>
      <div className="studio-ai-messages">{aiMessages.slice(-5).map((message, index) => <p className={message.startsWith("אתם:") ? "user" : ""} key={`${message}-${index}`}>{message}</p>)}</div>
      <div className="studio-ai-quick">
        <button onClick={() => runAiAction("מצא חלופה זולה יותר")}>חלופה זולה יותר</button>
        <button onClick={() => runAiAction("זה רהיט שכבר יש לי")}>כבר יש לי את זה</button>
        <button onClick={() => runAiAction("הסר את המוצר הנבחר")}>הסרת מוצר</button>
        <button onClick={() => runAiAction("להוסיף אקססוריז")}>הוספת אקססוריז</button>
        <button onClick={() => runAiAction("בדוק את התקציב")}>בדיקת תקציב</button>
      </div>
      <form onSubmit={(event) => { event.preventDefault(); runAiAction(aiInput); }}><textarea value={aiInput} onChange={(event) => setAiInput(event.target.value)} placeholder="לדוגמה: תוריד את השטיח ותמצא כורסה זולה יותר..." /><button className="primary" aria-label="שליחת בקשה"><Icon name="send" size={16} /></button></form>
      <small className="ai-demo-note">הפעולות משנות את הדגמת העיצוב המקומית. שירות AI מלא יחובר בהמשך.</small>
    </aside>}
  </div>;
}
