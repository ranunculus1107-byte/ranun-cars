import { useVehicle } from "@/context/VehicleContext";
import type { Vehicle } from "@/types/vehicle";
import { useNavigate } from "@tanstack/react-router";
import {
  Bike,
  Car,
  ChevronDown,
  ChevronUp,
  Phone,
  Search,
  Truck,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";

// ─── Static Vehicle Data ───────────────────────────────────────────────────────
const VEHICLES: Vehicle[] = [
  // CARS
  {
    id: 1,
    type: "car",
    name: "BMW M5",
    price: 9500000,
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: "12 km/l",
    condition: "New",
    ownerName: "Rajesh Kumar",
    ownerContact: "+91-9876543210",
    description:
      "The ultimate performance sedan with M TwinPower Turbo engine. Combines aggressive styling with luxurious comfort for the true driving enthusiast.",
    imageUrl:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    year: 2024,
    color: "Carbon Black",
    location: "Mumbai",
  },
  {
    id: 2,
    type: "car",
    name: "Mercedes C-Class",
    price: 6500000,
    fuelType: "Diesel",
    transmission: "Automatic",
    mileage: "16 km/l",
    condition: "Used - Good",
    ownerName: "Priya Sharma",
    ownerContact: "+91-9765432109",
    description:
      "A symbol of German engineering excellence. Features MBUX infotainment, panoramic sunroof, and premium leather interior.",
    imageUrl:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    year: 2022,
    kmsDriven: 28000,
    color: "Polar White",
    location: "Delhi",
  },
  {
    id: 3,
    type: "car",
    name: "Audi A6",
    price: 7200000,
    fuelType: "Petrol",
    transmission: "DCT",
    mileage: "11 km/l",
    condition: "New",
    ownerName: "Vikram Singh",
    ownerContact: "+91-9654321098",
    description:
      "Quattro all-wheel drive with virtual cockpit display. Blends sporty performance with executive sophistication.",
    imageUrl:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
    year: 2024,
    color: "Daytona Grey",
    location: "Bangalore",
  },
  {
    id: 4,
    type: "car",
    name: "Tesla Model 3",
    price: 5500000,
    fuelType: "Electric",
    transmission: "Automatic",
    mileage: "400 km range",
    condition: "New",
    ownerName: "Ananya Reddy",
    ownerContact: "+91-9543210987",
    description:
      "Revolutionary electric vehicle with Autopilot capabilities. Zero emissions, instant torque, and over-the-air software updates.",
    imageUrl:
      "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
    year: 2024,
    color: "Pearl White",
    location: "Hyderabad",
  },
  {
    id: 5,
    type: "car",
    name: "Toyota Camry",
    price: 4800000,
    fuelType: "Hybrid",
    transmission: "CVT",
    mileage: "18 km/l",
    condition: "Used - Good",
    ownerName: "Suresh Patel",
    ownerContact: "+91-9432109876",
    description:
      "The hybrid benchmark with Toyota Safety Sense. Combines remarkable fuel efficiency with a spacious, refined cabin.",
    imageUrl:
      "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?w=600&q=80",
    year: 2021,
    kmsDriven: 42000,
    color: "Midnight Black",
    location: "Ahmedabad",
  },
  {
    id: 6,
    type: "car",
    name: "Honda Civic",
    price: 1400000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "17 km/l",
    condition: "Used - Good",
    ownerName: "Deepa Nair",
    ownerContact: "+91-9321098765",
    description:
      "Japan's iconic compact sedan with Honda Sensing suite. Sporty design meets practical everyday performance.",
    imageUrl:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600&q=80",
    year: 2020,
    kmsDriven: 55000,
    color: "Sonic Grey",
    location: "Chennai",
  },
  {
    id: 7,
    type: "car",
    name: "Ford Mustang",
    price: 8000000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "8 km/l",
    condition: "New",
    ownerName: "Arjun Mehta",
    ownerContact: "+91-9210987654",
    description:
      "America's legendary pony car with 5.0L V8 engine. Raw power, iconic styling, and an unforgettable driving experience.",
    imageUrl:
      "https://images.unsplash.com/photo-1547744152-14d985cb937f?w=600&q=80",
    year: 2024,
    color: "Race Red",
    location: "Pune",
  },
  {
    id: 8,
    type: "car",
    name: "Porsche 911",
    price: 18000000,
    fuelType: "Petrol",
    transmission: "DCT",
    mileage: "10 km/l",
    condition: "New",
    ownerName: "Kiran Rao",
    ownerContact: "+91-9109876543",
    description:
      "The purest expression of sports car engineering. Rear-engine layout, precision handling, and Porsche DNA in every detail.",
    imageUrl:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    year: 2024,
    color: "GT Silver",
    location: "Mumbai",
  },
  {
    id: 9,
    type: "car",
    name: "Lamborghini Huracán",
    price: 32000000,
    fuelType: "Petrol",
    transmission: "Automatic",
    mileage: "6 km/l",
    condition: "New",
    ownerName: "Nikhil Joshi",
    ownerContact: "+91-9098765432",
    description:
      "Italian supercar with 5.2L V10 naturally aspirated engine. Scissor doors, carbon fiber body, and 630bhp of pure excitement.",
    imageUrl:
      "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
    year: 2024,
    color: "Arancio Borealis",
    location: "Delhi",
  },
  {
    id: 10,
    type: "car",
    name: "Ferrari 488",
    price: 35000000,
    fuelType: "Petrol",
    transmission: "DCT",
    mileage: "7 km/l",
    condition: "Used - Like New",
    ownerName: "Sneha Kapoor",
    ownerContact: "+91-8987654321",
    description:
      "Prancing horse pedigree with 660bhp twin-turbocharged V8. Wind tunnel perfection meets track-focused road performance.",
    imageUrl:
      "https://images.unsplash.com/photo-1592198084033-aade902d1aae?w=600&q=80",
    year: 2021,
    kmsDriven: 8000,
    color: "Rosso Corsa",
    location: "Bangalore",
  },
  // BIKES
  {
    id: 11,
    type: "bike",
    name: "Royal Enfield Bullet 350",
    price: 174000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "37 km/l",
    condition: "Used - Good",
    ownerName: "Mohan Das",
    ownerContact: "+91-8876543210",
    description:
      "India's iconic thumper with timeless retro styling. The J-series engine delivers smooth power with that signature thump.",
    imageUrl:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=600&q=80",
    year: 2022,
    kmsDriven: 18000,
    color: "Chrome Black",
    location: "Kolkata",
  },
  {
    id: 12,
    type: "bike",
    name: "Kawasaki Ninja ZX-10R",
    price: 1599000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "15 km/l",
    condition: "New",
    ownerName: "Ravi Kumar",
    ownerContact: "+91-8765432109",
    description:
      "World Superbike Championship DNA on the streets. 200bhp inline-4 with Kawasaki Traction Control and cornering ABS.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    year: 2024,
    color: "Lime Green",
    location: "Mumbai",
  },
  {
    id: 13,
    type: "bike",
    name: "Yamaha MT-15",
    price: 165000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "42 km/l",
    condition: "New",
    ownerName: "Sunil Verma",
    ownerContact: "+91-8654321098",
    description:
      "Master of Torque with naked streetfighter DNA. LED headlamp, delta box frame, and aggressive stance for urban thrills.",
    imageUrl:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&q=80",
    year: 2024,
    color: "Metallic Black",
    location: "Hyderabad",
  },
  {
    id: 14,
    type: "bike",
    name: "Honda CBR650R",
    price: 850000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "20 km/l",
    condition: "New",
    ownerName: "Preethi Raj",
    ownerContact: "+91-8543210987",
    description:
      "Inline-4 supersport with Honda Selectable Torque Control. Showa SFF-BP front forks and Nissin brakes for precision riding.",
    imageUrl:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=600&q=80",
    year: 2024,
    color: "Grand Prix Red",
    location: "Chennai",
  },
  {
    id: 15,
    type: "bike",
    name: "Bajaj Pulsar RS200",
    price: 147000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "32 km/l",
    condition: "Used - Good",
    ownerName: "Arun Sharma",
    ownerContact: "+91-8432109876",
    description:
      "India's fully faired sports tourer with ABS. Triple spark technology, perimeter frame, and sporty aerodynamic fairing.",
    imageUrl:
      "https://images.unsplash.com/photo-1547549082-6bc09f2049ae?w=600&q=80",
    year: 2021,
    kmsDriven: 22000,
    color: "Blazing Red",
    location: "Pune",
  },
  {
    id: 16,
    type: "bike",
    name: "Ducati Panigale V4",
    price: 2599000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "12 km/l",
    condition: "New",
    ownerName: "Vivek Nair",
    ownerContact: "+91-8321098765",
    description:
      "MotoGP technology for the road. 214bhp Desmosedici Stradale V4 engine with Ducati Power Launch and wheelie control.",
    imageUrl:
      "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    year: 2024,
    color: "Ducati Red",
    location: "Delhi",
  },
  {
    id: 17,
    type: "bike",
    name: "KTM Duke 390",
    price: 299000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "28 km/l",
    condition: "New",
    ownerName: "Kartik Sinha",
    ownerContact: "+91-8210987654",
    description:
      "Austrian precision with TFT dash and Supermoto ABS. Lightweight trellis frame, WP suspension, and cornering ABS.",
    imageUrl:
      "https://images.unsplash.com/photo-1571068316344-75bc76f77890?w=600&q=80",
    year: 2024,
    color: "Orange",
    location: "Jaipur",
  },
  {
    id: 18,
    type: "bike",
    name: "Harley-Davidson Street 750",
    price: 549000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "22 km/l",
    condition: "Used - Good",
    ownerName: "Deepak Gupta",
    ownerContact: "+91-8109876543",
    description:
      "Made in India Harley with Revolution X engine. Classic American cruiser soul designed for Indian road conditions.",
    imageUrl:
      "https://images.unsplash.com/photo-1558981396-3a3152b78a29?w=600&q=80",
    year: 2020,
    kmsDriven: 31000,
    color: "Vivid Black",
    location: "Bangalore",
  },
  {
    id: 19,
    type: "bike",
    name: "TVS Apache RR310",
    price: 269000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "30 km/l",
    condition: "New",
    ownerName: "Padma Iyer",
    ownerContact: "+91-8098765432",
    description:
      "BMW Motorrad co-developed with GTR DNA. Reverse inclined engine, fully digital TFT instrument cluster, GT mode.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618047-f4e2ed2bef85?w=600&q=80",
    year: 2024,
    color: "Matte Black",
    location: "Chennai",
  },
  {
    id: 20,
    type: "bike",
    name: "Suzuki Gixxer SF",
    price: 142000,
    fuelType: "Petrol",
    transmission: "Manual",
    mileage: "45 km/l",
    condition: "Used - Good",
    ownerName: "Balaji Raman",
    ownerContact: "+91-7987654321",
    description:
      "India's most fuel efficient sports bike with SEP engine technology. Dual channel ABS and fully faired aerodynamic design.",
    imageUrl:
      "https://images.unsplash.com/photo-1609630875171-b1321377ee65?w=600&q=80",
    year: 2021,
    kmsDriven: 26000,
    color: "Metallic Blue",
    location: "Coimbatore",
  },
  // HEAVY VEHICLES
  {
    id: 21,
    type: "heavy",
    name: "Tata Prima 4028S",
    price: 3500000,
    fuelType: "Diesel",
    transmission: "Manual",
    mileage: "5 km/l",
    condition: "New",
    ownerName: "Ramesh Yadav",
    ownerContact: "+91-7876543210",
    description:
      "India's powerful freight truck with Cummins engine. Equipped with air suspension and ergonomic driver cabin.",
    imageUrl:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=600&q=80",
    year: 2024,
    color: "Tata Blue",
    location: "Surat",
  },
  {
    id: 22,
    type: "heavy",
    name: "Ashok Leyland 3718",
    price: 2800000,
    fuelType: "Diesel",
    transmission: "Manual",
    mileage: "4 km/l",
    condition: "Used - Good",
    ownerName: "Shankar Pillai",
    ownerContact: "+91-7765432109",
    description:
      "Heavy-duty tipper with iEGR technology for BS6 compliance. Exceptional payload capacity with Hytherm oil cooling.",
    imageUrl:
      "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=600&q=80",
    year: 2021,
    kmsDriven: 85000,
    color: "Red",
    location: "Nagpur",
  },
  {
    id: 23,
    type: "heavy",
    name: "Volvo FH16",
    price: 12000000,
    fuelType: "Diesel",
    transmission: "Automatic",
    mileage: "3.5 km/l",
    condition: "New",
    ownerName: "Gopal Menon",
    ownerContact: "+91-7654321098",
    description:
      "Swedish long-haul titan with 750bhp D16K engine. I-Shift automated gearbox and FH cab aerodynamic perfection.",
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    year: 2024,
    color: "Volvo White",
    location: "Mumbai",
  },
  {
    id: 24,
    type: "heavy",
    name: "Mercedes Actros",
    price: 9500000,
    fuelType: "Diesel",
    transmission: "Automatic",
    mileage: "3.8 km/l",
    condition: "New",
    ownerName: "Jaya Krishnan",
    ownerContact: "+91-7543210987",
    description:
      "German engineering flagship with mirror-cam system. Active Brake Assist 5 and Predictive Powertrain Control for safety.",
    imageUrl:
      "https://images.unsplash.com/photo-1563298723-dcfebaa392e3?w=600&q=80",
    year: 2024,
    color: "Silver",
    location: "Delhi",
  },
  {
    id: 25,
    type: "heavy",
    name: "Mahindra Blazo X 35",
    price: 3200000,
    fuelType: "Diesel",
    transmission: "Manual",
    mileage: "4.5 km/l",
    condition: "Used - Good",
    ownerName: "Shyam Tiwari",
    ownerContact: "+91-7432109876",
    description:
      "Smart truck with m2DiGi technology and idling control. Fuel-efficient 5.9L engine with mileage guarantee for fleets.",
    imageUrl:
      "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=600&q=80",
    year: 2022,
    kmsDriven: 60000,
    color: "Dark Blue",
    location: "Indore",
  },
  {
    id: 26,
    type: "heavy",
    name: "JCB 3DX",
    price: 1800000,
    fuelType: "Diesel",
    transmission: "Manual",
    mileage: "3 km/l",
    condition: "Used - Good",
    ownerName: "Chandra Bose",
    ownerContact: "+91-7321098765",
    description:
      "India's #1 construction backhoe loader with 74bhp engine. 2D/3D digging capability with extendahoe for maximum reach.",
    imageUrl:
      "https://images.unsplash.com/photo-1530569673472-307dc017a82d?w=600&q=80",
    year: 2020,
    kmsDriven: 4200,
    color: "JCB Yellow",
    location: "Bhopal",
  },
  {
    id: 27,
    type: "heavy",
    name: "CAT 320 Excavator",
    price: 5500000,
    fuelType: "Diesel",
    transmission: "AMT",
    mileage: "8 L/hr",
    condition: "Used - Good",
    ownerName: "Faruk Sheikh",
    ownerContact: "+91-7210987654",
    description:
      "Caterpillar's premier 20-ton excavator with Smart Mode auto-economy. Grade assist technology and 2D machine guidance.",
    imageUrl:
      "https://images.unsplash.com/photo-1579226905180-636b76d96082?w=600&q=80",
    year: 2021,
    kmsDriven: 3800,
    color: "CAT Yellow",
    location: "Ahmedabad",
  },
  {
    id: 28,
    type: "heavy",
    name: "TATA Starbus",
    price: 3500000,
    fuelType: "CNG",
    transmission: "Manual",
    mileage: "4 km/kg",
    condition: "New",
    ownerName: "Laxmi Devi",
    ownerContact: "+91-7109876543",
    description:
      "India's premier city bus with BS6 CNG engine. Air-conditioned interiors, GPS tracking, and panic button for passenger safety.",
    imageUrl:
      "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&q=80",
    year: 2024,
    color: "Blue White",
    location: "Kolkata",
  },
  {
    id: 29,
    type: "heavy",
    name: "Volvo B9R",
    price: 8500000,
    fuelType: "Diesel",
    transmission: "Automatic",
    mileage: "3 km/l",
    condition: "New",
    ownerName: "Anand Krishnan",
    ownerContact: "+91-7098765432",
    description:
      "Swedish luxury coach with Volvo 9.4L D9B engine. Premium recliner seats, entertainment system, and rollover protection.",
    imageUrl:
      "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&q=80",
    year: 2024,
    color: "Silver White",
    location: "Kochi",
  },
  {
    id: 30,
    type: "heavy",
    name: "Eicher Pro 6049",
    price: 2200000,
    fuelType: "Diesel",
    transmission: "Manual",
    mileage: "5.5 km/l",
    condition: "New",
    ownerName: "Siva Murugan",
    ownerContact: "+91-6987654321",
    description:
      "Multixle cargo truck with VECV technology. Pro-shield cabin, steel parabolic suspension, and overload protection.",
    imageUrl:
      "https://images.unsplash.com/photo-1616432043562-3671ea2e5242?w=600&q=80",
    year: 2024,
    color: "Eicher Red",
    location: "Coimbatore",
  },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function formatPrice(price: number): string {
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(2)} L`;
  return `₹${price.toLocaleString("en-IN")}`;
}

const TYPE_TABS = [
  { key: "car" as const, label: "Cars", Icon: Car },
  { key: "bike" as const, label: "Bikes", Icon: Bike },
  { key: "heavy" as const, label: "Heavy Vehicles", Icon: Truck },
];

// ─── Vehicle Card ─────────────────────────────────────────────────────────────
function VehicleCard({
  vehicle,
  onBuy,
}: { vehicle: Vehicle; onBuy: (v: Vehicle) => void }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = vehicle.description.length > 100;
  const displayDesc =
    expanded || !isLong
      ? vehicle.description
      : `${vehicle.description.slice(0, 100)}…`;

  const badgeColor: Record<Vehicle["type"], string> = {
    car: "bg-blue-900/70 text-blue-200 border-blue-700/50",
    bike: "bg-purple-900/70 text-purple-200 border-purple-700/50",
    heavy: "bg-orange-900/70 text-orange-200 border-orange-700/50",
  };
  const badgeLabel: Record<Vehicle["type"], string> = {
    car: "Car",
    bike: "Bike",
    heavy: "Heavy",
  };

  return (
    <article
      data-ocid={`vehicle.item.${vehicle.id}`}
      className="group relative flex flex-col rounded-xl overflow-hidden card-luxury"
      style={{ minHeight: "520px" }}
    >
      {/* Image */}
      <div className="relative h-48 flex-shrink-0 overflow-hidden">
        <img
          src={vehicle.imageUrl}
          alt={vehicle.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        {/* Type badge */}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2 py-1 rounded-full border backdrop-blur-sm ${badgeColor[vehicle.type]}`}
        >
          {badgeLabel[vehicle.type]}
        </span>
        {/* Condition badge */}
        <span
          className={`absolute top-3 left-3 text-xs font-semibold px-2 py-1 rounded-full backdrop-blur-sm ${
            vehicle.condition === "New"
              ? "bg-green-900/70 text-green-300 border border-green-700/50"
              : "bg-yellow-900/70 text-yellow-300 border border-yellow-700/50"
          }`}
        >
          {vehicle.condition}
        </span>
      </div>

      {/* Body */}
      <div className="flex flex-col flex-1 p-4 gap-3">
        {/* Name + Price */}
        <div>
          <h3 className="text-white font-bold text-lg leading-tight font-display">
            {vehicle.name}
          </h3>
          <p className="text-2xl font-bold text-gold mt-1">
            {formatPrice(vehicle.price)}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {vehicle.year} · {vehicle.location}
          </p>
        </div>

        {/* Details grid */}
        <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 text-xs">
          {[
            ["Fuel", vehicle.fuelType],
            ["Transmission", vehicle.transmission],
            ["Mileage", vehicle.mileage],
            ["Color", vehicle.color],
          ].map(([label, value]) => (
            <div key={label}>
              <span className="text-muted-foreground">{label}</span>
              <p className="text-foreground font-medium truncate">{value}</p>
            </div>
          ))}
        </div>

        {/* Owner */}
        <div className="border-t border-border pt-3">
          <p className="text-xs text-muted-foreground mb-1">Owner</p>
          <p className="text-sm text-white font-medium">{vehicle.ownerName}</p>
          <a
            href={`tel:${vehicle.ownerContact}`}
            className="flex items-center gap-1 text-xs text-gold hover:text-yellow-300 smooth-transition mt-0.5"
          >
            <Phone size={11} />
            {vehicle.ownerContact}
          </a>
        </div>

        {/* Description */}
        <div className="flex-1">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {displayDesc}
          </p>
          {isLong && (
            <button
              type="button"
              onClick={() => setExpanded((e) => !e)}
              className="text-xs text-gold hover:text-yellow-300 smooth-transition mt-1 flex items-center gap-0.5"
              data-ocid={`vehicle.expand_button.${vehicle.id}`}
            >
              {expanded ? (
                <>
                  <ChevronUp size={12} />
                  Less
                </>
              ) : (
                <>
                  <ChevronDown size={12} />
                  More
                </>
              )}
            </button>
          )}
        </div>

        {/* Buy Now */}
        <button
          type="button"
          onClick={() => onBuy(vehicle)}
          data-ocid={`vehicle.buy_button.${vehicle.id}`}
          className="mt-auto w-full py-2.5 rounded-lg font-bold text-sm tracking-wide gold-gradient text-black transition-all duration-200 hover:shadow-gold-lg hover:scale-[1.02] active:scale-95"
        >
          Buy Now
        </button>
      </div>
    </article>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function Vehicles() {
  const navigate = useNavigate();
  const { setSelectedVehicle, setSelectedPrice } = useVehicle();

  // Read ?search= from URL on mount
  const [searchQuery, setSearchQuery] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get("search") ?? "";
  });
  const [activeTab, setActiveTab] = useState<"car" | "bike" | "heavy">("car");

  // Sync URL param when search changes
  useEffect(() => {
    const url = new URL(window.location.href);
    if (searchQuery) url.searchParams.set("search", searchQuery);
    else url.searchParams.delete("search");
    window.history.replaceState({}, "", url.toString());
  }, [searchQuery]);

  const filtered = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return VEHICLES.filter(
      (v) =>
        v.type === activeTab &&
        (!q ||
          v.name.toLowerCase().includes(q) ||
          v.description.toLowerCase().includes(q)),
    );
  }, [searchQuery, activeTab]);

  const counts = useMemo(
    () => ({
      car: VEHICLES.filter((v) => v.type === "car").length,
      bike: VEHICLES.filter((v) => v.type === "bike").length,
      heavy: VEHICLES.filter((v) => v.type === "heavy").length,
    }),
    [],
  );

  function handleBuy(vehicle: Vehicle) {
    setSelectedVehicle(vehicle.name);
    setSelectedPrice(formatPrice(vehicle.price));
    navigate({ to: "/buyer-form" });
  }

  return (
    <main
      className="min-h-screen"
      style={{
        background:
          "linear-gradient(180deg, #0f0f1e 0%, #1a1a2e 40%, #0f0f1e 100%)",
      }}
      data-ocid="vehicles.page"
    >
      {/* Page Header */}
      <section className="py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 to-transparent pointer-events-none" />
        <div className="relative max-w-4xl mx-auto">
          <p className="text-xs font-semibold tracking-[0.3em] uppercase text-gold mb-3">
            Explore Our Collection
          </p>
          <h1
            className="text-5xl md:text-6xl font-bold mb-4 font-display gold-text-gradient"
            data-ocid="vehicles.section"
          >
            Our Vehicles
          </h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full mb-6" />
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Browse our curated selection of {VEHICLES.length} premium vehicles —
            from daily drivers to exotic supercars.
          </p>
        </div>
      </section>

      {/* Search + Tabs */}
      <div className="sticky top-0 z-30 navbar-blur border-b border-border px-4 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row gap-4 items-center justify-between">
          {/* Search */}
          <div className="relative w-full sm:max-w-sm">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
            />
            <input
              type="text"
              placeholder="Search vehicles by name…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-ocid="vehicles.search_input"
              className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm bg-card border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary smooth-transition"
            />
          </div>

          {/* Tabs */}
          <div className="flex gap-1 bg-card rounded-xl p-1 border border-border">
            {TYPE_TABS.map(({ key, label, Icon }) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                data-ocid={`vehicles.${key}.tab`}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium smooth-transition ${
                  activeTab === key
                    ? "gold-gradient text-black shadow-gold"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <Icon size={15} />
                {label}
                <span
                  className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                    activeTab === key
                      ? "bg-black/20 text-black"
                      : "bg-muted text-gold"
                  }`}
                >
                  {counts[key]}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Grid */}
      <section
        className="max-w-7xl mx-auto px-4 py-10"
        data-ocid="vehicles.list"
      >
        {filtered.length === 0 ? (
          <div
            className="flex flex-col items-center justify-center py-24 gap-4 text-center"
            data-ocid="vehicles.empty_state"
          >
            <div className="w-20 h-20 rounded-full bg-card border border-border flex items-center justify-center">
              <Search size={32} className="text-muted-foreground" />
            </div>
            <h3 className="text-xl font-bold text-foreground">
              No vehicles found
            </h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              Try adjusting your search term or switching tabs to explore more
              options.
            </p>
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              data-ocid="vehicles.clear_search_button"
              className="px-6 py-2 rounded-lg gold-gradient text-black font-semibold text-sm hover:shadow-gold smooth-transition"
            >
              Clear Search
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onBuy={handleBuy}
              />
            ))}
          </div>
        )}

        {/* Result count */}
        {filtered.length > 0 && (
          <p className="text-center text-sm text-muted-foreground mt-8">
            Showing{" "}
            <span className="text-gold font-semibold">{filtered.length}</span>{" "}
            vehicle{filtered.length !== 1 ? "s" : ""}
          </p>
        )}
      </section>
    </main>
  );
}
