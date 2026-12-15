import { useEffect, useState } from "react";
import { supabase } from "./supabase";

export type DatabaseProduct = {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  category_id: string | null;
  price: number;
  sale_price: number | null;
  material: string | null;
  color: string | null;
  style: string | null;
  width_cm: number | null;
  height_cm: number | null;
  depth_cm: number | null;
  length_cm: number | null;
  diameter_cm: number | null;
  stock_quantity: number | null;
  delivery_days: number | null;
  is_customizable: boolean;
  is_active: boolean;

  product_images: {
    image_url: string;
    is_main: boolean;
    sort_order: number;
  }[];
};

export function useProducts() {
  const [products, setProducts] =
    useState<DatabaseProduct[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let requestId = 0;

    async function loadProducts() {
      const current = ++requestId;

      try {
        const { data, error } = await supabase
          .from("products")
          .select(`
            *,
            product_images (
              image_url,
              is_main,
              sort_order
            )
          `)
          .eq("is_active", true)
          .order("created_at", {
            ascending: false,
          });

        if (!active || current !== requestId) return;

        if (error) {
          setError(error.message);
          return;
        }

        setProducts(data || []);
        setError("");
      } catch {
        if (active && current === requestId) {
          setError("שגיאה בטעינת המוצרים");
        }
      } finally {
        if (active && current === requestId) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    window.addEventListener("focus", loadProducts);

    return () => {
      active = false;
      window.removeEventListener("focus", loadProducts);
    };
  }, []);

  return { products, loading, error };
}

export function getProductImage(product: DatabaseProduct) {
  const images = [...(product.product_images || [])];

  return (
    images.find((image) => image.is_main)?.image_url ||
    images.sort(
      (a, b) => a.sort_order - b.sort_order
    )[0]?.image_url ||
    ""
  );
}

export function getProductPrice(product: DatabaseProduct) {
  return product.sale_price ?? product.price;
}