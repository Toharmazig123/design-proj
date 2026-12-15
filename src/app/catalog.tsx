import { useMemo, useState } from "react";
import { Link, useNavigate, useParams, useSearchParams } from "react-router";
import { money, products } from "./data";
import { productTypeOptions } from "./taxonomy";
import { useCategories } from "./useCategories";
import { useStore } from "./store";
import { Icon, PageHead, ProductCard } from "./ui";
import { useProducts } from "./useProducts";
import DatabaseProductCard from "./DatabaseProductCard";

export function CatalogHub() {
  const {
  products: dbProducts,
  loading: productsLoading,
  error: productsError,
} = useProducts();

  const {
  categories: dbCategories,
  loading: categoriesLoading,
  error: categoriesError
} = useCategories();

const catalogCategories = dbCategories
  .filter((category) => category.parent_id === null)
  .map((category) => {

    const children = dbCategories.filter(
      (child) => child.parent_id === category.id
    );

    return {
      id: category.id,
      name: category.name,
      icon: category.name.charAt(0),
      subcategories: children.map(
        (child) => child.name
      ),
      productCategories: [
        category.name,
        ...children.map((child) => child.name)
      ],
    };
  });
  const navigate = useNavigate();
  const [params] = useSearchParams();
const [categoryId, setCategoryId] = useState(
  params.get("category") || ""
);
  const [subcategory, setSubcategory] = useState("");
  const [open, setOpen] = useState<string[]>([categoryId]);
  const [tab, setTab] = useState<"products" | "types" | "specs">("products");
  const [search, setSearch] = useState(params.get("q") || "");
if (categoriesLoading) {
  return (
    <div className="content" dir="rtl">
      <h2>טוען קטגוריות...</h2>
    </div>
  );
}

if (categoriesError) {
  return (
    <div className="content" dir="rtl">
      <h2>שגיאה בטעינת הקטגוריות</h2>
      <p>{categoriesError}</p>
    </div>
  );
}

if (catalogCategories.length === 0) {
  return (
    <div className="content" dir="rtl">
      <h2>עדיין אין קטגוריות להצגה</h2>
    </div>
  );
}

const category =
  catalogCategories.find(
    (item) => item.id === categoryId
  ) || catalogCategories[0];
    const matchingCategories = catalogCategories.filter((item) => `${item.name} ${item.subcategories.join(" ")}`.includes(search));
function getDescendantIds(
  parentId: string,
  visited = new Set<string>()
): string[] {
  if (visited.has(parentId)) return [];

  visited.add(parentId);

  const children = dbCategories.filter(
    (item) => item.parent_id === parentId
  );

  return [
    parentId,
    ...children.flatMap((child) =>
      getDescendantIds(child.id, visited)
    ),
  ];
}

const selectedSubcategory = dbCategories.find(
  (item) =>
    item.parent_id === category.id &&
    item.name === subcategory
);

const allowedCategoryIds = getDescendantIds(
  selectedSubcategory?.id || category.id
);

const categoryProducts = dbProducts.filter(
  (product) => {
    const matchesCategory =
      product.category_id !== null &&
      allowedCategoryIds.includes(product.category_id);

    const searchText = [
      product.name,
      product.description,
      product.material,
      product.color,
      product.style,
      product.sku,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch = searchText.includes(
      search.trim().toLowerCase()
    );

    return matchesCategory && matchesSearch;
  }
);

if (productsLoading) {
  return <div dir="rtl">טוען מוצרים...</div>;
}

if (productsError) {
  return <div dir="rtl">{productsError}</div>;
}
  const selectCategory = (id: string) => {
    setCategoryId(id);
    setSubcategory("");
    setTab("products");
    setOpen((old) => old.includes(id) ? old : [...old, id]);
  };
  return <div className="content catalog-hub">
    <PageHead eyebrow="קטלוג SPACORA" title="כל מה שצריך לחלל" text="בחרו תחום, פתחו תת־קטגוריה והגיעו למוצר המדויק." action={<span className="verified-catalog"><Icon name="check" /> קטגוריות האתר</span>} />
    <div className="catalog-global-search"><Icon name="search" /><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="חיפוש מוצר, קטגוריה, חומר או סגנון..." />{search && <button onClick={() => setSearch("")}><Icon name="x" size={16} /></button>}</div>
    <div className="catalog-hub-layout">
      <aside className="category-tree">
        <div className="tree-title"><strong>קטגוריות</strong><span>{catalogCategories.length} תחומים</span></div>
        {(search ? matchingCategories : catalogCategories).map((item) => <div className={`tree-group ${categoryId === item.id ? "active" : ""}`} key={item.id}>
          <button onClick={() => { selectCategory(item.id); setOpen((old) => old.includes(item.id) ? old.filter((value) => value !== item.id) : [...old, item.id]); }}><i>{item.icon}</i><span>{item.name}</span><Icon name="chevron" size={15} /></button>
          {open.includes(item.id) && <div>{item.subcategories.slice(0, 8).map((name) => <button className={subcategory === name && categoryId === item.id ? "selected" : ""} onClick={() => { selectCategory(item.id); setSubcategory(name); }} key={name}>{name}</button>)}{item.subcategories.length > 8 && <button className="more-subs" onClick={() => selectCategory(item.id)}>לכל {item.subcategories.length} הסוגים</button>}</div>}
        </div>)}
      </aside>
      <main className="category-content">
        <div className="category-cover">
          <div><span>קטגוריה ראשית</span><h2>{category.name}</h2><p>{category.subcategories.length} סוגים ותתי־קטגוריות</p></div>
          <div className="category-monogram">{category.icon}</div>
        </div>
        <div className="category-tabs">
          <button className={tab === "products" ? "active" : ""} onClick={() => setTab("products")}>מוצרים</button>
          <button className={tab === "types" ? "active" : ""} onClick={() => setTab("types")}>כל הסוגים</button>
          <button className={tab === "specs" ? "active" : ""} onClick={() => setTab("specs")}>מידות ומפרט</button>
        </div>
        {tab === "types" ? <div className="subcategory-grid">{category.subcategories.map((name) => <button className={subcategory === name ? "selected" : ""} onClick={() => { setSubcategory(name); setTab("products"); }} key={name}><span>{name}</span><Icon name="chevron" /></button>)}</div> :
        tab === "specs" ? <CategorySpecs category={category.name} /> :
        <><div className="category-products-head"><div><h3>{subcategory || `כל מוצרי ${category.name}`}</h3><span>{categoryProducts.length ? `${categoryProducts.length} מוצרים זמינים` : "ממתין לקטלוג ספק מאומת"}</span></div>{categoryProducts.length > 0 && <select aria-label="מיון מוצרים"><option>המומלצים ביותר</option><option>מחיר מהנמוך לגבוה</option><option>זמן אספקה</option></select>}</div>
        {categoryProducts.length ? <div className="catalog-grid">{categoryProducts.map((product) =><DatabaseProductCard
  product={product}
  key={product.id}
/>)}</div> : <div className="catalog-empty-category"><Icon name="grid" size={34} /><h3>עדיין אין מוצרים מאומתים בקטגוריה הזו</h3><p>לא נציג מוצר, מלאי או מחיר שלא התקבלו מספק. אפשר לשלוח בקשה לעיצוב אישי או לבחור קטגוריה אחרת.</p><div><button className="primary" onClick={() => navigate("/new-project")}>בקשה לעיצוב אישי</button><button className="secondary" onClick={() => selectCategory("living")}>הצגת מוצרי סלון</button></div></div>}</>}
      </main>
    </div>
  </div>;
}

function CategorySpecs({ category }: { category: string }) {
  const common = ["רוחב, גובה ועומק", "חומרים וגימורים", "צבעים ודוגמיות חומר", "מחיר ויחידת מכירה", "מלאי וזמן אספקה", "אחריות ותחזוקה"];
  const specific = category === "תאורה" ? ["הספק, לומן וטמפרטורת צבע", "CRI, זווית הארה ודירוג IP", "אפשרות עמעום ובית חכם"] : category === "שטיחים" ? ["אורך, רוחב או קוטר", "עובי וגובה סיבים", "שיטת ניקוי והתאמה לחוץ"] : category === "מטבחים" ? ["מידות כל קיר וגובה תקרה", "נקודות מים, חשמל, גז וניקוז", "מידות יחידות, משטח ומרווחי מעבר"] : ["מידות מותאמות לסוג המוצר", "משקל ודרישות התקנה", "אפשרויות התאמה אישית"];
  return <div className="category-specs"><div><Icon name="ruler" size={30} /><h3>המפרט משתנה לפי סוג המוצר</h3><p>לא נשתמש בשדות אחידים לכל הקטלוג. כל ספק נדרש למלא את הנתונים הרלוונטיים לקטגוריה.</p></div><div>{[...specific, ...common].map((item) => <span key={item}><Icon name="check" size={15} />{item}</span>)}</div><small>מידות וטווחים באתר הם מידע לדוגמה בלבד. המפרט המאומת בעמוד המוצר הוא הקובע.</small></div>;
}

export function RichProductPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find((item) => item.id === id);
  const { addCart, saved, toggleSaved, compare, toggleCompare, notify } = useStore();
  const [tab, setTab] = useState<"details" | "dimensions" | "materials" | "delivery" | "types">("details");
  const options = product ? productTypeOptions[product.category] || ["מידה סטנדרטית", "מידה גדולה", "עיצוב אישי"] : [];
  const [type, setType] = useState(options[0] || "");
  const [color, setColor] = useState(product?.color || "");
  const [quantity, setQuantity] = useState(1);
  const sku = useMemo(() => product ? `SP-${product.category.charCodeAt(0)}-${product.id.toUpperCase()}` : "", [product]);
  if (!product) return <div className="content catalog-not-found"><h1>המוצר לא נמצא</h1><Link to="/catalog">חזרה לקטלוג</Link></div>;
  return <div className="content rich-product-page">
    <div className="breadcrumbs"><Link to="/catalog">מוצרים</Link><span>/</span><span>{product.category}</span><span>/</span><strong>{product.name}</strong></div>
    <div className="rich-product-main">
      <div className="rich-gallery"><div className="main-product-image"><img src={product.image} alt={product.name} /><span>מוצר הדגמה</span></div><div className="gallery-strip">{[product, ...products.filter((item) => item.category === product.category && item.id !== product.id)].slice(0, 4).map((item, index) => <button onClick={() => index ? navigate(`/product/${item.id}`) : undefined} className={index === 0 ? "active" : ""} key={item.id}><img src={item.image} alt={item.name} /></button>)}</div></div>
      <section className="rich-product-info">
        <span className="product-sku">מק״ט {sku} · עודכן היום</span><h1>{product.name}</h1>
        <button className="supplier-link" onClick={() => navigate("/professionals")}>{product.supplier} <b>★ {product.rating}</b></button>
        <div className="rich-price">{money(product.price)}<small>מחיר לגרסה הסטנדרטית · כולל מע״מ</small></div>
        <p>פריט מקטלוג ההדגמה של SPACORA. המחיר, המידות והזמינות יוצגו כמאומתים רק לאחר חיבור קטלוג הספק.</p>
        <div className="availability"><i /><span><strong>זמין בהדגמה</strong><small>זמן אספקה משוער: {product.delivery}</small></span></div>
        <label className="product-choice">סוג / מידה<select value={type} onChange={(event) => setType(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select></label>
        <div className="product-choice"><span>גוון</span><div className="color-choices">{[product.color, "שמנת", "ירוק עמוק"].filter((value, index, all) => all.indexOf(value) === index).map((value, index) => <button className={color === value ? "active" : ""} onClick={() => setColor(value)} key={value}><i style={{ background: index === 0 ? "#c8b9a7" : index === 1 ? "#eee7d7" : "#203d2d" }} />{value}</button>)}</div></div>
        <div className="buy-row"><div className="quantity"><button onClick={() => setQuantity(Math.max(1, quantity - 1))}>−</button><span>{quantity}</span><button onClick={() => setQuantity(quantity + 1)}>+</button></div><button className="primary" onClick={() => { Array.from({ length: quantity }).forEach(() => addCart(product.id)); }}>הוספה לסל · {money(product.price * quantity)}</button></div>
        <div className="product-secondary-actions"><button className={saved.includes(product.id) ? "active" : ""} onClick={() => toggleSaved(product.id)}><Icon name="heart" />{saved.includes(product.id) ? "נשמר" : "שמירה"}</button><button className={compare.includes(product.id) ? "active" : ""} onClick={() => toggleCompare(product.id)}><Icon name="compare" />השוואה</button><button onClick={() => navigate(`/ai?prompt=${encodeURIComponent(`בדיקת התאמה של ${product.name} לחלל שלי`)}`)}><Icon name="sparkles" />בדיקת התאמה</button></div>
        {product.custom && <button className="custom-order-callout" onClick={() => { notify("נפתח תהליך עיצוב אישי. המחיר ייבדק מול הנגר."); navigate("/quotes"); }}><Icon name="ruler" /><span><strong>צריכים מידה או מבנה אחר?</strong><small>שלחו מפרט לעיצוב אישי. המחיר ייקבע רק לאחר בדיקת הנגר.</small></span><Icon name="chevron" /></button>}
      </section>
    </div>
    <div className="product-data-tabs">{[
      ["details", "פרטי המוצר"], ["dimensions", "מידות"], ["materials", "חומרים וצבעים"], ["types", "סוגים נוספים"], ["delivery", "אספקה ואחריות"],
    ].map(([value, label]) => <button className={tab === value ? "active" : ""} onClick={() => setTab(value as typeof tab)} key={value}>{label}</button>)}</div>
    <section className="product-tab-panel">
      {tab === "details" && <InfoGrid items={[["קטגוריה", product.category], ["סגנון", product.style], ["שימוש", "פנים · ביתי"], ["דגם", product.name.replace(/[^\s]+ /, "")], ["ספק", product.supplier], ["דירוג", `★ ${product.rating}`]]} />}
      {tab === "dimensions" && <><div className="dimension-visual"><Icon name="ruler" size={34} /><div><strong>{product.dimensions}</strong><span>מידות חיצוניות של המוצר</span></div></div><InfoGrid items={dimensionDetails(product.category, product.dimensions)} /><p className="measurement-warning">יש לאמת פתחים, מעברים ומידות חלל לפני הזמנה. אין להסתמך על מדידה מתמונה בלבד.</p></>}
      {tab === "materials" && <><InfoGrid items={[["חומר עיקרי", product.material], ["גוון מוצג", product.color], ["גימור", "מט טבעי"], ["עמידות", "לשימוש פנימי"], ["ניקוי", "מטלית לחה וחומר עדין"], ["דוגמית", "זמינה בהדגמה בלבד"]]} /><div className="material-swatches"><span style={{ background: "#d8c9b6" }} /><span style={{ background: "#6d4c35" }} /><span style={{ background: "#eae4d8" }} /><span style={{ background: "#263d30" }} /></div></>}
      {tab === "types" && <div className="type-variants">{options.map((option, index) => <button className={type === option ? "active" : ""} onClick={() => setType(option)} key={option}><span>{option}</span><strong>{index === 0 ? money(product.price) : index === options.length - 1 && product.custom ? "בדיקת מחיר מול נגר" : money(product.price + index * 650)}</strong><small>{index === 0 ? "הגרסה המוצגת" : "אפשרות נוספת מאותו דגם"}</small></button>)}</div>}
      {tab === "delivery" && <InfoGrid items={[["זמן אספקה", product.delivery], ["משלוח", "יחושב לפי כתובת"], ["הרכבה", "בהתאם לספק"], ["אחריות", "12 חודשים בהדגמה"], ["החזרה", "לפי תנאי הספק"], ["מלאי", "דורש אימות ספק"]]} />}
    </section>
    <section className="section-block"><div className="section-head"><div><h2>מתאים יחד</h2><p>מוצרים משלימים לעיצוב החלל</p></div><Link to="/catalog">חזרה לקטלוג</Link></div><div className="products">{products.filter((item) => item.id !== product.id).slice(0, 3).map((item) => <ProductCard id={item.id} key={item.id} />)}</div></section>
  </div>;
}

function InfoGrid({ items }: { items: [string, string][] }) {
  return <div className="info-grid">{items.map(([label, value]) => <div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>;
}

function dimensionDetails(category: string, dimensions: string): [string, string][] {
  if (category === "ספות" || category === "כורסאות") return [["מידות כלליות", dimensions], ["גובה מושב", "44 ס״מ"], ["עומק מושב", "62 ס״מ"], ["גובה רגליים", "14 ס״מ"], ["מקומות ישיבה", category === "ספות" ? "3–4" : "1"], ["משקל מרבי", "לפי מפרט ספק"]];
  if (category.includes("מיטות")) return [["מידה חיצונית", dimensions], ["מידת מזרן", category === "מיטות ילדים" ? "90 × 200 ס״מ" : "160 × 200 ס״מ"], ["גובה ראש מיטה", "95 ס״מ"], ["גובה מסגרת", "38 ס״מ"], ["ארגז מצעים", "לפי סוג נבחר"], ["משקל מרבי", "לפי מפרט ספק"]];
  if (category === "ארונות") return [["מידות כלליות", dimensions], ["עומק פנימי", "56 ס״מ"], ["מספר דלתות", "4"], ["מספר מדפים", "6"], ["עובי לוחות", "18 מ״מ"], ["מרווח פתיחה", "80 ס״מ"]];
  if (category.includes("שולחנות")) return [["מידות כלליות", dimensions], ["עובי משטח", "3 ס״מ"], ["מרווח בין רגליים", "לפי הדגם"], ["מספר סועדים", "6–8"], ["מצב פתוח", "לפי סוג נבחר"], ["משקל", "לפי מפרט ספק"]];
  return [["מידות כלליות", dimensions], ["רוחב", "לפי מפרט"], ["גובה", "לפי מפרט"], ["עומק", "לפי מפרט"], ["משקל", "דורש אימות ספק"], ["מרווח התקנה", "לפי סוג המוצר"]];
}
