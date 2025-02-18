import { getWeights } from "@/database/db";
import { formatDate } from "@/lib/utils";
import { WeightData } from "@/types/dbtypes";
import { useEffect, useState } from "react";

const Log = () => {
  const [data, setData] = useState<WeightData[]>([]);

  useEffect(() => {
    async function fetchData() {
      const weights = await getWeights();
      const userHeight = 1.75; // Ensure this is defined properly

      const processedData: WeightData[] = weights
        .map((entry, index, arr) => {
          const weightNumber = parseFloat(entry.weight);
          if (isNaN(weightNumber)) return null; // Prevent NaN values

          const bmi = weightNumber / (userHeight * userHeight);
          const nextWeight = index < arr.length - 1 ? parseFloat(arr[index + 1].weight) : null;
          const change = nextWeight !== null ? nextWeight - weightNumber : null;

          return {
            id: entry.id,
            date: entry.date,
            weight: weightNumber,
            bmi: parseFloat(bmi.toFixed(2)),
            change: change !== null ? parseFloat(change.toFixed(2)) : null,
          };
        })
        .filter((entry): entry is WeightData => entry !== null); // Type-safe filtering

      setData(processedData);
    }

    fetchData();
  }, []);

  return (
    <div className="overflow-auto h-[calc(100svh-70px)]">
      <ul>
        <li className="flex justify-between items-stretch *:flex *:justify-center *:items-center *:flex-1 font-medium border h-12 my-1 rounded bg-primary-foreground">
          <div>Date</div>
          <div>Weight</div>
          <div>BMI</div>
          <div>Change</div>
        </li>
        {data.map((weight) => (
          <li key={weight.id} className="flex justify-between items-stretch *:flex *:justify-center *:items-center *:flex-1 border h-12 my-1 rounded">
            <div className="bg-primary-foreground font-medium">{formatDate(weight.date)}</div>
            <div>{weight.weight} kg</div>
            <div>{weight.bmi}</div>
            <div>{weight.change} kg</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Log;
