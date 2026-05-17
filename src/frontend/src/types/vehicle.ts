export interface Vehicle {
  id: number;
  name: string;
  type: "car" | "bike" | "heavy";
  price: number;
  fuelType: "Petrol" | "Diesel" | "Electric" | "CNG" | "Hybrid";
  transmission: "Manual" | "Automatic" | "CVT" | "DCT" | "AMT";
  mileage: string; // e.g. "18 kmpl" or "N/A for EVs"
  condition: "New" | "Used - Like New" | "Used - Good" | "Used - Fair";
  ownerName: string;
  ownerContact: string;
  description: string;
  imageUrl: string;
  year: number;
  kmsDriven?: number;
  color: string;
  location: string;
}

export interface VehicleSafety {
  vehicleId: number;
  vehicleName: string;
  vehicleType: "car" | "bike" | "heavy";
  safetyRating: number; // out of 5
  abs: boolean;
  airbagCount: number;
  laneAssist: boolean;
  parkingSensors: boolean;
  emergencyBraking: boolean;
  stabilityControl: boolean;
  specificFeatures: string[];
}

export interface BuyerFormData {
  fullName: string;
  email: string;
  phone: string;
  vehicleInterest: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  financingOption: "cash" | "loan" | "emi";
  tradeIn: boolean;
  tradeInVehicle?: string;
  message: string;
}

export type VehicleFilter = "all" | "car" | "bike" | "heavy";
