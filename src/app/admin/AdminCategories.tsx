import { useEffect, useState } from "react";
import { Link } from "react-router";
import { supabase } from "../supabase";
import "./admin.css";

type Category = {
  id: string;
  name: string;
  parent_id: string | null;
  is_active: boolean;
};

export default function AdminCategories() {
  const [categories, setCategories] =
    useState<Category[]>([]);

  const [name, setName] = useState("");
  const [parentId, setParentId] = useState("");
  const [message, setMessage] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadCategories();
  }, []);

  async function loadCategories() {
    const { data, error } = await supabase
      .from("categories")
      .select("*")
      .order("name");

    if (error) {
      setMessage(error.message);
      return;
    }

    setCategories(data || []);
  }

  async function addCategory(
    event: React.FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (!name.trim()) return;

    const exists = categories.some(
      (category) =>
        category.name === name.trim() &&
        category.parent_id === (parentId || null)
    );

    if (exists) {
      setMessage("הקטגוריה כבר קיימת");
      return;
    }

    setSaving(true);

    const { error } = await supabase
      .from("categories")
      .insert({
        name: name.trim(),
        parent_id: parentId || null,
        is_active: true,
      });

    setSaving(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setName("");
    setParentId("");
    setMessage("הקטגוריה נוספה בהצלחה");

    await loadCategories();
  }

  async function deleteCategory(id: string) {
    if (!window.confirm("למחוק את הקטגוריה?")) {
      return;
    }

    const { error } = await supabase
      .from("categories")
      .delete()
      .eq("id", id)
      .select("id")
      .single();

    if (error) {
      setMessage(
        "המחיקה נכשלה. בדקי אם קיימים מוצרים או תתי קטגוריות משויכים"
      );
      return;
    }

    setMessage("הקטגוריה נמחקה");
    await loadCategories();
  }

  async function editCategory(category: Category) {
    const newName = window.prompt(
      "שם הקטגוריה החדש",
      category.name
    );

    if (!newName?.trim()) return;

    const { error } = await supabase
      .from("categories")
      .update({ name: newName.trim() })
      .eq("id", category.id)
      .select("id")
      .single();

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("הקטגוריה עודכנה");
    await loadCategories();
  }

  function getCategoryPath(category: Category) {
    const names = [category.name];
    const visited = new Set([category.id]);

    let parent = categories.find(
      (item) => item.id === category.parent_id
    );

    while (parent && !visited.has(parent.id)) {
      visited.add(parent.id);
      names.unshift(parent.name);

      const nextId = parent.parent_id;

      parent = categories.find(
        (item) => item.id === nextId
      );
    }

    return names.join(" / ");
  }

  return (
    <div className="admin-main" dir="rtl">
      <Link to="/admin">חזרה לדשבורד</Link>

      <div className="admin-header">
        <div>
          <small>SPACORA CATEGORIES</small>
          <h1>ניהול קטגוריות</h1>
          <p>{categories.length} קטגוריות במערכת</p>
        </div>
      </div>

      <form
        className="product-form"
        onSubmit={addCategory}
      >
        <h2>הוספת קטגוריה</h2>

        <label>
          שם הקטגוריה
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="לדוגמה ספות"
            required
          />
        </label>

        <label>
          קטגוריית אב

          <select
            value={parentId}
            onChange={(e) => setParentId(e.target.value)}
          >
            <option value="">קטגוריה ראשית</option>

            {categories.map((category) => (
              <option
                key={category.id}
                value={category.id}
              >
                {getCategoryPath(category)}
              </option>
            ))}
          </select>
        </label>

        <button
          className="admin-primary"
          type="submit"
          disabled={saving}
        >
          {saving ? "שומר..." : "הוספת קטגוריה"}
        </button>
      </form>

      {message && <p role="status">{message}</p>}

      <div className="admin-table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>שם הקטגוריה</th>
              <th>מסלול הקטגוריה</th>
              <th>סוג</th>
              <th>פעולות</th>
            </tr>
          </thead>

          <tbody>
            {categories.map((category) => (
              <tr key={category.id}>
                <td>{category.name}</td>

                <td>{getCategoryPath(category)}</td>

                <td>
                  {category.parent_id
                    ? "תת קטגוריה"
                    : "ראשית"}
                </td>

                <td>
                  <button
                    onClick={() => editCategory(category)}
                  >
                    עריכה
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteCategory(category.id)}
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