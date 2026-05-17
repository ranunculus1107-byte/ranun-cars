import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";

interface VehicleContextType {
  selectedVehicle: string;
  setSelectedVehicle: (name: string) => void;
  selectedPrice: string;
  setSelectedPrice: (price: string) => void;
}

const VehicleContext = createContext<VehicleContextType | undefined>(undefined);

export function VehicleProvider({ children }: { children: ReactNode }) {
  const [selectedVehicle, setSelectedVehicle] = useState<string>("");
  const [selectedPrice, setSelectedPrice] = useState<string>("");

  return (
    <VehicleContext.Provider
      value={{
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

export function useVehicle(): VehicleContextType {
  const ctx = useContext(VehicleContext);
  if (!ctx) throw new Error("useVehicle must be used within VehicleProvider");
  return ctx;
}
