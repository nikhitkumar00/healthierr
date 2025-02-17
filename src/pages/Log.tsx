import { getWeights } from "@/database/db";
import { useEffect, useState } from "react";

const Log = () => {
  const [data, setData] = useState<{ date: string; weight: string }[]>([]);

  useEffect(() => {
    getWeights().then((weights) => setData(weights));
  }, []);

  return <pre className="text-sm h-[90svh] overflow-auto ">{JSON.stringify(data, null, 2)}</pre>;
};
export default Log;
