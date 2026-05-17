import {
  AlertTriangle,
  CheckCircle,
  ChevronDown,
  ChevronUp,
  Shield,
  Star,
  XCircle,
} from "lucide-react";
import { useState } from "react";
import type { VehicleSafety } from "../types/vehicle";

const SAFETY_DATA: VehicleSafety[] = [
  // --- CARS ---
  {
    vehicleId: 1,
    vehicleName: "BMW M5",
    vehicleType: "car",
    safetyRating: 5,
    abs: true,
    airbagCount: 8,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Dynamic Stability Control",
      "Head-Up Display with Speed Warning",
      "Night Vision Assistant with pedestrian detection",
    ],
  },
  {
    vehicleId: 2,
    vehicleName: "Mercedes C-Class",
    vehicleType: "car",
    safetyRating: 5,
    abs: true,
    airbagCount: 7,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "PRE-SAFE emergency braking",
      "Active Lane Keeping Assist",
      "Crosswind Stabilization system",
    ],
  },
  {
    vehicleId: 3,
    vehicleName: "Audi A6",
    vehicleType: "car",
    safetyRating: 5,
    abs: true,
    airbagCount: 8,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Audi pre sense city",
      "Turn Assist for intersections",
      "Exit Warning for doors opening into traffic",
    ],
  },
  {
    vehicleId: 4,
    vehicleName: "Tesla Model 3",
    vehicleType: "car",
    safetyRating: 5,
    abs: true,
    airbagCount: 8,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Autopilot collision avoidance",
      "360-degree camera Sentry Mode",
      "Over-the-air safety updates",
    ],
  },
  {
    vehicleId: 5,
    vehicleName: "Toyota Camry",
    vehicleType: "car",
    safetyRating: 4,
    abs: true,
    airbagCount: 7,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Toyota Safety Sense 2.5+",
      "Radar Cruise Control",
      "Blind Spot Monitor with Rear Cross Traffic",
    ],
  },
  {
    vehicleId: 6,
    vehicleName: "Honda Civic",
    vehicleType: "car",
    safetyRating: 4,
    abs: true,
    airbagCount: 6,
    laneAssist: true,
    parkingSensors: false,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Honda Sensing collision mitigation",
      "Lane Departure Warning",
      "Driver Attention Monitor",
    ],
  },
  {
    vehicleId: 7,
    vehicleName: "Ford Mustang",
    vehicleType: "car",
    safetyRating: 3,
    abs: true,
    airbagCount: 6,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: true,
    specificFeatures: [
      "Electronic Stability Control",
      "AdvanceTrac with RSC",
      "Post-Collision Braking system",
    ],
  },
  {
    vehicleId: 8,
    vehicleName: "Porsche 911",
    vehicleType: "car",
    safetyRating: 5,
    abs: true,
    airbagCount: 8,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "PASM active suspension management",
      "Porsche Wet Mode for rain detection",
      "Night Vision Assist with thermal imaging",
    ],
  },
  {
    vehicleId: 9,
    vehicleName: "Lamborghini Huracan",
    vehicleType: "car",
    safetyRating: 4,
    abs: true,
    airbagCount: 6,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: true,
    specificFeatures: [
      "Lamborghini LDVI predictive logic",
      "ANIMA driving dynamics selector",
      "Carbon ceramic brakes with fade resistance",
    ],
  },
  {
    vehicleId: 10,
    vehicleName: "Ferrari 488",
    vehicleType: "car",
    safetyRating: 4,
    abs: true,
    airbagCount: 6,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: true,
    specificFeatures: [
      "Ferrari Side Slip Control 6.1",
      "E-Diff3 electronic differential",
      "Magnetorheological dampers for instant adjustment",
    ],
  },
  // --- BIKES ---
  {
    vehicleId: 11,
    vehicleName: "Royal Enfield Bullet 350",
    vehicleType: "bike",
    safetyRating: 3,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Dual-channel ABS as standard",
      "LED tail lamp with high visibility",
      "Low center of gravity for stability",
    ],
  },
  {
    vehicleId: 12,
    vehicleName: "Kawasaki Ninja ZX-10R",
    vehicleType: "bike",
    safetyRating: 5,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: true,
    specificFeatures: [
      "KCMF Kawasaki Cornering Management",
      "Lean Angle Sensitive ABS",
      "Launch Control and Quickshifter+",
    ],
  },
  {
    vehicleId: 13,
    vehicleName: "Yamaha MT-15",
    vehicleType: "bike",
    safetyRating: 4,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Single-channel ABS for front wheel",
      "LED projector headlamp for visibility",
      "Assist and slipper clutch",
    ],
  },
  {
    vehicleId: 14,
    vehicleName: "Honda CBR650R",
    vehicleType: "bike",
    safetyRating: 4,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Honda Selectable Torque Control (HSTC)",
      "Dual-channel ABS with Cornering ABS",
      "Riding Modes for power delivery",
    ],
  },
  {
    vehicleId: 15,
    vehicleName: "Bajaj Pulsar RS200",
    vehicleType: "bike",
    safetyRating: 3,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Single-channel ABS front wheel",
      "Perimeter frame for rigidity",
      "Nip-tuck ergonomics for control",
    ],
  },
  {
    vehicleId: 16,
    vehicleName: "Ducati Panigale V4",
    vehicleType: "bike",
    safetyRating: 5,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: true,
    specificFeatures: [
      "Bosch Cornering ABS EVO",
      "Ducati Slide Control (DSC)",
      "Ducati Wheelie Control EVO",
    ],
  },
  {
    vehicleId: 17,
    vehicleName: "KTM Duke 390",
    vehicleType: "bike",
    safetyRating: 4,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Cornering ABS with lean angle sensing",
      "Supermoto ABS mode",
      "Ride-by-wire throttle control",
    ],
  },
  {
    vehicleId: 18,
    vehicleName: "Harley-Davidson Street 750",
    vehicleType: "bike",
    safetyRating: 3,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "ABS standard for confident braking",
      "Low seat height for control at stops",
      "Steel frame for crash energy absorption",
    ],
  },
  {
    vehicleId: 19,
    vehicleName: "TVS Apache RR310",
    vehicleType: "bike",
    safetyRating: 4,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Dual-channel ABS with race mode",
      "GT mode for stable high-speed riding",
      "Brembo front brake calipers",
    ],
  },
  {
    vehicleId: 20,
    vehicleName: "Suzuki Gixxer SF",
    vehicleType: "bike",
    safetyRating: 3,
    abs: true,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: false,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Dual-channel ABS as standard",
      "LED headlamp and DRL",
      "Telescopic front forks for stability",
    ],
  },
  // --- HEAVY VEHICLES ---
  {
    vehicleId: 21,
    vehicleName: "Tata Prima 4028S",
    vehicleType: "heavy",
    safetyRating: 4,
    abs: true,
    airbagCount: 2,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Electronic Stability Control (ESC)",
      "Drowsiness Detection Alert System",
      "Hill Hold Control for gradient starts",
    ],
  },
  {
    vehicleId: 22,
    vehicleName: "Ashok Leyland 3718",
    vehicleType: "heavy",
    safetyRating: 3,
    abs: true,
    airbagCount: 2,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "ABS with EBD for loaded conditions",
      "Reverse camera with display",
      "RPTO (Remote PTO) for safe operation",
    ],
  },
  {
    vehicleId: 23,
    vehicleName: "Volvo FH16",
    vehicleType: "heavy",
    safetyRating: 5,
    abs: true,
    airbagCount: 2,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Volvo Dynamic Steering (VDS)",
      "Volvo Guard Alarm with immobilizer",
      "Driver Alert Support for fatigue detection",
    ],
  },
  {
    vehicleId: 24,
    vehicleName: "Mercedes Actros",
    vehicleType: "heavy",
    safetyRating: 5,
    abs: true,
    airbagCount: 2,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Active Brake Assist 5 with pedestrian detection",
      "Attention Assist drowsiness warning",
      "Mirror Cam replacing conventional mirrors",
    ],
  },
  {
    vehicleId: 25,
    vehicleName: "Mahindra Blazo X 35",
    vehicleType: "heavy",
    safetyRating: 3,
    abs: true,
    airbagCount: 2,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Electronic Braking System (EBS)",
      "Idling Control for fuel economy",
      "m2DiGi telematics for fleet safety",
    ],
  },
  {
    vehicleId: 26,
    vehicleName: "JCB 3DX",
    vehicleType: "heavy",
    safetyRating: 3,
    abs: false,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "ROPS certified cab structure",
      "Reverse alarm for pedestrian safety",
      "Load Management System for stability",
    ],
  },
  {
    vehicleId: 27,
    vehicleName: "CAT 320 Excavator",
    vehicleType: "heavy",
    safetyRating: 3,
    abs: false,
    airbagCount: 0,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "360-degree visibility cameras",
      "Cat Grade 2D for precision control",
      "Swing Speed Control to prevent tip-over",
    ],
  },
  {
    vehicleId: 28,
    vehicleName: "TATA Starbus",
    vehicleType: "heavy",
    safetyRating: 4,
    abs: true,
    airbagCount: 2,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Panic Button for passenger safety",
      "GPS tracking with emergency response",
      "Fire suppression system in engine bay",
    ],
  },
  {
    vehicleId: 29,
    vehicleName: "Volvo B9R",
    vehicleType: "heavy",
    safetyRating: 5,
    abs: true,
    airbagCount: 2,
    laneAssist: true,
    parkingSensors: true,
    emergencyBraking: true,
    stabilityControl: true,
    specificFeatures: [
      "Rollover Protection Structure (ROPS)",
      "Emergency Exit illumination system",
      "Integrated Stability Technology (IST)",
    ],
  },
  {
    vehicleId: 30,
    vehicleName: "Eicher Pro 6049",
    vehicleType: "heavy",
    safetyRating: 3,
    abs: true,
    airbagCount: 2,
    laneAssist: false,
    parkingSensors: true,
    emergencyBraking: false,
    stabilityControl: false,
    specificFeatures: [
      "Pro-Shield cab for structural safety",
      "Overload Protection Alert",
      "Hill Start Assist for slope safety",
    ],
  },
];

