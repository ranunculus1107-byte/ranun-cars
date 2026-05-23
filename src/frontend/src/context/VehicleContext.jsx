import { createContext, useContext, useState } from "react";

const VehicleContext = createContext(undefined);

const initialVehicles = [
  // Cars (10)
  {
    id: 1,
    name: "Toyota Camry",
    type: "car",
    price: 1850000,
    fuel: "Petrol",
    transmission: "Automatic",
    mileage: "15 km/l",
    condition: "New",
    owner: { name: "Rajesh Kumar", phone: "9876543210" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1621007947382-bb3c3968e3bb?w=800&q=80",
  },
  {
    id: 2,
    name: "Honda City",
    type: "car",
    price: 1250000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "17 km/l",
    condition: "New",
    owner: { name: "Priya Sharma", phone: "9876543211" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1605816988065-b0a77f2e2e8d?w=800&q=80",
  },
  {
    id: 3,
    name: "Maruti Swift",
    type: "car",
    price: 850000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "22 km/l",
    condition: "New",
    owner: { name: "Amit Patel", phone: "9876543212" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
  },
  {
    id: 4,
    name: "Hyundai Creta",
    type: "car",
    price: 1450000,
    fuel: "Diesel",
    transmission: "Automatic",
    mileage: "18 km/l",
    condition: "New",
    owner: { name: "Sneha Gupta", phone: "9876543213" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?w=800&q=80",
  },
  {
    id: 5,
    name: "Tata Nexon",
    type: "car",
    price: 1100000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "16 km/l",
    condition: "New",
    owner: { name: "Vikram Rao", phone: "9876543214" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1619405399517-d7fce0f13302?w=800&q=80",
  },
  {
    id: 6,
    name: "BMW 3 Series",
    type: "car",
    price: 5200000,
    fuel: "Petrol",
    transmission: "Automatic",
    mileage: "14 km/l",
    condition: "New",
    owner: { name: "Arjun Mehta", phone: "9876543215" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80",
  },
  {
    id: 7,
    name: "Mercedes C-Class",
    type: "car",
    price: 5800000,
    fuel: "Petrol",
    transmission: "Automatic",
    mileage: "13 km/l",
    condition: "New",
    owner: { name: "Neha Kapoor", phone: "9876543216" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80",
  },
  {
    id: 8,
    name: "Kia Seltos",
    type: "car",
    price: 1350000,
    fuel: "Diesel",
    transmission: "Automatic",
    mileage: "17 km/l",
    condition: "New",
    owner: { name: "Rahul Verma", phone: "9876543217" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=800&q=80",
  },
  {
    id: 9,
    name: "Ford Mustang",
    type: "car",
    price: 8500000,
    fuel: "Petrol",
    transmission: "Automatic",
    mileage: "8 km/l",
    condition: "New",
    owner: { name: "Karan Singh", phone: "9876543218" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1584345604476-8ec5e12e42dd?w=800&q=80",
  },
  {
    id: 10,
    name: "Mahindra XUV700",
    type: "car",
    price: 1650000,
    fuel: "Diesel",
    transmission: "Automatic",
    mileage: "15 km/l",
    condition: "New",
    owner: { name: "Deepak Joshi", phone: "9876543219" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
  },
  // Bikes (10)
  {
    id: 11,
    name: "Royal Enfield Classic 350",
    type: "bike",
    price: 210000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "35 km/l",
    condition: "New",
    owner: { name: "Ravi Kumar", phone: "9876543220" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80",
  },
  {
    id: 12,
    name: "Bajaj Pulsar NS200",
    type: "bike",
    price: 145000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "40 km/l",
    condition: "New",
    owner: { name: "Manish Yadav", phone: "9876543221" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
  },
  {
    id: 13,
    name: "Honda CBR650R",
    type: "bike",
    price: 920000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "22 km/l",
    condition: "New",
    owner: { name: "Siddharth Nair", phone: "9876543222" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80",
  },
  {
    id: 14,
    name: "Yamaha R15",
    type: "bike",
    price: 185000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "45 km/l",
    condition: "New",
    owner: { name: "Ankit Sharma", phone: "9876543223" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
  },
  {
    id: 15,
    name: "KTM Duke 390",
    type: "bike",
    price: 320000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "28 km/l",
    condition: "New",
    owner: { name: "Rohan Das", phone: "9876543224" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80",
  },
  {
    id: 16,
    name: "Suzuki Gixxer",
    type: "bike",
    price: 135000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "50 km/l",
    condition: "New",
    owner: { name: "Tarun Mehta", phone: "9876543225" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
  },
  {
    id: 17,
    name: "Hero Splendor Plus",
    type: "bike",
    price: 80000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "65 km/l",
    condition: "New",
    owner: { name: "Pankaj Gupta", phone: "9876543226" },
    safetyRating: 2,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80",
  },
  {
    id: 18,
    name: "TVS Apache RTR",
    type: "bike",
    price: 125000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "45 km/l",
    condition: "New",
    owner: { name: "Nitin Reddy", phone: "9876543227" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?w=800&q=80",
  },
  {
    id: 19,
    name: "Ducati Monster",
    type: "bike",
    price: 1250000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "18 km/l",
    condition: "New",
    owner: { name: "Aditya Bose", phone: "9876543228" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1449426468159-d96dbf08f19f?w=800&q=80",
  },
  {
    id: 20,
    name: "Kawasaki Ninja",
    type: "bike",
    price: 850000,
    fuel: "Petrol",
    transmission: "Manual",
    mileage: "20 km/l",
    condition: "New",
    owner: { name: "Vivek Iyer", phone: "9876543229" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=800&q=80",
  },
  // Heavy Vehicles (10)
  {
    id: 21,
    name: "Tata Prima Truck",
    type: "heavy",
    price: 3500000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "4 km/l",
    condition: "New",
    owner: { name: "Suresh Transport", phone: "9876543230" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    id: 22,
    name: "Ashok Leyland Dost",
    type: "heavy",
    price: 850000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "14 km/l",
    condition: "New",
    owner: { name: "Mohan Logistics", phone: "9876543231" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1586191552066-d52dd1e3af65?w=800&q=80",
  },
  {
    id: 23,
    name: "Mahindra Bolero Pickup",
    type: "heavy",
    price: 950000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "13 km/l",
    condition: "New",
    owner: { name: "Ramesh Goods", phone: "9876543232" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=800&q=80",
  },
  {
    id: 24,
    name: "Eicher Pro",
    type: "heavy",
    price: 2800000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "5 km/l",
    condition: "New",
    owner: { name: "Vijay Haulage", phone: "9876543233" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    id: 25,
    name: "BharatBenz",
    type: "heavy",
    price: 4200000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "4 km/l",
    condition: "New",
    owner: { name: "Krishna Cargo", phone: "9876543234" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1586191552066-d52dd1e3af65?w=800&q=80",
  },
  {
    id: 26,
    name: "Force Traveller",
    type: "heavy",
    price: 1800000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "10 km/l",
    condition: "New",
    owner: { name: "Shiva Tours", phone: "9876543235" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&q=80",
  },
  {
    id: 27,
    name: "Volvo FH",
    type: "heavy",
    price: 9500000,
    fuel: "Diesel",
    transmission: "Automatic",
    mileage: "3 km/l",
    condition: "New",
    owner: { name: "Global Freight", phone: "9876543236" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    id: 28,
    name: "MAN TGS",
    type: "heavy",
    price: 7800000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "3.5 km/l",
    condition: "New",
    owner: { name: "Euro Logistics", phone: "9876543237" },
    safetyRating: 4,
    image:
      "https://images.unsplash.com/photo-1586191552066-d52dd1e3af65?w=800&q=80",
  },
  {
    id: 29,
    name: "Scania R Series",
    type: "heavy",
    price: 8800000,
    fuel: "Diesel",
    transmission: "Automatic",
    mileage: "3 km/l",
    condition: "New",
    owner: { name: "Scania India", phone: "9876543238" },
    safetyRating: 5,
    image:
      "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?w=800&q=80",
  },
  {
    id: 30,
    name: "TATA LPT",
    type: "heavy",
    price: 3200000,
    fuel: "Diesel",
    transmission: "Manual",
    mileage: "5 km/l",
    condition: "New",
    owner: { name: "Tata Motors Dealer", phone: "9876543239" },
    safetyRating: 3,
    image:
      "https://images.unsplash.com/photo-1586191552066-d52dd1e3af65?w=800&q=80",
  },
];

export function VehicleProvider({ children }) {
  const [vehicles] = useState(initialVehicles);
  const [selectedVehicle, setSelectedVehicle] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  return (
    <VehicleContext.Provider
      value={{
        vehicles,
        selectedVehicle,
        setSelectedVehicle,
        selectedPrice,
        setSelectedPrice,
      }}
    >
      {children}
    </VehicleContext.Provider>
  );
}

export function useVehicles() {
  const ctx = useContext(VehicleContext);
  if (!ctx) throw new Error("useVehicles must be used within VehicleProvider");
  return ctx;
}

export function useVehicle() {
  const ctx = useContext(VehicleContext);
  if (!ctx) throw new Error("useVehicle must be used within VehicleProvider");
  return ctx;
}
