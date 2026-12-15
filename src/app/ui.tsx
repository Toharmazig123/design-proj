import { useState, type ReactNode } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router";
import { products } from "./data";
import { useStore } from "./store";

export type IconName = "home" | "sparkles" | "grid" | "folder" | "heart" | "store" | "user" | "bell" | "search" | "arrow" | "plus" | "send" | "image" | "ruler" | "palette" | "budget" | "chevron" | "menu" | "x" | "cart" | "message" | "compare" | "quote" | "orders" | "settings" | "inspire" | "trash" | "check";
const p: Record<IconName, ReactNode> = {
  home: <><path d="m3 11 9-8 9 8" /><path d="M5.5 9.5V21h13V9.5M9 21v-7h6v7" /></>, sparkles: <><path d="m12 3 1.2 3.3 3.3 1.2-3.3 1.2L12 12l-1.2-3.3-3.3-1.2 3.3-1.2L12 3Z" /><path d="m18 14 .8 2.2 2.2.8-2.2.8L18 20l-.8-2.2L15 17l2.2-.8L18 14Z" /></>,
  grid: <><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></>, folder: <path d="M3 7.5A2.5 2.5 0 0 1 5.5 5H10l2 2h6.5A2.5 2.5 0 0 1 21 9.5v8a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-10Z" />, heart: <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z" />,
  store: <><path d="M4 10v10h16V10M3 10l2-6h14l2 6" /><path d="M8 20v-6h8v6" /></>, user: <><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></>, bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" /><path d="M10 21h4" /></>, search: <><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></>, arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>, plus: <path d="M12 5v14M5 12h14" />, send: <><path d="m3 3 18 9-18 9 4-9-4-9Z" /><path d="M7 12h14" /></>, image: <><rect x="3" y="4" width="18" height="16" rx="2" /><path d="m21 15-5-5L5 20" /></>, ruler: <path d="m4 17 13-13 3 3L7 20 4 17Z" />, palette: <path d="M12 3a9 9 0 0 0 0 18h1.5a1.5 1.5 0 0 0 0-3H12a2 2 0 0 1 0-4h3.5A5.5 5.5 0 0 0 21 8.5C21 5.5 17 3 12 3Z" />, budget: <rect x="3" y="5" width="18" height="14" rx="2" />, chevron: <path d="m9 18 6-6-6-6" />, menu: <path d="M4 7h16M4 12h16M4 17h16" />, x: <path d="m6 6 12 12M18 6 6 18" />, cart: <><path d="M3 4h2l2 12h10l3-8H6" /><circle cx="9" cy="20" r="1" /><circle cx="17" cy="20" r="1" /></>, message: <path d="M4 5h16v12H8l-4 4V5Z" />, compare: <path d="M8 3v18M4 7l4-4 4 4M16 21V3m-4 14 4 4 4-4" />, quote: <><path d="M6 3h12v18H6z" /><path d="M9 8h6M9 12h6M9 16h4" /></>, orders: <><path d="m4 7 8-4 8 4-8 4-8-4Z" /><path d="M4 7v10l8 4 8-4V7M12 11v10" /></>, settings: <><circle cx="12" cy="12" r="3" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" /></>, inspire: <><path d="M9 18h6M10 22h4" /><path d="M8 14c-2-1-3-3-3-5a7 7 0 0 1 14 0c0 2-1 4-3 5-1 .7-1 2-1 2H9s0-1.3-1-2Z" /></>, trash: <><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14" /></>, check: <path d="m5 12 4 4L19 6" />,
};
export function Icon({ name, size = 20 }: { name: IconName; size?: number }) { return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{p[name]}</svg>; }

const nav = [
  ["/", "ראשי", "home"], ["/new-project", "עיצוב חדש", "sparkles"], ["/projects", "העיצובים שלי", "folder"], ["/catalog", "מוצרים", "grid"], ["/saved", "שמרתי", "heart"], ["/cart", "סל הקניות", "cart"],
] as const;

