import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import { supabase } from "../supabase";
import "./admin.css";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [stats, setStats] = useState({
    products: 0,
    categories: 0,
    suppliers: 0,
    activeProducts: 0,
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    setLoading(true);
    setError("");

    try {
      const results = await Promise.all([
        supabase
          .from("products")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("categories")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("suppliers")
          .select("*", { count: "exact", head: true }),

        supabase
          .from("products")
          .select("*", { count: "exact", head: true })
          .eq("is_active", true),
      ]);

      if (results.some((result) => result.error)) {
        throw new Error("Database error");
      }

      setStats({
        products: results[0].count ?? 0,
        categories: results[1].count ?? 0,
        suppliers: results[2].count ?? 0,
        activeProducts: results[3].count ?? 0,
      });
    } catch {
      setError("שגיאה בטעינת הנתונים");
    } finally {
      setLoading(false);
    }
  }

  async function logout() {
    const { error } = await supabase.auth.signOut();

    if (error) {
      setError("ההתנתקות נכשלה");
      return;
    }

    navigate("/login");
  }

  return (
    <div className="admin-layout" dir="rtl">
      <aside className="admin-sidebar">
        <h2>SPACORA</h2>
        <small>ADMIN PANEL</small>

        <nav>
          <Link to="/admin">דשבורד</Link>
          <Link to="/admin/products">
            ניהול מוצרים
          </Link>
          <Link to="/admin/categories">
            ניהול קטגוריות
            </Link>
          <Link to="/catalog">צפייה בקטלוג</Link>
          <Link to="/">חזרה לאתר</Link>
        </nav>

        <button onClick={logout}>
          התנתקות
        </button>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <small>BUSINESS OVERVIEW</small>
            <h1>בוקר טוב טוהר</h1>
            <p>ברוכה הבאה למערכת הניהול של SPACORA</p>
          </div>

          <button
            className="admin-primary"
            onClick={loadStats}
          >
            רענון נתונים
          </button>
        </div>

        {error && <p role="alert">{error}</p>}

        {loading ? (
          <p>טוען נתונים...</p>
        ) : (
          <div className="admin-stats">
            <div className="admin-card">
              <span>סה״כ מוצרים</span>
              <h2>{stats.products}</h2>
            </div>

            <div className="admin-card">
              <span>מוצרים פעילים</span>
              <h2>{stats.activeProducts}</h2>
            </div>

            <div className="admin-card">
              <span>קטגוריות</span>
              <h2>{stats.categories}</h2>
            </div>

            <div className="admin-card">
              <span>ספקים</span>
              <h2>{stats.suppliers}</h2>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}