import {
  Award,
  Car,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Users,
} from "lucide-react";

const About = () => {
  const stats = [
    { icon: Car, label: "Vehicles Listed", value: "30+" },
    { icon: Users, label: "Happy Customers", value: "500+" },
    { icon: Award, label: "Years Experience", value: "10+" },
    { icon: Clock, label: "Support Hours", value: "24/7" },
  ];

  const contactInfo = [
    {
      icon: MapPin,
      label: "Address",
      value: "123 Vehicle Street, Auto City, AC 12345",
    },
    { icon: Phone, label: "Phone", value: "+91 98765 43210" },
    { icon: Mail, label: "Email", value: "info@ranunmobility.com" },
    { icon: Globe, label: "Website", value: "www.ranunmobility.com" },
  ];

  return (
    <div
      className="min-h-screen py-8 px-4"
      style={{ backgroundColor: "#0a0e1a" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1
            className="text-5xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#d4af37",
            }}
          >
            About{" "}
            <span style={{ color: "#f5f5f5" }}>Ranun Vehicle Mobility</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: "#9ca3af" }}>
            Your trusted partner in finding the perfect vehicle
          </p>
        </div>

        {/* Description */}
        <div
          className="rounded-xl p-6 mb-12"
          style={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
          }}
        >
          <p className="text-lg leading-relaxed" style={{ color: "#9ca3af" }}>
            Ranun Vehicle Mobility is a premier vehicle sales platform dedicated
            to connecting buyers with their dream vehicles. We specialize in
            premium cars, bikes, and heavy vehicles, offering a curated
            selection of high-quality automobiles with transparent pricing and
            detailed safety information.
          </p>
          <p
            className="text-lg leading-relaxed mt-4"
            style={{ color: "#9ca3af" }}
          >
            Our mission is to make vehicle buying simple, safe, and enjoyable.
            With over 10 years of experience in the automotive industry, we have
            helped hundreds of customers find vehicles that match their needs
            and budget.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl p-6 text-center"
              style={{
                backgroundColor: "#111827",
                border: "1px solid #374151",
              }}
            >
              <stat.icon
                className="w-8 h-8 mx-auto mb-2"
                style={{ color: "#d4af37" }}
              />
              <div
                className="text-3xl font-bold mb-1"
                style={{ color: "#f5f5f5" }}
              >
                {stat.value}
              </div>
              <div className="text-sm" style={{ color: "#9ca3af" }}>
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Contact Info */}
        <div
          className="rounded-xl p-6"
          style={{
            backgroundColor: "#111827",
            border: "1px solid #374151",
          }}
        >
          <h2
            className="text-2xl font-bold mb-6"
            style={{
              fontFamily: "'Playfair Display', serif",
              color: "#d4af37",
            }}
          >
            Contact Us
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {contactInfo.map((info) => (
              <div key={info.label} className="flex items-center gap-3">
                <info.icon
                  className="w-5 h-5 flex-shrink-0"
                  style={{ color: "#d4af37" }}
                />
                <div>
                  <div className="font-semibold" style={{ color: "#f5f5f5" }}>
                    {info.label}
                  </div>
                  <div className="text-sm" style={{ color: "#9ca3af" }}>
                    {info.value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
