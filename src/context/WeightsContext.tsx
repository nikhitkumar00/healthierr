import { createContext, useState, useEffect, useContext } from "react";
import { pb } from "@/database/db";
import { Weight, WeightData } from "@/types/dbtypes";
import { Navigate, redirect } from "react-router";
import { RecordModel } from "pocketbase";

interface WeightsContextType {
  weights: WeightData[];
  user: RecordModel;
  loading: boolean;
  error: Error | null;
  refreshWeights: () => Promise<void>;
}

const WeightsContext = createContext<WeightsContextType | undefined>(undefined);

const processWeightData = (weights: Weight[], userHeight: number): WeightData[] => {
  const _userHeight = parseFloat(String(userHeight)) / 100;

  return weights.map((entry, index, arr) => {
    const weightNumber = parseFloat(entry.weight);
    const bmi = weightNumber / (_userHeight * _userHeight);
    const nextWeight = index < arr.length - 1 ? parseFloat(arr[index + 1].weight) : null;
    const change = nextWeight !== null ? weightNumber - nextWeight : null;

    return {
      id: entry.id,
      date: entry.date,
      weight: weightNumber,
      bmi: parseFloat(bmi.toFixed(2)),
      change: change !== null ? parseFloat(change.toFixed(2)) : null,
    };
  });
};

export const WeightsProvider = ({ children }: { children: React.ReactNode }) => {
  const [weights, setWeights] = useState<WeightData[]>([]);
  const [user, setUser] = useState<RecordModel | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchData = async () => {
    if (!pb.authStore.record?.id) {
      redirect("/login");
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const userData = await pb.collection("users").getOne(pb.authStore.record.id);
      setUser(userData);
      const rawWeights = await pb.collection("weight_tracker").getFullList<Weight>({
        sort: "-date",
        filter: `user = "${pb.authStore.record?.id}"`,
      });
      const processedWeights = processWeightData(rawWeights, userData.height);
      setWeights(processedWeights);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  const refreshWeights = async () => {
    if (!user?.height) return;

    // TODO: add dialog to input user height

    setLoading(true);
    setError(null);
    try {
      const rawWeights = await pb.collection("weight_tracker").getFullList<Weight>({
        sort: "-date",
        filter: `user = "${pb.authStore.record?.id}"`,
      });
      const processedWeights = processWeightData(rawWeights, user.height);
      setWeights(processedWeights);
    } catch (err: any) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    return () => {
      setWeights([]);
      setUser(null);
      setError(null);
    };
  }, []);

  if (!pb.authStore.record?.id) {
    return <Navigate to="/login" />;
  }

  if (!user) {
    return null;
  }

  return <WeightsContext.Provider value={{ weights, user, loading, error, refreshWeights }}>{children}</WeightsContext.Provider>;
};

export const useWeightsContext = (): WeightsContextType => {
  const context = useContext(WeightsContext);
  if (!context) {
    throw new Error("useWeightsContext must be used within a WeightsProvider");
  }
  return context;
};
