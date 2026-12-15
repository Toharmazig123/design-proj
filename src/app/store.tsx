import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

type CartLine = { id: string; quantity: number };
type DemoProject = { id: string; name: string; type: string; budget: number; progress: number; rooms: number; status: string; image: string; spent: number };
type StoreValue = {
  saved: string[];
  compare: string[];
  cart: CartLine[];
  extraProjects: DemoProject[];
  toggleSaved: (id: string) => void;
  toggleCompare: (id: string) => void;
  addCart: (id: string) => void;
  setQuantity: (id: string, quantity: number) => void;
  removeCart: (id: string) => void;
  addProject: (project: DemoProject) => void;
  toast: string;
  notify: (message: string) => void;
};

const Store = createContext<StoreValue | null>(null);
const read = <T,>(key: string, fallback: T): T => {
  try { return JSON.parse(localStorage.getItem(key) || "") as T; } catch { return fallback; }
};

export function StoreProvider({ children }: { children: ReactNode }) {
  const [saved, setSaved] = useState<string[]>(() => read("spacora-saved", ["noma"]));
  const [compare, setCompare] = useState<string[]>(() => read("spacora-compare", ["lune", "noma"]));
  const [cart, setCart] = useState<CartLine[]>(() => read("spacora-cart", [{ id: "travertine", quantity: 1 }]));
  const [extraProjects, setExtraProjects] = useState<DemoProject[]>(() => read("spacora-projects", []));
  const [toast, setToast] = useState("");
  useEffect(() => localStorage.setItem("spacora-saved", JSON.stringify(saved)), [saved]);
  useEffect(() => localStorage.setItem("spacora-compare", JSON.stringify(compare)), [compare]);
  useEffect(() => localStorage.setItem("spacora-cart", JSON.stringify(cart)), [cart]);
  useEffect(() => localStorage.setItem("spacora-projects", JSON.stringify(extraProjects)), [extraProjects]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(""), 2600); };
  const toggleSaved = (id: string) => { setSaved((v) => v.includes(id) ? v.filter((x) => x !== id) : [...v, id]); notify(saved.includes(id) ? "הפריט הוסר מהמועדפים" : "הפריט נשמר במועדפים"); };
  const toggleCompare = (id: string) => { setCompare((v) => v.includes(id) ? v.filter((x) => x !== id) : v.length < 4 ? [...v, id] : v); notify(compare.includes(id) ? "הפריט הוסר מההשוואה" : compare.length >= 4 ? "ניתן להשוות עד 4 מוצרים" : "הפריט נוסף להשוואה"); };
  const addCart = (id: string) => { setCart((v) => v.some((x) => x.id === id) ? v.map((x) => x.id === id ? { ...x, quantity: x.quantity + 1 } : x) : [...v, { id, quantity: 1 }]); notify("המוצר נוסף לסל"); };
  const setQuantity = (id: string, quantity: number) => setCart((v) => quantity < 1 ? v.filter((x) => x.id !== id) : v.map((x) => x.id === id ? { ...x, quantity } : x));
  return <Store.Provider value={{ saved, compare, cart, extraProjects, toggleSaved, toggleCompare, addCart, setQuantity, removeCart: (id) => setCart((v) => v.filter((x) => x.id !== id)), addProject: (p) => setExtraProjects((v) => [...v, p]), toast, notify }}>{children}</Store.Provider>;
}

export function useStore() {
  const value = useContext(Store);
  if (!value) throw new Error("StoreProvider missing");
  return value;
}
