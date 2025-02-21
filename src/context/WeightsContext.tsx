import { createContext, useState, useEffect, useContext } from "react";
import { fetchUserWeights, pb } from "@/database/db";
import { WeightData } from "@/types/dbtypes";
import { redirect } from "react-router";

interface WeightsContextType {
  weights: WeightData[];
  loading: boolean;
  error: Error | null;
  refreshWeights: () => Promise<void>;
}

const WeightsContext = createContext<WeightsContextType | undefined>(undefined);

export const WeightsProvider = ({ children }: { children: React.ReactNode }) => {
  const [weights, setWeights] = useState<WeightData[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!pb.authStore.isValid) {
      redirect("/login");
      return;
    }

    const fetchWeights = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await fetchUserWeights();
        setWeights(data);
      } catch (err: any) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeights();
  }, []);

  const refreshWeights = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchUserWeights();
      setWeights(data);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return <WeightsContext.Provider value={{ weights, loading, error, refreshWeights }}>{children}</WeightsContext.Provider>;
};

export const useWeightsContext = (): WeightsContextType => {
  const context = useContext(WeightsContext);
  if (!context) {
    throw new Error("useWeightsContext must be used within a WeightsProvider");
  }
  return context;
};
