import { Route, Routes } from "react-router-dom";
import AboutPage from "./Components/AboutPage";
import RulesPage from "./Components/Rules";
import ScrollToTop from "./Components/ScrollToTop";
import PaymentPage from "./Pages/PaymentPage";
import Home from "./Pages/Home";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/rules" element={<RulesPage />} />
        <Route path="/payment" element={<PaymentPage />} />
      </Routes>
    </>
  );
}