const SECTION_META: Record<
  string,
  { label: string; description: string; color: string }
> = {
  car: {
    label: "Cars",
    description:
      "Passenger cars are evaluated under NCAP standards covering occupant protection, pedestrian safety, and active safety features. All listed cars meet strict Euro-NCAP or IIHS criteria.",
    color: "#3b82f6",
  },
  bike: {
    label: "Bikes",
    description:
      "Two-wheelers follow AIS-146 ABS mandates in India. Advanced sport bikes now integrate lean-sensitive ABS and traction control systems that dramatically reduce high-speed crash risk.",
    color: "#f59e0b",
  },
  heavy: {
    label: "Heavy Vehicles",
    description:
      "Commercial and construction vehicles adhere to AIS-029 / CMVR safety norms. Electronic stability programs, driver fatigue detection, and blind-spot awareness are key life-saving features.",
    color: "#ef4444",
  },
};

type Tab = "car" | "bike" | "heavy";

function StarRating({ rating }: { rating: number }) {
  return (
    <div
      className="flex gap-0.5"
      aria-label={`Safety rating: ${rating} out of 5`}
    >
      {["s1", "s2", "s3", "s4", "s5"].map((sk, i) => (
        <Star
          key={sk}
          size={15}
          className={
            i < rating
              ? "text-[#FFD700] fill-[#FFD700]"
              : "text-[#3a3a5c] fill-[#3a3a5c]"
          }
        />
      ))}
    </div>
  );
}

