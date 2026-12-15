import { useEffect, useState } from "react";
import { Link } from "react-router";
import { supabase } from "../supabase";
import "./admin.css";

type Product = {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  price: number;
  material: string | null;
  color: string | null;
  style: string | null;
  width_cm: number | null;
  height_cm: number | null;
  depth_cm: number | null;
  stock_quantity: number | null;
  delivery_days: number | null;
  is_active: boolean;
  category_id: string | null;
};

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [search, setSearch] = useState("");
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<
    { id: string; name: string; parent_id: string | null }[]
    >([]);
  const [message, setMessage] = useState("");

 useEffect(() => {
  loadProducts();
  loadCategories();
}, []);

async function loadCategories() {
  const { data, error } = await supabase
    .from("categories")
    .select("id, name, parent_id")
    .order("name");

  if (error) {
    setMessage(error.message);
    return;
  }

  setCategories(data || []);
}

  async function loadProducts() {
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      setMessage(error.message);
      return;
    }

    setProducts(data || []);
  }

  async function saveProduct(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    const form = new FormData(event.currentTarget);

    const numberValue = (key: string) => {
      const value = form.get(key);
      return value === "" || value === null
        ? null
        : Number(value);
    };

    const product = {
    category_id: form.get("category_id") || null,
      sku: String(form.get("sku")).trim(),
      name: String(form.get("name")).trim(),
      description: String(form.get("description")),
      price: Number(form.get("price")),
      material: String(form.get("material")),
      color: String(form.get("color")),
      style: String(form.get("style")),
      width_cm: numberValue("width_cm"),
      height_cm: numberValue("height_cm"),
      depth_cm: numberValue("depth_cm"),
      stock_quantity: numberValue("stock_quantity") ?? 0,
      delivery_days: numberValue("delivery_days"),
      is_active: form.has("is_active"),
    };

    if (!product.name || !product.sku) {
      setMessage("יש להזין שם מוצר ומק״ט");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      const result = editing
        ? await supabase
            .from("products")
            .update(product)
            .eq("id", editing.id)
            .select("id")
            .single()
        : await supabase
            .from("products")
            .insert(product)
            .select("id")
            .single();

      if (result.error) {
        setMessage(
          result.error.code === "23505"
            ? "קיים כבר מוצר עם מק״ט זה"
            : result.error.message
        );
        return;
      }

      setMessage("המוצר נשמר בהצלחה");
      setShowForm(false);
      setEditing(null);

      await loadProducts();
    } catch {
      setMessage("שגיאה בשמירת המוצר");
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(id: string) {
    if (!window.confirm("האם למחוק את המוצר לצמיתות?")) {
      return;
    }

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", id)
      .select("id")
      .single();

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("המוצר נמחק בהצלחה");
    await loadProducts();
  }

  const filteredProducts = products.filter((product) =>
    `${product.name} ${product.sku}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="admin-main" dir="rtl">

      <Link to="/admin">חזרה לדשבורד</Link>

      <div className="admin-header">
        <div>
          <h1>ניהול מוצרים</h1>
          <p>{products.length} מוצרים במערכת</p>
        </div>

        <button
          className="admin-primary"
          onClick={() => {
            setEditing(null);
            setMessage("");
            setShowForm(true);
          }}
        >
          + הוספת מוצר
        </button>
      </div>

      {message && <p role="status">{message}</p>}

      {showForm && (
        <form
          key={editing?.id ?? "new"}
          className="product-form"
          onSubmit={saveProduct}
        >
          <h2>
            {editing ? "עריכת מוצר" : "הוספת מוצר חדש"}
          </h2>

          <label>
            מק״ט
            <input
              name="sku"
              defaultValue={editing?.sku}
              required
            />
          </label>

          <label>
            שם המוצר
            <input
              name="name"
              defaultValue={editing?.name}
              required
            />
          </label>

            <label>
            קטגוריה

            <select
                key={categories.length}
                name="category_id"
                defaultValue={editing?.category_id ?? ""}
                required
            >
                <option value="">בחרי קטגוריה</option>

                {categories.map((category) => (
                <option
                    key={category.id}
                    value={category.id}
                >
                    {category.name}
                </option>
                ))}
            </select>
            </label>
          <label>
            תיאור המוצר
            <textarea
              name="description"
              defaultValue={editing?.description ?? ""}
            />
          </label>

          <label>
            מחיר מכירה בשקלים
            <input
              name="price"
              type="number"
              min="0"
              step="0.01"
              defaultValue={editing?.price}
              required
            />
          </label>

          <label>
            חומר
            <input
              name="material"
              defaultValue={editing?.material ?? ""}
            />
          </label>

          <label>
            צבע
            <input
              name="color"
              defaultValue={editing?.color ?? ""}
            />
          </label>

          <label>
            סגנון עיצובי
            <input
              name="style"
              defaultValue={editing?.style ?? ""}
            />
          </label>

          <label>
            רוחב בס״מ
            <input
              name="width_cm"
              type="number"
              min="0"
              step="0.01"
              defaultValue={editing?.width_cm ?? ""}
            />
          </label>

          <label>
            גובה בס״מ
            <input
              name="height_cm"
              type="number"
              min="0"
              step="0.01"
              defaultValue={editing?.height_cm ?? ""}
            />
          </label>

          <label>
            עומק בס״מ
            <input
              name="depth_cm"
              type="number"
              min="0"
              step="0.01"
              defaultValue={editing?.depth_cm ?? ""}
            />
          </label>

          <label>
            כמות במלאי
            <input
              name="stock_quantity"
              type="number"
              min="0"
              defaultValue={editing?.stock_quantity ?? 0}
            />
          </label>

          <label>
            זמן אספקה בימים
            <input
              name="delivery_days"
              type="number"
              min="0"
              defaultValue={editing?.delivery_days ?? ""}
            />
          </label>

          <label>
            <input
              type="checkbox"
              name="is_active"
              defaultChecked={editing?.is_active ?? false}
            />
            מוצר פעיל באתר
          </label>

          <button
            className="admin-primary"
            type="submit"
            disabled={saving}
          >
            {saving ? "שומר..." : "שמירת מוצר"}
          </button>

          <button
            type="button"
            onClick={() => {
              setShowForm(false);
              setEditing(null);
            }}
          >
            ביטול
          </button>
        </form>
      )}

      <input
        className="admin-search"
        placeholder="חיפוש לפי שם מוצר או מק״ט..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>מק״ט</th>
              <th>שם מוצר</th>
              <th>מחיר</th>
              <th>מלאי</th>
              <th>סטטוס</th>
              <th>פעולות</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td>₪{product.price.toLocaleString()}</td>
                <td>{product.stock_quantity}</td>

                <td>
                  {product.is_active ? "פעיל" : "מוסתר"}
                </td>

                <td>
                  <button
                    onClick={() => {
                      setEditing(product);
                      setShowForm(true);
                      setMessage("");
                    }}
                  >
                    עריכה
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteProduct(product.id)}
                  >
                    מחיקה
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}