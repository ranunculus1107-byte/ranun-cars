import { useVehicles } from "@/context/VehicleContext";
import {
  Car,
  CheckCircle,
  CreditCard,
  Mail,
  MapPin,
  Phone,
  User,
} from "lucide-react";
import { useState } from "react";

const BuyerForm = () => {
  const { vehicles } = useVehicles();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    vehicleInterest: "",
    address: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        className="min-h-screen flex items-center justify-center px-4"
        style={{ backgroundColor: "#0a0e1a" }}
      >
        <div className="text-center">
          <CheckCircle
            className="w-16 h-16 mx-auto mb-4"
            style={{ color: "#22c55e" }}
          />
          <h2
            className="text-3xl font-bold mb-2"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#d4af37",
            }}
          >
            Payment Successful!
          </h2>
          <p className="mb-6" style={{ color: "#9ca3af" }}>
            Thank you for your interest. We will contact you soon.
          </p>
          <div
            className="rounded-xl p-6 max-w-md mx-auto text-left"
            style={{
              backgroundColor: "#111827",
              border: "1px solid #374151",
            }}
          >
            <h3 className="font-semibold mb-2" style={{ color: "#f5f5f5" }}>
              Inquiry Details:
            </h3>
            <p style={{ color: "#9ca3af" }}>
              <strong style={{ color: "#f5f5f5" }}>Name:</strong>{" "}
              {formData.name}
            </p>
            <p style={{ color: "#9ca3af" }}>
              <strong style={{ color: "#f5f5f5" }}>Email:</strong>{" "}
              {formData.email}
            </p>
            <p style={{ color: "#9ca3af" }}>
              <strong style={{ color: "#f5f5f5" }}>Phone:</strong>{" "}
              {formData.phone}
            </p>
            <p style={{ color: "#9ca3af" }}>
              <strong style={{ color: "#f5f5f5" }}>Vehicle:</strong>{" "}
              {formData.vehicleInterest}
            </p>
            <p style={{ color: "#9ca3af" }}>
              <strong style={{ color: "#f5f5f5" }}>Address:</strong>{" "}
              {formData.address}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ backgroundColor: "#0a0e1a" }}
    >
      <div className="max-w-2xl mx-auto">
        <div
          className="rounded-xl p-8"
          style={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
          }}
        >
          <div className="text-center mb-8">
            <h2
              className="text-3xl font-bold mb-2"
              style={{
                fontFamily: "'Playfair Display', serif",
                color: "#d4af37",
              }}
            >
              Buy a Vehicle
            </h2>
            <p style={{ color: "#9ca3af" }}>
              Fill in your details and proceed with payment
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label
                htmlFor="name"
                className="flex items-center gap-2 text-sm font-medium"
                style={{ color: "#f5f5f5" }}
              >
                <User className="w-4 h-4" style={{ color: "#d4af37" }} /> Full
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 rounded-xl border focus:outline-none focus:border-[#d4af37] transition-colors duration-200"
                style={{
                  backgroundColor: "#1f2937",
                  borderColor: "#374151",
                  color: "#f5f5f5",
                }}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="email"
                className="flex items-center gap-2 text-sm font-medium"
                style={{ color: "#f5f5f5" }}
              >
                <Mail className="w-4 h-4" style={{ color: "#d4af37" }} /> Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Enter your email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 rounded-xl border focus:outline-none focus:border-[#d4af37] transition-colors duration-200"
                style={{
                  backgroundColor: "#1f2937",
                  borderColor: "#374151",
                  color: "#f5f5f5",
                }}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="phone"
                className="flex items-center gap-2 text-sm font-medium"
                style={{ color: "#f5f5f5" }}
              >
                <Phone className="w-4 h-4" style={{ color: "#d4af37" }} /> Phone
                Number
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                placeholder="Enter your phone number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 rounded-xl border focus:outline-none focus:border-[#d4af37] transition-colors duration-200"
                style={{
                  backgroundColor: "#1f2937",
                  borderColor: "#374151",
                  color: "#f5f5f5",
                }}
              />
            </div>

            <div className="space-y-2">
              <label
                htmlFor="vehicleInterest"
                className="flex items-center gap-2 text-sm font-medium"
                style={{ color: "#f5f5f5" }}
              >
                <Car className="w-4 h-4" style={{ color: "#d4af37" }} /> Vehicle
                Interest
              </label>
              <select
                id="vehicleInterest"
                name="vehicleInterest"
                value={formData.vehicleInterest}
                onChange={handleChange}
                required
                className="w-full h-12 px-4 rounded-xl border focus:outline-none focus:border-[#d4af37] transition-colors duration-200 appearance-none"
                style={{
                  backgroundColor: "#1f2937",
                  borderColor: "#374151",
                  color: "#f5f5f5",
                }}
              >
                <option value="">Select a vehicle</option>
                {vehicles.map((vehicle) => (
                  <option key={vehicle.id} value={vehicle.name}>
                    {vehicle.name} - ₹{vehicle.price.toLocaleString()}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label
                htmlFor="address"
                className="flex items-center gap-2 text-sm font-medium"
                style={{ color: "#f5f5f5" }}
              >
                <MapPin className="w-4 h-4" style={{ color: "#d4af37" }} />{" "}
                Address
              </label>
              <textarea
                id="address"
                name="address"
                placeholder="Enter your complete address"
                value={formData.address}
                onChange={handleChange}
                required
                rows={4}
                className="w-full px-4 py-3 rounded-xl border focus:outline-none focus:border-[#d4af37] transition-colors duration-200 resize-none"
                style={{
                  backgroundColor: "#1f2937",
                  borderColor: "#374151",
                  color: "#f5f5f5",
                }}
              />
            </div>

            <button
              type="submit"
              className="w-full h-12 text-lg font-semibold rounded-xl transition-all duration-300 hover:shadow-[0_0_20px_rgba(212,175,55,0.4)] hover:-translate-y-0.5 flex items-center justify-center gap-2"
              style={{
                background: "linear-gradient(135deg, #d4af37 0%, #b8962e 100%)",
                color: "#0a0e1a",
              }}
            >
              <CreditCard className="w-5 h-5" />
              Proceed to Payment
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default BuyerForm;
