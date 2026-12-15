export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  supplier: string;
  material: string;
  color: string;
  style: string;
  dimensions: string;
  delivery: string;
  rating: number;
  custom: boolean;
};

export const products: Product[] = [
  { id: "lune", name: "ספת Lune מודולרית", category: "ספות", price: 8900, image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1200&q=85", supplier: "Nordic House", material: "בד ארוג", color: "שמנת", style: "מודרני חם", dimensions: "290 × 105 × 72 ס״מ", delivery: "4–6 שבועות", rating: 4.8, custom: true },
  { id: "noma", name: "כורסאת Noma", category: "כורסאות", price: 3490, image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1200&q=85", supplier: "Form Studio", material: "בד בוקלה", color: "אבן", style: "אורגני", dimensions: "82 × 84 × 76 ס״מ", delivery: "14 ימי עסקים", rating: 4.9, custom: true },
  { id: "travertine", name: "שולחן Travertine", category: "שולחנות סלון", price: 4850, image: "https://images.unsplash.com/photo-1532372320572-cda25653a694?auto=format&fit=crop&w=1200&q=85", supplier: "Atelier Stone", material: "אבן טבעית", color: "בז׳", style: "מינימליסטי", dimensions: "120 × 70 × 34 ס״מ", delivery: "3–4 שבועות", rating: 4.7, custom: false },
  { id: "oak-dining", name: "שולחן אוכל Oakline", category: "שולחנות אוכל", price: 6200, image: "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=1200&q=85", supplier: "Woodland", material: "אלון מלא", color: "עץ טבעי", style: "סקנדינבי", dimensions: "220 × 95 × 75 ס״מ", delivery: "5–7 שבועות", rating: 4.6, custom: true },
  { id: "cloud-bed", name: "מיטת Cloud", category: "מיטות", price: 7350, image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85", supplier: "Maison Sleep", material: "בד פשתן", color: "חול", style: "יוקרתי", dimensions: "180 × 215 × 105 ס״מ", delivery: "4 שבועות", rating: 4.8, custom: true },
  { id: "arc-lamp", name: "מנורת Arc", category: "תאורה", price: 1890, image: "https://images.unsplash.com/photo-1540932239986-30128078f3c5?auto=format&fit=crop&w=1200&q=85", supplier: "Light Lab", material: "פליז וזכוכית", color: "פליז", style: "מודרני", dimensions: "גובה 165 ס״מ", delivery: "7 ימי עסקים", rating: 4.5, custom: false },
  { id: "linen-chair", name: "כיסא Linen", category: "כיסאות", price: 1290, image: "https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=1200&q=85", supplier: "Form Studio", material: "עץ ובד", color: "שמנת", style: "Japandi", dimensions: "48 × 54 × 82 ס״מ", delivery: "10 ימי עסקים", rating: 4.7, custom: false },
  { id: "soft-rug", name: "שטיח Soft Geometry", category: "שטיחים", price: 2380, image: "https://images.unsplash.com/photo-1600166898405-da9535204843?auto=format&fit=crop&w=1200&q=85", supplier: "Weave & Co", material: "צמר טבעי", color: "חול", style: "אורגני", dimensions: "200 × 300 ס״מ", delivery: "12 ימי עסקים", rating: 4.6, custom: true },
  { id: "linea-wardrobe", name: "ארון Linea", category: "ארונות", price: 12400, image: "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=1200&q=85", supplier: "Woodland", material: "אלון ופורניר", color: "אלון טבעי", style: "מודרני חם", dimensions: "240 × 60 × 260 ס״מ", delivery: "6–8 שבועות", rating: 4.8, custom: true },
  { id: "grow-desk", name: "שולחן לימודים Grow", category: "שולחנות עבודה", price: 2890, image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&w=1200&q=85", supplier: "Young Space", material: "עץ ליבנה ומתכת", color: "לבן שבור", style: "מודרני", dimensions: "120 × 60 × 56–76 ס״מ", delivery: "14 ימי עסקים", rating: 4.7, custom: true },
  { id: "noya-bed", name: "מיטת ילדים Noya", category: "מיטות ילדים", price: 4250, image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=1200&q=85", supplier: "Young Space", material: "עץ ובד רחיץ", color: "בז׳ ורוד", style: "אלגנטי", dimensions: "100 × 210 × 95 ס״מ", delivery: "3–4 שבועות", rating: 4.8, custom: true },
  { id: "salon-chair", name: "כיסא ספר Pro Curve", category: "כיסאות ספר", price: 4290, image: "/assets/beauty-salon.png", supplier: "Salon Pro", material: "מתכת וריפוד רחיץ", color: "ירוק עמוק", style: "יוקרתי", dimensions: "68 × 72 × 88–102 ס״מ", delivery: "3–4 שבועות", rating: 4.8, custom: false },
  { id: "nail-station", name: "שולחן מניקור Duo", category: "שולחנות מניקור", price: 5600, image: "/assets/beauty-salon.png", supplier: "Beauty Works", material: "פורניר ומשטח עמיד", color: "שמנת", style: "מודרני חם", dimensions: "140 × 55 × 76 ס״מ", delivery: "4–5 שבועות", rating: 4.7, custom: true },
  { id: "treatment-bed", name: "מיטת קוסמטיקה Aura", category: "מיטות טיפולים", price: 7450, image: "/assets/beauty-salon.png", supplier: "Clinic Form", material: "ריפוד רפואי רחיץ", color: "אבן", style: "מינימליסטי", dimensions: "190 × 72 × 62–88 ס״מ", delivery: "3 שבועות", rating: 4.9, custom: false },
  { id: "milano-sofa", name: "ספת אירוח Milano", category: "ספות", price: 14900, image: "/assets/classic-living.png", supplier: "Maison Living", material: "בד פרפורמנס רחיץ", color: "אייבורי", style: "קלאסי עכשווי", dimensions: "340 × 110 × 76 ס״מ", delivery: "6–8 שבועות", rating: 4.9, custom: true },
  { id: "verona-island", name: "אי מטבח Verona", category: "איים למטבח", price: 28500, image: "/assets/classic-kitchen.png", supplier: "Cucina Atelier", material: "אגוז ואבן טבעית", color: "חום ושמנת", style: "קלאסי עכשווי", dimensions: "280 × 110 × 92 ס״מ", delivery: "8–10 שבועות", rating: 4.9, custom: true },
  { id: "heritage-table", name: "שולחן אירוח Heritage", category: "שולחנות אוכל", price: 11800, image: "/assets/classic-dining.png", supplier: "Maison Living", material: "אגוז מלא", color: "אגוז כהה", style: "קלאסי עכשווי", dimensions: "260 × 115 × 76 ס״מ", delivery: "6 שבועות", rating: 4.8, custom: true },
  { id: "belle-guest-bed", name: "מיטת אורחים Belle", category: "מיטות", price: 7900, image: "/assets/guest-bedroom.png", supplier: "Maison Sleep", material: "בד ארוג ועץ", color: "בז׳", style: "קלאסי עכשווי", dimensions: "170 × 215 × 110 ס״מ", delivery: "4–5 שבועות", rating: 4.8, custom: true },
];

export const projects = [
  { id: "apartment", name: "הדירה ברחוב הגפן", type: "דירת 4 חדרים", budget: 120000, spent: 68400, progress: 62, rooms: 5, status: "בתכנון", image: "/assets/spacora-hero.png" },
  { id: "office", name: "משרדי Arco", type: "משרד", budget: 240000, spent: 91500, progress: 38, rooms: 8, status: "בחירת מוצרים", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85" },
  { id: "bedroom", name: "חדר שינה הורים", type: "חלל בודד", budget: 35000, spent: 28900, progress: 84, rooms: 1, status: "לקראת הזמנה", image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=85" },
];

export const inspirations = [
  { title: "שקט חומרי", style: "אורגני", image: "/assets/spacora-hero.png" },
  { title: "אור צפוני", style: "סקנדינבי", image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85" },
  { title: "קווים רכים", style: "מודרני חם", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=85" },
  { title: "אבן ואור", style: "ים תיכוני", image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85" },
  { title: "מינימליזם שקט", style: "Japandi", image: "https://images.unsplash.com/photo-1615529182904-14819c35db37?auto=format&fit=crop&w=900&q=85" },
  { title: "מונוכרום עשיר", style: "יוקרתי", image: "https://images.unsplash.com/photo-1600210491369-e753d80a41f3?auto=format&fit=crop&w=900&q=85" },
];

export const quotes = [
  { id: "Q-1048", title: "נגרות סלון ומזנון", supplier: "Woodland", amount: 18400, status: "התקבלה הצעה", date: "12.06.2025" },
  { id: "Q-1042", title: "ספת Lune במידה מיוחדת", supplier: "נגריית Woodland", amount: 0, status: "בבדיקת מחיר מול הנגר", date: "09.06.2025" },
  { id: "Q-1036", title: "תאורה לכל הדירה", supplier: "Light Lab", amount: 7200, status: "ממתינה לתגובה", date: "03.06.2025" },
];

export const orders = [
  { id: "SP-58291", supplier: "Form Studio", total: 4780, status: "בייצור", date: "28.05.2025", eta: "24.06.2025" },
  { id: "SP-57940", supplier: "Atelier Stone", total: 4850, status: "נשלחה", date: "14.05.2025", eta: "16.06.2025" },
];

export const money = (value: number) => new Intl.NumberFormat("he-IL", { style: "currency", currency: "ILS", maximumFractionDigits: 0 }).format(value);
