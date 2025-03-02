import { createContext, useState, useEffect, useContext } from "react";
import { pb } from "@/database/db";
import { Weight, WeightData } from "@/types/dbtypes";
import { Navigate } from "react-router";
import { RecordModel } from "pocketbase";

interface WeightsContextType {
  weights: WeightData[];
  user: RecordModel;
  error: Error | null;
  refreshWeights: () => Promise<void>;
  theme: string;
  handleThemeChange: (theme: string) => void;
}

const DataContext = createContext<WeightsContextType | undefined>(undefined);

const processWeightData = (weights: Weight[], userHeight: number): WeightData[] => {
  const _userHeight = parseFloat(String(userHeight)) / 100;

  return weights.map((entry, index, arr) => {
    const weightNumber = parseFloat(entry.weight);
    const bmi = weightNumber / (_userHeight * _userHeight);
    const nextWeight = index < arr.length - 1 ? parseFloat(arr[index + 1].weight) : null;
    const change = nextWeight !== null ? weightNumber - nextWeight : 0;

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
  const [error, setError] = useState<Error | null>(null);
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  const fetchData = async () => {
    if (!pb.authStore.record?.id) {
      return;
    }
    setError(null);
    try {
      const userData = await pb.collection("users").getOne(pb.authStore.record.id);
      const avatarURL = userData.avatar ? pb.files.getURL(userData, userData.avatar) : null;
      setUser({ ...userData, avatarURL });
      const rawWeights = await pb.collection("weight_tracker").getFullList<Weight>({
        sort: "-date",
        filter: `user = "${pb.authStore.record?.id}"`,
      });
      const processedWeights = processWeightData(rawWeights, userData.height);
      setWeights(processedWeights);
    } catch (err: any) {
      setError(err);
    }
  };

  const refreshWeights = async () => {
    if (!pb.authStore.record?.id) return;
    if (!user?.height) return;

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
    }
  };

  useEffect(() => {
    fetchData();
    const storedTheme = localStorage.getItem("theme");
    if (storedTheme) {
      document.documentElement.setAttribute("data-theme", storedTheme);
      setTheme(storedTheme);
    }
    return () => {
      setWeights([]);
      setUser(null);
      setError(null);
    };
  }, []);

  if (!pb.authStore.record?.id) return <Navigate to="/login" />;

  if (!user) return null;

  const handleThemeChange = (newTheme: string) => {
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    setTheme(newTheme);
  };

  return <DataContext.Provider value={{ weights, user, error, refreshWeights, theme, handleThemeChange }}>{children}</DataContext.Provider>;
};

export const useDataContext = (): WeightsContextType => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useDataContextt must be used within a WeightsProvider");
  }
  return context;
};
