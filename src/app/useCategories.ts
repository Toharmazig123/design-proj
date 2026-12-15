import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type Category = {
  id: string;
  name: string;
  parent_id: string | null;
  image_url: string | null;
  is_active: boolean;
};

export function useCategories() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let requestId = 0;

    async function loadCategories() {
      const current = ++requestId;

      try {
        const { data, error } = await supabase
          .from("categories")
          .select("id, name, parent_id, image_url, is_active")
          .eq("is_active", true)
          .order("name");

        if (!active || current !== requestId) return;

        if (error) {
          setError(error.message);
          return;
        }

        setCategories(data || []);
        setError("");
      } catch {
        if (active && current === requestId) {
          setError("שגיאה בטעינת הקטגוריות");
        }
      } finally {
        if (active && current === requestId) {
          setLoading(false);
        }
      }
    }

    loadCategories();

    window.addEventListener("focus", loadCategories);

    return () => {
      active = false;
      window.removeEventListener("focus", loadCategories);
    };
  }, []);

  return { categories, loading, error };
}