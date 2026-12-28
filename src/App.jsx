import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/Layout";
import HomePage from "./pages/HomePage";
import SolutionsPage from "./pages/SolutionsPage";
import ContactPage from "./pages/ContactPage";
import PrivacyPage from "./pages/PrivacyPage";
import CompanyPage from "./pages/CompanyPage";
import NotFoundPage from "./pages/NotFoundPage";
import {
  ProductsPage,
  TechnologyPage,
  IndustriesPage,
  DetailPage,
} from "./pages/Portfolio";
import { portfolio } from "./data/portfolio";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="products" element={<ProductsPage />} />
        <Route path="technology" element={<TechnologyPage />} />
        {portfolio.map((item) => (
          <Route
            key={item.id}
            path={item.path}
            element={<DetailPage item={item} />}
          />
        ))}
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="company" element={<CompanyPage />} />
        <Route path="solutions" element={<SolutionsPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<PrivacyPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
