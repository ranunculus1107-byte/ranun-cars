import { useVehicles } from "@/context/VehicleContext";
import {
  AlertTriangle,
  Bike,
  Car,
  CheckCircle,
  Shield,
  Star,
  Truck,
} from "lucide-react";

const Safety = () => {
  const { vehicles } = useVehicles();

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

  const generalSafetyTips = [
    "Always wear seatbelts and helmets",
    "Follow speed limits and traffic rules",
    "Never use phone while driving",
    "Regular vehicle maintenance checks",
    "Use turn signals and check blind spots",
    "Keep safe following distance",
    "Avoid driving under fatigue",
    "Ensure proper tire pressure",
  ];

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ backgroundColor: "#0a0e1a" }}
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <Shield
            className="w-12 h-12 mx-auto mb-4"
            style={{ color: "#d4af37" }}
          />
          <h1
            className="text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#d4af37",
            }}
          >
            Vehicle Safety Measures
          </h1>
          <p className="max-w-2xl mx-auto" style={{ color: "#9ca3af" }}>
            Safety is our top priority. Learn about safety features and ratings
            for all our vehicles.
          </p>
        </div>

        {/* General Safety Tips */}
        <div
          className="rounded-xl p-6 mb-12"
          style={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
          }}
        >
          <div className="flex items-center gap-2 mb-6">
            <AlertTriangle className="w-5 h-5" style={{ color: "#eab308" }} />
            <h2 className="text-xl font-bold" style={{ color: "#f5f5f5" }}>
              General Driving Safety Tips
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generalSafetyTips.map((tip) => (
              <div key={tip} className="flex items-center gap-3">
                <CheckCircle
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "#22c55e" }}
                />
                <span style={{ color: "#f5f5f5" }}>{tip}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Vehicle Safety Ratings */}
        <h2
          className="text-2xl font-bold mb-6"
          style={{
            fontFamily: "'Playfair Display', serif",
            color: "#d4af37",
          }}
        >
          Per-Vehicle Safety Ratings
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles.map((vehicle) => (
            <div
              key={vehicle.id}
              className="rounded-xl p-6 h-full"
              style={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <h3
                  className="text-lg font-semibold"
                  style={{ color: "#f5f5f5" }}
                >
                  {vehicle.name}
                </h3>
                <span
                  className="px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1"
                  style={{
                    border: "1px solid #374151",
                    color: "#9ca3af",
                  }}
                >
                  {getTypeIcon(vehicle.type)} {vehicle.type}
                </span>
              </div>
              <div className="flex items-center gap-1 mb-3">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className="w-5 h-5"
                    style={{
                      color:
                        star <= vehicle.safetyRating ? "#eab308" : "#4b5563",
                      fill:
                        star <= vehicle.safetyRating
                          ? "#eab308"
                          : "transparent",
                    }}
                  />
                ))}
                <span
                  className="ml-2 font-semibold"
                  style={{ color: "#f5f5f5" }}
                >
                  {vehicle.safetyRating}/5
                </span>
              </div>
              <p className="text-sm" style={{ color: "#9ca3af" }}>
                {vehicle.safetyFeatures ||
                  "Comprehensive safety package with advanced braking and stability control."}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Safety;
