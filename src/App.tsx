import { BrowserRouter as Router, Navigate, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import HomePage from "./pages/home/HomePage";
import WorkPage from "./pages/work/WorkPage";
import WorkDetailPage from "./pages/work/WorkDetailPage";
import AboutPage from "./pages/about/AboutPage";
import ServicesPage from "./pages/services/ServicesPage";
import ContactPage from "./pages/contact/ContactPage";
import ProcessPage from "./pages/process/ProcessPage";
import { ROUTES } from "./routes";
import FaqsPage from "./pages/faqs/FaqsPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path={ROUTES.HOME} element={<HomePage />} />
        <Route path={ROUTES.WORK} element={<WorkPage />} />
        <Route path={ROUTES.WORK_PROJECT} element={<WorkDetailPage />} />
        <Route path={ROUTES.SERVICES} element={<ServicesPage />} />
        <Route path={ROUTES.ABOUT} element={<AboutPage />} />
        <Route path={ROUTES.PROCESS} element={<ProcessPage />} />
        {/* L'ancienne page newsletter renvoie vers le contact. */}
        <Route
          path="/subscribe"
          element={<Navigate to={ROUTES.CONTACT} replace />}
        />
        <Route path={ROUTES.CONTACT} element={<ContactPage />} />
        <Route path={ROUTES.FAQS} element={<FaqsPage />} />
      </Routes>
      <Analytics />
    </Router>
  );
}

export default App;
