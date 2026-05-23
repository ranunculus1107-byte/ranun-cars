import Layout from "@/components/Layout";
import { VehicleProvider } from "@/context/VehicleContext";
import About from "@/pages/About";
import BuyerForm from "@/pages/BuyerForm";
import Home from "@/pages/Home";
import Safety from "@/pages/Safety";
import Vehicles from "@/pages/Vehicles";
import { Route, Routes } from "react-router-dom";

export default function App() {
  return (
    <VehicleProvider>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/vehicles" element={<Vehicles />} />
          <Route path="/buyer-form" element={<BuyerForm />} />
          <Route path="/safety" element={<Safety />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </Layout>
    </VehicleProvider>
  );
}
