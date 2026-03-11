import React, { createContext, useState, useContext, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

interface SettingsContextType {
  units: "metric" | "imperial";
  setUnits: (units: "metric" | "imperial") => void;
  windSpeedUnit: "m/s" | "km/h";
  setWindSpeedUnit: (unit: "m/s" | "km/h") => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(
  undefined,
);

export const SettingsProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [units, setUnitsState] = useState<"metric" | "imperial">("metric");
  const [windSpeedUnit, setWindSpeedState] = useState<"m/s" | "km/h">("m/s");

  useEffect(() => {
    AsyncStorage.getItem("units").then(
      (val) => val && setUnitsState(val as any),
    );
    AsyncStorage.getItem("windUnit").then(
      (val) => val && setWindSpeedState(val as any),
    );
  }, []);

  const setUnits = (val: "metric" | "imperial") => {
    setUnitsState(val);
    AsyncStorage.setItem("units", val);
  };

  const setWindSpeedUnit = (val: "m/s" | "km/h") => {
    setWindSpeedState(val);
    AsyncStorage.setItem("windUnit", val);
  };

  return (
    <SettingsContext.Provider
      value={{ units, setUnits, windSpeedUnit, setWindSpeedUnit }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const context = useContext(SettingsContext);
  if (!context)
    throw new Error("useSettings must be used within SettingsProvider");
  return context;
};
