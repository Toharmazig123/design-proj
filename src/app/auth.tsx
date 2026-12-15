import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Icon } from "./ui";
import { supabase } from "./supabase";

const showcases = [
  { image: "/assets/classic-living.png", title: "סלון לאירוח", meta: "קלאסי עכשווי" },
  { image: "/assets/girl-bedroom.png", title: "החדר של ליה", meta: "אלגנטי ורך" },
  { image: "/assets/classic-kitchen.png", title: "מטבח משפחתי", meta: "אי ואחסון מלא" },
  { image: "/assets/master-bedroom.png", title: "חדר הורים", meta: "Quiet Luxury" },
  { image: "/assets/beauty-salon.png", title: "סלון יופי", meta: "עסק בעיצוב מלא" },
];

export function AuthLanding() {
  return <div className="auth-landing" dir="rtl">
    <header className="auth-nav">
      <Link className="auth-brand" to="/"><span className="brand-mark"><span /><span /><span /></span><strong>SPACORA</strong></Link>
      <div><Link to="/login">כניסה</Link><Link className="primary" to="/signup">יצירת חשבון</Link></div>
    </header>
    <main className="auth-landing-main">
      <section className="auth-landing-copy">
        <span>DESIGN INTELLIGENCE</span>
        <h1>החלומות שלכם.<br /><em>הבית שלכם.</em></h1>
        <p>מתכננים, מעצבים ומזמינים את כל החלל במקום אחד — בדיוק לפי החיים, הסגנון והתקציב שלכם.</p>
        <div><Link className="primary" to="/signup">מתחילים לעצב <Icon name="arrow" /></Link><Link to="/login">כבר יש לי חשבון</Link></div>
        <small><Icon name="check" size={15} /> פתיחת חשבון ללא עלות · סביבת הדגמה</small>
      </section>
      <section className="auth-showcase" aria-label="עיצובים קודמים של SPACORA">
        <div className="showcase-glow" />
        {showcases.map((item, index) => <article className={`showcase-card card-${index + 1}`} key={item.title}><img src={item.image} alt={item.title} /><div><strong>{item.title}</strong><span>{item.meta}</span></div></article>)}
        <div className="showcase-center"><Icon name="sparkles" size={22} /><span>עיצובים שנוצרו ב־SPACORA</span></div>
      </section>
    </main>
    <div className="auth-marquee"><div>{["בית שלם", "חדר אחד", "עסק", "פריט בעיצוב אישי", "הדמיה אינטראקטיבית", "מוצרים אמיתיים", "תקציב חי"].concat(["בית שלם", "חדר אחד", "עסק", "פריט בעיצוב אישי"]).map((item, index) => <span key={`${item}-${index}`}>{item}<i /></span>)}</div></div>
  </div>;
}

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const submit = async (
    event: React.FormEvent<HTMLFormElement>
    ) => {
    event.preventDefault();

    const data = new FormData(event.currentTarget);

    const email = String(data.get("email") || "").trim();
    const password = String(data.get("password") || "");
    const name = String(data.get("name") || "").trim();
    const role = String(data.get("role") || "");

    if (!email || !password) {
        setError("יש למלא דוא״ל וסיסמה");
        return;
    }

    if (mode === "signup" && password.length < 8) {
        setError("הסיסמה צריכה לכלול לפחות 8 תווים");
        return;
    }

    setError("");
    setLoading(true);

    try {
        if (mode === "signup") {
        const { data: result, error } =
            await supabase.auth.signUp({
            email,
            password,
            options: {
                data: {
                full_name: name,
                account_type: role,
                },
            },
            });

        if (error) {
            setError(error.message);
            return;
        }

        if (!result.session) {
            setError("בדקו את המייל לאישור ההרשמה");
            return;
        }

        navigate("/home");
        } else {
        const { error } =
            await supabase.auth.signInWithPassword({
            email,
            password,
            });

        if (error) {
            setError("כתובת המייל או הסיסמה שגויות, או שהמייל טרם אומת");
            return;
        }

        navigate("/home");
        }
    } catch {
        setError("אירעה שגיאה בחיבור לשרת");
    } finally {
        setLoading(false);
    }
    };
  const signup = mode === "signup";
  return <div className="auth-form-page" dir="rtl">
    <Link className="auth-back" to="/welcome"><Icon name="arrow" size={16} /> חזרה</Link>
    <section className="auth-form-visual">
      <img src={signup ? "/assets/girl-bedroom.png" : "/assets/classic-living.png"} alt="" />
      <div className="auth-visual-shade" />
      <div><span>{signup ? "מתחילים מכאן" : "שמחים שחזרתם"}</span><h2>{signup ? "החלל הבא שלכם מחכה." : "ממשיכים לעצב את החלום."}</h2><p>כל הפרויקטים, הבחירות והמוצרים שלכם נשמרים במקום אחד.</p></div>
      <div className="visual-orbit o1" /><div className="visual-orbit o2" />
    </section>
    <section className="auth-form-panel">
      <Link className="form-brand" to="/welcome">SPACORA</Link>
      
      <h1>{signup ? "יצירת חשבון" : "כניסה לחשבון"}</h1>
      <p>{signup ? "כמה פרטים קצרים ומתחילים לעצב." : "הזינו את הפרטים כדי להמשיך לפרויקטים שלכם."}</p>
      <form onSubmit={submit}>
        {signup && <><label>שם מלא<input name="name" autoComplete="name" placeholder="השם שלכם" /></label><label>סוג החשבון<select name="role" defaultValue="לקוח פרטי"><option>לקוח פרטי</option><option>לקוח עסקי</option><option>מעצב/ת או אדריכל/ית</option><option>ספק או יצרן</option></select></label></>}
        <label>דוא״ל<input name="email" type="email" autoComplete="email" placeholder="name@example.com" /></label>
        <label>סיסמה<div className="password-field"><input name="password" type={showPassword ? "text" : "password"} autoComplete={signup ? "new-password" : "current-password"} placeholder={signup ? "לפחות 8 תווים" : "הסיסמה שלכם"} /><button type="button" onClick={() => setShowPassword(!showPassword)}>{showPassword ? "הסתרה" : "הצגה"}</button></div></label>
        {!signup && <div className="auth-form-options"><label><input type="checkbox" /> לזכור אותי</label><button type="button" onClick={() => setError("קישור איפוס סיסמה יישלח לאחר חיבור מערכת האימות")}>שכחתי סיסמה</button></div>}
        {error && <div className="auth-error">{error}</div>}
        <button className="primary auth-submit" disabled={loading}>{loading ? "נכנסים..." : signup ? "יצירת חשבון והתחלה" : "כניסה ל־SPACORA"}</button>
      </form>
      <div className="auth-divider"><span>או</span></div>
      <button className="auth-google" onClick={() => setError("התחברות Google תופעל לאחר חיבור שירות אימות")}><b>G</b> המשך באמצעות Google</button>
      <p className="auth-switch">{signup ? "כבר יש לכם חשבון?" : "עדיין אין לכם חשבון?"} <Link to={signup ? "/login" : "/signup"}>{signup ? "כניסה" : "הרשמה"}</Link></p>
      {signup && <small className="auth-terms">ביצירת החשבון אתם מאשרים את תנאי השימוש ומדיניות הפרטיות.</small>}
    </section>
  </div>;
}