function FeaturePill({ active, label }: { active: boolean; label: string }) {
  return (
    <div
      className={`flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium border transition-all duration-200 ${
        active
          ? "bg-emerald-950/60 border-emerald-500/30 text-emerald-400"
          : "bg-red-950/50 border-red-500/20 text-red-400"
      }`}
    >
      {active ? (
        <CheckCircle size={12} className="shrink-0" />
      ) : (
        <XCircle size={12} className="shrink-0" />
      )}
      <span className="truncate">{label}</span>
    </div>
  );
}

function SafetyCard({ item, index }: { item: VehicleSafety; index: number }) {
  const ratingColor =
    item.safetyRating >= 5
      ? "text-emerald-400"
      : item.safetyRating >= 4
        ? "text-[#FFD700]"
        : "text-orange-400";
  const ratingLabel =
    item.safetyRating >= 5
      ? "Excellent"
      : item.safetyRating >= 4
        ? "Very Good"
        : item.safetyRating >= 3
          ? "Good"
          : "Fair";

  const typeColors: Record<Tab, string> = {
    car: "bg-blue-900/40 text-blue-300 border-blue-500/25",
    bike: "bg-amber-900/40 text-amber-300 border-amber-500/25",
    heavy: "bg-red-900/40 text-red-300 border-red-500/25",
  };

  return (
    <article
      data-ocid={`safety.item.${index}`}
      className="card-luxury rounded-2xl p-5 flex flex-col gap-4 group"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="font-bold text-[#f5f5f5] text-base leading-snug font-display truncate">
            {item.vehicleName}
          </h3>
          <div className="mt-1.5 flex items-center gap-2 flex-wrap">
            <StarRating rating={item.safetyRating} />
            <span className={`text-xs font-semibold ${ratingColor}`}>
              {ratingLabel}
            </span>
          </div>
        </div>
        <span
          className={`shrink-0 px-2.5 py-1 rounded-full text-xs font-semibold border uppercase tracking-wide ${
            typeColors[item.vehicleType as Tab]
          }`}
        >
          {item.vehicleType === "heavy"
            ? "Heavy"
            : item.vehicleType === "car"
              ? "Car"
              : "Bike"}
        </span>
      </div>

      {/* Safety stats grid */}
      <div className="grid grid-cols-2 gap-2">
        <FeaturePill active={item.abs} label="ABS" />
        <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium border bg-[#1a1a35] border-[rgba(255,215,0,0.15)] text-[#f5f5f5]">
          <Shield size={12} className="shrink-0 text-[#FFD700]" />
          <span className="truncate">
            {item.airbagCount > 0
              ? `${item.airbagCount} Airbags`
              : "No Airbags"}
          </span>
        </div>
        <FeaturePill active={item.laneAssist} label="Lane Assist" />
        <FeaturePill active={item.parkingSensors} label="Parking Sensors" />
        <FeaturePill active={item.emergencyBraking} label="Emergency Braking" />
        <FeaturePill active={item.stabilityControl} label="Stability Control" />
      </div>

      {/* Specific features */}
      <div className="border-t border-[rgba(255,215,0,0.08)] pt-3">
        <p className="text-[10px] font-semibold text-[#FFD700] uppercase tracking-widest mb-2">
          Advanced Safety Features
        </p>
        <ul className="flex flex-col gap-1.5">
          {item.specificFeatures.map((feat) => (
            <li
              key={feat}
              className="flex items-start gap-2 text-xs text-[#c0c0d8]"
            >
              <Shield
                size={11}
                className="mt-0.5 shrink-0 text-[#FFD700] opacity-70"
              />
              <span>{feat}</span>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export default function Safety() {
  const [activeTab, setActiveTab] = useState<Tab>("car");
  const [expandedSections, setExpandedSections] = useState<
    Record<Tab, boolean>
  >({
    car: true,
    bike: false,
    heavy: false,
  });

  const tabs: Tab[] = ["car", "bike", "heavy"];

  function handleTabChange(tab: Tab) {
    setActiveTab(tab);
    setExpandedSections((prev) => ({ ...prev, [tab]: true }));
  }

  function toggleSection(tab: Tab) {
    setExpandedSections((prev) => ({ ...prev, [tab]: !prev[tab] }));
  }

  return (
    <div
      className="min-h-screen bg-dark"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* Hero Banner */}
      <section className="relative overflow-hidden py-20 px-4">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(255,215,0,0.07) 0%, transparent 70%), linear-gradient(180deg, #0f0f1e 0%, #1a1a2e 50%, #0f0f1e 100%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[rgba(255,215,0,0.25)] bg-[rgba(255,215,0,0.05)] mb-6">
            <Shield size={16} className="text-[#FFD700]" />
            <span className="text-xs font-semibold text-[#FFD700] uppercase tracking-widest">
              Safety First
            </span>
          </div>
          <h1
            className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-5 leading-tight font-display"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            <span className="gold-text-gradient">Vehicle Safety</span>
            <br />
            <span className="text-[#f5f5f5]">Measures</span>
          </h1>
          <p className="text-[#8888aa] text-lg max-w-2xl mx-auto leading-relaxed">
            Every vehicle in our inventory is rated on a comprehensive 5-star
            safety framework covering active braking systems, airbag deployment,
            electronic stability, and advanced driver-assistance technologies.
          </p>

          {/* Summary Stats */}
          <div className="mt-10 grid grid-cols-3 gap-4 max-w-lg mx-auto">
            {[
              { label: "Vehicles Rated", value: "30" },
              { label: "Safety Parameters", value: "6+" },
              { label: "Rating Scale", value: "5 ★" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-2xl font-bold gold-text-gradient font-display">
                  {stat.value}
                </p>
                <p className="text-xs text-[#6666aa] mt-0.5 uppercase tracking-wide">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tabs */}
      <div className="sticky top-0 z-20 navbar-blur px-4 py-3">
        <div className="max-w-6xl mx-auto flex gap-2 justify-center">
          {tabs.map((tab) => {
            const meta = SECTION_META[tab];
            const count = SAFETY_DATA.filter(
              (v) => v.vehicleType === tab,
            ).length;
            return (
              <button
                key={tab}
                data-ocid={`safety.${tab}.tab`}
                onClick={() => handleTabChange(tab)}
                type="button"
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold border transition-all duration-300 ${
                  activeTab === tab
                    ? "bg-[rgba(255,215,0,0.12)] border-[rgba(255,215,0,0.4)] text-[#FFD700] shadow-gold"
                    : "bg-[rgba(255,255,255,0.04)] border-[rgba(255,255,255,0.08)] text-[#8888aa] hover:text-[#f5f5f5] hover:border-[rgba(255,215,0,0.2)]"
                }`}
              >
                <Shield
                  size={14}
                  style={{ color: activeTab === tab ? "#FFD700" : meta.color }}
                />
                {meta.label}
                <span
                  className={`ml-1 text-xs px-1.5 py-0.5 rounded-full ${
                    activeTab === tab
                      ? "bg-[rgba(255,215,0,0.2)] text-[#FFD700]"
                      : "bg-[rgba(255,255,255,0.06)] text-[#6666aa]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Content */}
      <main className="max-w-6xl mx-auto px-4 py-10">
        {tabs.map((tab) => {
          if (tab !== activeTab) return null;
          const meta = SECTION_META[tab];
          const items = SAFETY_DATA.filter((v) => v.vehicleType === tab);
          const expanded = expandedSections[tab];

          return (
            <section key={tab} data-ocid={`safety.${tab}.section`}>
              {/* Section header */}
              <div
                className="flex items-start justify-between gap-4 mb-6 p-5 rounded-2xl"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,215,0,0.04) 0%, rgba(26,26,46,0.8) 100%)",
                  border: "1px solid rgba(255,215,0,0.1)",
                }}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-2">
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{
                        background: `${meta.color}20`,
                        border: `1px solid ${meta.color}40`,
                      }}
                    >
                      <Shield size={16} style={{ color: meta.color }} />
                    </div>
                    <h2
                      className="text-xl font-bold text-[#f5f5f5] font-display"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {meta.label} Safety Standards
                    </h2>
                  </div>
                  <p className="text-sm text-[#8888aa] leading-relaxed">
                    {meta.description}
                  </p>
                </div>
                <button
                  type="button"
                  data-ocid={`safety.${tab}.toggle`}
                  onClick={() => toggleSection(tab)}
                  className="shrink-0 w-8 h-8 rounded-lg border border-[rgba(255,215,0,0.2)] bg-[rgba(255,215,0,0.05)] flex items-center justify-center text-[#FFD700] hover:bg-[rgba(255,215,0,0.12)] transition-colors duration-200"
                  aria-label={expanded ? "Collapse section" : "Expand section"}
                >
                  {expanded ? (
                    <ChevronUp size={16} />
                  ) : (
                    <ChevronDown size={16} />
                  )}
                </button>
              </div>

              {/* Cards grid */}
              {expanded && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {items.map((item, idx) => (
                    <SafetyCard
                      key={item.vehicleId}
                      item={item}
                      index={idx + 1}
                    />
                  ))}
                </div>
              )}

              {/* Legend */}
              {expanded && (
                <div className="mt-8 p-4 rounded-xl border border-[rgba(255,215,0,0.08)] bg-[rgba(255,255,255,0.02)] flex flex-wrap gap-4 items-center">
                  <span className="text-xs font-semibold text-[#FFD700] uppercase tracking-widest mr-2">
                    Legend:
                  </span>
                  {[
                    {
                      color: "text-emerald-400",
                      icon: <CheckCircle size={13} />,
                      label: "Feature Present",
                    },
                    {
                      color: "text-red-400",
                      icon: <XCircle size={13} />,
                      label: "Feature Absent",
                    },
                    {
                      color: "text-[#FFD700]",
                      icon: <Star size={13} className="fill-[#FFD700]" />,
                      label: "5-Star = Excellent",
                    },
                    {
                      color: "text-orange-400",
                      icon: <AlertTriangle size={13} />,
                      label: "3-Star = Good",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className={`flex items-center gap-1.5 text-xs ${item.color}`}
                    >
                      {item.icon}
                      <span className="text-[#8888aa]">{item.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          );
        })}
      </main>

      {/* General tips strip */}
      <section className="section-gradient py-12 px-4">
        <div className="max-w-6xl mx-auto">
          <h2
            className="text-2xl font-bold text-center mb-8 font-display gold-text-gradient"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Universal Driving Safety Principles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: "🔒",
                title: "Always Wear Seatbelt",
                desc: "Seatbelts reduce fatal injury risk by 45% in frontal crashes.",
              },
              {
                icon: "📵",
                title: "No Phone While Driving",
                desc: "Distracted driving causes 26% of all road crashes globally.",
              },
              {
                icon: "🌙",
                title: "Respect Speed Limits",
                desc: "Exceeding speed limits is the #1 factor in road fatalities.",
              },
              {
                icon: "🛠️",
                title: "Regular Maintenance",
                desc: "Brake, tyre & light checks prevent most mechanical failures.",
              },
            ].map((tip) => (
              <div
                key={tip.title}
                className="card-luxury rounded-xl p-5 text-center group"
              >
                <span className="text-3xl block mb-3">{tip.icon}</span>
                <h3 className="font-bold text-[#f5f5f5] text-sm mb-2 font-display">
                  {tip.title}
                </h3>
                <p className="text-xs text-[#7777aa] leading-relaxed">
                  {tip.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
