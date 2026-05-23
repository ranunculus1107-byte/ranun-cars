import { useVehicles } from "@/context/VehicleContext";
import {
  Bike,
  Car,
  Fuel,
  Gauge,
  Phone,
  Star,
  Truck,
  User,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Vehicles = () => {
  const [activeTab, setActiveTab] = useState("all");
  const { vehicles } = useVehicles();

  const filteredVehicles =
    activeTab === "all"
      ? vehicles
      : vehicles.filter((vehicle) => vehicle.type === activeTab);

  const getTypeIcon = (type) => {
    switch (type) {
      case "car":
        return <Car className="w-4 h-4" />;
      case "bike":
        return <Bike className="w-4 h-4" />;
      case "heavy":
        return <Truck className="w-4 h-4" />;
      default:
        return <Car className="w-4 h-4" />;
    }
  };

  const tabs = [
    { value: "all", label: "All" },
    { value: "car", label: "Cars" },
    { value: "bike", label: "Bikes" },
    { value: "heavy", label: "Heavy" },
  ];

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ backgroundColor: "#0a0e1a" }}
    >
      <div className="max-w-7xl mx-auto">
        <h1
          className="text-4xl font-bold text-center mb-8"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#d4af37",
          }}
        >
          Our Vehicles
        </h1>

        {/* Tabs */}
        <div className="flex justify-center gap-3 mb-8 flex-wrap">
          {tabs.map((tab) => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              className="px-6 py-2 rounded-full font-semibold transition-all duration-200 hover:bg-[#374151]"
              style={
                activeTab === tab.value
                  ? {
                      background:
                        "linear-gradient(135deg, #d4af37 0%, #b8962e 100%)",
                      color: "#0a0e1a",
                    }
                  : { backgroundColor: "#1f2937", color: "#9ca3af" }
              }
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_10px_40px_rgba(212,175,55,0.15)] group"
              style={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
              }}
            >
              <div
                className="aspect-video relative"
                style={{ backgroundColor: "#1f2937" }}
              >
                <img
                  src={vehicle.image}
                  alt={vehicle.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span
                  className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                  style={{
                    backgroundColor: "#d4af37",
                    color: "#0a0e1a",
                  }}
                >
                  {getTypeIcon(vehicle.type)} {vehicle.type}
                </span>
              </div>
              <div className="p-5">
                <h3
                  className="font-semibold text-xl mb-2"
                  style={{ color: "#f5f5f5" }}
                >
                  {vehicle.name}
                </h3>
                <p
                  className="font-bold text-2xl mb-4"
                  style={{ color: "#d4af37" }}
                >
                  ₹{vehicle.price.toLocaleString()}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#9ca3af" }}
                  >
                    <Fuel className="w-4 h-4" />
                    {vehicle.fuel}
                  </div>
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#9ca3af" }}
                  >
                    <Gauge className="w-4 h-4" />
                    {vehicle.transmission}
                  </div>
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#9ca3af" }}
                  >
                    <Zap className="w-4 h-4" />
                    {vehicle.mileage}
                  </div>
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#9ca3af" }}
                  >
                    <Star className="w-4 h-4" style={{ color: "#d4af37" }} />
                    {vehicle.safetyRating}/5
                  </div>
                </div>

                <div
                  className="border-t pt-4 mb-4"
                  style={{ borderColor: "#374151" }}
                >
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#f5f5f5" }}
                  >
                    <User className="w-4 h-4" style={{ color: "#9ca3af" }} />
                    <span>{vehicle.owner.name}</span>
                  </div>
                  <div
                    className="flex items-center gap-2 text-sm"
                    style={{ color: "#9ca3af" }}
                  >
                    <Phone className="w-4 h-4" />
                    <span>{vehicle.owner.phone}</span>
                  </div>
                </div>

                <Link
                  to="/buyer-form"
                  className="block w-full text-center py-3 rounded-xl font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)]"
                  style={{
                    background:
                      "linear-gradient(135deg, #d4af37 0%, #b8962e 100%)",
                    color: "#0a0e1a",
                  }}
                >
                  Inquire Now
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Vehicles;
