import { createBrowserRouter } from "react-router";
import { ContactPage } from "./pages/ContactPage";
import { DashboardPage } from "./pages/DashboardPage";
import { RecipesPage } from "./pages/RecipesPage";
import { RecipeDetailPage } from "./pages/RecipeDetailPage";
import { SearchPage } from "./pages/SearchPage";
import { LoginPage } from "./pages/LoginPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardPage,
  },
  {
    path: "/contact",
    Component: ContactPage,
  },
  {
    path: "/recipes",
    Component: RecipesPage,
  },
  {
    path: "/recipe/:id",
    Component: RecipeDetailPage,
  },
  {
    path: "/search",
    Component: SearchPage,
  },
  {
    path: "/login",
    Component: LoginPage,
  },
]);
