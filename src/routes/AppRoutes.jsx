import { Routes, Route } from "react-router-dom";
import MainLayout from "../layout/MainLayout";

import Home from "../pages/Home";
import AboutUs from "../pages/AboutUs";
import Terms from "../pages/Terms";
import Privacy from "../pages/Privacy";
import Refund from "../pages/Refund";
import Shipping from "../pages/Shipping";
import Payment from "../pages/Payment";
import Contact from "../pages/Contact";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<MainLayout />}>
        <Route path="/" element={<Home />} />
<Route path="/about" element={<AboutUs />} />
<Route path="/contact" element={<Contact />} />
<Route path="/terms" element={<Terms />} />
<Route path="/privacy" element={<Privacy />} />
<Route path="/shipping" element={<Shipping />} />
<Route path="/refund" element={<Refund />} />
<Route path="/payment" element={<Payment />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;