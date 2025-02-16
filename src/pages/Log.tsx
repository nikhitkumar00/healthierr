import { getWeights } from "@/database/db";
import { useEffect, useState } from "react";

const Log = () => {
  const [data, setData] = useState<{ date: string; weight: string }[]>([]);
  useEffect(() => {
    async function getData() {
      const response = await getWeights();
      console.table(response);
      setData(response.map(({ date, weight }) => ({ date, weight })));
    }
    getData();
  }, []);
  return <pre>{JSON.stringify(data, null, 2)}</pre>;
};
export default Log;
