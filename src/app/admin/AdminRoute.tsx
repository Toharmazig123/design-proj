import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router";
import { supabase } from "../supabase";

export default function AdminRoute() {
  const [status, setStatus] = useState<
    "loading" | "admin" | "denied" | "guest" | "error"
  >("loading");

  useEffect(() => {
    let active = true;
    let version = 0;

    async function checkAdmin() {
      const current = ++version;

      try {
        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (!active || current !== version) return;

        if (userError || !user) {
          setStatus("guest");
          return;
        }

        const { data, error } =
          await supabase.rpc("is_admin");

        if (!active || current !== version) return;

        if (error) {
          setStatus("error");
          return;
        }

        setStatus(data === true ? "admin" : "denied");
      } catch {
        if (active && current === version) {
          setStatus("error");
        }
      }
    }

    checkAdmin();

    const { data } = supabase.auth.onAuthStateChange(
      (event) => {
        if (event === "SIGNED_OUT") {
          version++;
          setStatus("guest");
        }

        if (event === "SIGNED_IN") {
          setStatus("loading");
          setTimeout(checkAdmin, 0);
        }
      }
    );

    return () => {
      active = false;
      data.subscription.unsubscribe();
    };
  }, []);

  if (status === "loading") {
    return <div dir="rtl">בודק הרשאות...</div>;
  }

  if (status === "guest") {
    return <Navigate to="/login" replace />;
  }

  if (status === "denied") {
    return <Navigate to="/" replace />;
  }

  if (status === "error") {
    return <div dir="rtl">שגיאה בבדיקת הרשאות</div>;
  }

  return <Outlet />;
}