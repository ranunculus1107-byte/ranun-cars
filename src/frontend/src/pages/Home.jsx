import { useVehicles } from "@/context/VehicleContext";
import {
  ArrowRight,
  Bike,
  Car,
  Search,
  Shield,
  Star,
  Truck,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Home = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const { vehicles } = useVehicles();

  const filteredVehicles = vehicles.filter(
    (vehicle) =>
      vehicle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      vehicle.fuel.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const featuredVehicles = vehicles.slice(0, 6);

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

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#0a0e1a" }}>
      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, #0a0e1a 0%, #111827 50%, #0a0e1a 100%)",
          }}
        />
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1
            className="text-5xl md:text-7xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#d4af37",
            }}
          >
            Find Your Perfect Vehicle
          </h1>
          <p
            className="text-xl mb-8 max-w-2xl mx-auto"
            style={{ color: "#9ca3af" }}
          >
            Discover premium cars, bikes, and heavy vehicles at Ranun Vehicle
            Mobility
          </p>

          <div className="flex flex-col sm:flex-row gap-4 max-w-xl mx-auto">
            <div className="relative flex-1">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5"
                style={{ color: "#9ca3af" }}
              />
              <input
                type="text"
                placeholder="Search vehicles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-12 pl-10 pr-4 rounded-xl border focus:outline-none focus:border-[#d4af37] transition-colors duration-200"
                style={{
                  backgroundColor: "#111827",
                  borderColor: "#374151",
                  color: "#f5f5f5",
                }}
              />
            </div>
            <Link
              to="/vehicles"
              className="inline-flex items-center justify-center gap-2 h-12 px-8 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5"
              style={{
                background: "linear-gradient(135deg, #d4af37 0%, #b8962e 100%)",
                color: "#0a0e1a",
              }}
            >
              Browse All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Search Results */}
      {searchQuery && (
        <section className="py-12 px-4 max-w-7xl mx-auto">
          <h2
            className="text-2xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#d4af37",
            }}
          >
            Search Results
          </h2>
          {filteredVehicles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredVehicles.map((vehicle) => (
                <Link key={vehicle.id} to="/vehicles" className="group">
                  <div
                    className="rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_10px_40px_rgba(212,175,55,0.15)]"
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
                        className="absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold"
                        style={{
                          backgroundColor: "#d4af37",
                          color: "#0a0e1a",
                        }}
                      >
                        {vehicle.type}
                      </span>
                    </div>
                    <div className="p-4">
                      <h3
                        className="font-semibold text-lg mb-2"
                        style={{ color: "#f5f5f5" }}
                      >
                        {vehicle.name}
                      </h3>
                      <p
                        className="font-bold text-xl mb-3"
                        style={{ color: "#d4af37" }}
                      >
                        ₹{vehicle.price.toLocaleString()}
                      </p>
                      <div
                        className="flex items-center gap-4 text-sm"
                        style={{ color: "#9ca3af" }}
                      >
                        <span className="flex items-center gap-1">
                          <Zap className="w-4 h-4" /> {vehicle.fuel}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star
                            className="w-4 h-4"
                            style={{ color: "#d4af37" }}
                          />{" "}
                          {vehicle.safetyRating}/5
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p style={{ color: "#9ca3af" }}>
                No vehicles found matching your search.
              </p>
            </div>
          )}
        </section>
      )}

      {/* Featured Vehicles */}
      {!searchQuery && (
        <>
          <section className="py-16 px-4 max-w-7xl mx-auto">
            <div className="flex items-center justify-between mb-8">
              <h2
                className="text-3xl font-bold"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#d4af37",
                }}
              >
                Featured Vehicles
              </h2>
              <Link
                to="/vehicles"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 border hover:border-[#d4af37] hover:text-[#d4af37]"
                style={{ borderColor: "#374151", color: "#9ca3af" }}
              >
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredVehicles.map((vehicle) => (
                <Link key={vehicle.id} to="/vehicles" className="group">
                  <div
                    className="rounded-xl overflow-hidden transition-all duration-300 hover:shadow-[0_10px_40px_rgba(212,175,55,0.15)]"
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
                    <div className="p-4">
                      <h3
                        className="font-semibold text-lg mb-2"
                        style={{ color: "#f5f5f5" }}
                      >
                        {vehicle.name}
                      </h3>
                      <p
                        className="font-bold text-xl mb-3"
                        style={{ color: "#d4af37" }}
                      >
                        ₹{vehicle.price.toLocaleString()}
                      </p>
                      <div
                        className="flex items-center gap-4 text-sm"
                        style={{ color: "#9ca3af" }}
                      >
                        <span className="flex items-center gap-1">
                          <Zap className="w-4 h-4" /> {vehicle.fuel}
                        </span>
                        <span className="flex items-center gap-1">
                          <Star
                            className="w-4 h-4"
                            style={{ color: "#d4af37" }}
                          />{" "}
                          {vehicle.safetyRating}/5
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Stats Section */}
          <section
            className="py-16"
            style={{ backgroundColor: "rgba(17,24,39,0.5)" }}
          >
            <div className="max-w-7xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <div className="text-center">
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ color: "#d4af37" }}
                  >
                    30+
                  </div>
                  <div style={{ color: "#9ca3af" }}>Premium Vehicles</div>
                </div>
                <div className="text-center">
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ color: "#d4af37" }}
                  >
                    500+
                  </div>
                  <div style={{ color: "#9ca3af" }}>Happy Customers</div>
                </div>
                <div className="text-center">
                  <div
                    className="text-4xl font-bold mb-2"
                    style={{ color: "#d4af37" }}
                  >
                    10+
                  </div>
                  <div style={{ color: "#9ca3af" }}>Years Experience</div>
                </div>
              </div>
            </div>
          </section>

          {/* Safety CTA */}
          <section className="py-16 px-4 max-w-7xl mx-auto">
            <div
              className="rounded-2xl p-8 md:p-12 text-center"
              style={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
              }}
            >
              <Shield
                className="w-12 h-12 mx-auto mb-4"
                style={{ color: "#d4af37" }}
              />
              <h2
                className="text-3xl font-bold mb-4"
                style={{
                  fontFamily: "'Playfair Display', serif",
                  color: "#d4af37",
                }}
              >
                Safety First
              </h2>
              <p
                className="mb-6 max-w-2xl mx-auto"
                style={{ color: "#9ca3af" }}
              >
                Every vehicle in our inventory comes with detailed safety
                ratings and features. Your safety is our priority.
              </p>
              <Link
                to="/safety"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5"
                style={{
                  background:
                    "linear-gradient(135deg, #d4af37 0%, #b8962e 100%)",
                  color: "#0a0e1a",
                }}
              >
                View Safety Ratings
              </Link>
            </div>
          </section>
        </>
      )}
    </div>
  );
};

export default Home;
