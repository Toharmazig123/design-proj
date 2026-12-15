import { createBrowserRouter } from "react-router";
import { Shell } from "./ui";
import { AIStudio, Cart, Checkout, Compare, Inspirations, Messages, NotFound, Orders, Portal, Professionals, Profile, Projects, Quotes, Saved } from "./pages";
import { DesignStudio, SimpleHome, SimpleNewProject } from "./core";
import { CatalogHub, RichProductPage } from "./catalog";
import { AuthForm, AuthLanding } from "./auth";

export const router = createBrowserRouter([
  { path: "/", Component: AuthLanding },
  { path: "/welcome", Component: AuthLanding },
  { path: "/login", element: <AuthForm mode="login" /> },
  { path: "/signup", element: <AuthForm mode="signup" /> },
  {
    path: "/",
    Component: Shell,
    children: [
      { path: "home", Component: SimpleHome },
      { path: "ai", Component: AIStudio },
      { path: "catalog", Component: CatalogHub },
      { path: "product/:id", Component: RichProductPage },
      { path: "projects", Component: Projects },
      { path: "projects/:id", Component: DesignStudio },
      { path: "new-project", Component: SimpleNewProject },
      { path: "saved", Component: Saved },
      { path: "inspirations", Component: Inspirations },
      { path: "compare", Component: Compare },
      { path: "quotes", Component: Quotes },
      { path: "cart", Component: Cart },
      { path: "checkout", Component: Checkout },
      { path: "orders", Component: Orders },
      { path: "messages", Component: Messages },
      { path: "profile", Component: Profile },
      { path: "professionals", Component: Professionals },
      { path: "portal/:role", Component: Portal },
      { path: "*", Component: NotFound },
    ],
  },
]);