export function Shell() {
  const [menu, setMenu] = useState(false);
  const [notifications, setNotifications] = useState(false);
  const [query, setQuery] = useState("");
  const navigate = useNavigate();
  const location = useLocation();
  const { cart, saved, toast } = useStore();
  const submitSearch = (e: React.FormEvent) => { e.preventDefault(); if (query.trim()) navigate(`/catalog?q=${encodeURIComponent(query)}`); };
  return <div className="app" dir="rtl">
    <aside className={`sidebar ${menu ? "sidebar-open" : ""}`}>
      <button className="brand brand-button" onClick={() => navigate("/")}><div className="brand-mark"><span /><span /><span /></div><div><strong>SPACORA</strong><small>DESIGN INTELLIGENCE</small></div></button>
      <button className="close-menu" onClick={() => setMenu(false)}><Icon name="x" /></button>
      <NavLink to="/new-project" className="new-project" onClick={() => setMenu(false)}><Icon name="plus" size={18} /> מתחילים לעצב</NavLink>
      <nav>{nav.map(([to, label, icon]) => <NavLink end={to === "/"} key={to} to={to} onClick={() => setMenu(false)}><Icon name={icon as IconName} /><span>{label}</span>{to === "/saved" && saved.length > 0 && <b>{saved.length}</b>}{to === "/cart" && cart.length > 0 && <b>{cart.reduce((n, x) => n + x.quantity, 0)}</b>}</NavLink>)}</nav>
      <div className="sidebar-bottom"><NavLink to="/orders" onClick={() => setMenu(false)}><Icon name="orders" /><span>ההזמנות שלי</span></NavLink><button className="profile" onClick={() => navigate("/profile")}><div className="avatar">נל</div><div><strong>נועה לוי</strong><small>החשבון שלי</small></div><Icon name="chevron" size={16} /></button></div>
    </aside>
    {menu && <button className="scrim" onClick={() => setMenu(false)} />}
    <main>
      <header><button className="mobile-menu" onClick={() => setMenu(true)}><Icon name="menu" /></button><form className="search" onSubmit={submitSearch}><Icon name="search" size={18} /><input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="חיפוש מוצרים, סגנונות וחללים..." /><span>ENTER</span></form><div className="header-actions"><button className="notification" onClick={() => setNotifications(!notifications)}><Icon name="bell" /><i /></button><button className="language" onClick={() => alert("שפות ומטבעות נוספים יתווספו בגרסה הבינלאומית")}>IL <span>HE</span></button></div></header>
      {notifications && <div className="notifications-panel"><div className="panel-title"><strong>התראות</strong><button onClick={() => setNotifications(false)}><Icon name="x" size={17} /></button></div>{["התקבל מחיר מהנגר לעיצוב האישי", "הזמנה SP-57940 יצאה למשלוח", "מחיר כורסאת Noma עודכן"].map((x, i) => <button key={x} onClick={() => { setNotifications(false); navigate(i === 0 ? "/quotes" : i === 1 ? "/orders" : "/product/noma"); }}><span className="notice-dot" />{x}<small>{i + 1} שעות</small></button>)}</div>}
      {location.pathname !== "/" && <div className="demo-strip">מצב הדגמה — העיצוב והמחירים להמחשה עד לחיבור השירותים</div>}
      <Outlet />
    </main>
    {toast && <div className="toast"><Icon name="check" size={17} />{toast}</div>}
  </div>;
}

export function PageHead({ eyebrow, title, text, action }: { eyebrow?: string; title: string; text?: string; action?: ReactNode }) {
  return <div className="page-head"><div><div className="eyebrow"><span />{eyebrow || "SPACORA"}</div><h1>{title}</h1>{text && <p>{text}</p>}</div>{action}</div>;
}

export function ProductCard({ id }: { id: string }) {
  const product = products.find((x) => x.id === id)!;
  const { saved, toggleSaved, addCart, compare, toggleCompare } = useStore();
  const navigate = useNavigate();
  return <article className="product"><button className="product-image" onClick={() => navigate(`/product/${id}`)}><img src={product.image} alt={product.name} /><span>{product.custom ? "ניתן להזמין גם במידה אישית" : "במלאי"}</span></button><button className={`heart-button ${saved.includes(id) ? "saved" : ""}`} onClick={() => toggleSaved(id)}><Icon name="heart" size={18} /></button><div className="product-info"><button onClick={() => navigate(`/product/${id}`)}><h3>{product.name}</h3><p>{product.material} · {product.supplier}</p></button><strong>{product.price.toLocaleString("he-IL")} ₪</strong></div><div className="product-actions"><button onClick={() => addCart(id)}>הוספה לסל</button><button className={compare.includes(id) ? "selected" : ""} onClick={() => toggleCompare(id)}><Icon name="compare" size={15} /></button></div></article>;
}
