import { userHeight as pbUserHeight, userWeights as pbUserWeights } from "@/database/db";
import { cn, formatDate } from "@/lib/utils";
import { WeightData } from "@/types/dbtypes";
import { ChevronsDown, ChevronsUp } from "lucide-react";
import { useEffect, useState } from "react";

const Log = () => {
  const [data, setData] = useState<WeightData[]>([]);

  useEffect(() => {
    async function fetchData() {
      const weights = await pbUserWeights;
      const userHeight = parseFloat(await pbUserHeight) / 100;

      const processedData = weights.map((entry, index, arr) => {
        const weightNumber = parseFloat(entry.weight);
        if (isNaN(weightNumber)) return null; // Prevent NaN values

        const bmi = weightNumber / (userHeight * userHeight);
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

      setData(processedData as WeightData[]);
    }

    fetchData();
  }, []);

  return (
    <div className="overflow-auto h-[calc(100svh-70px)]">
      <ul>
        <li className="sticky top-0 bg-secondary flex justify-between items-stretch *:flex *:justify-center *:items-center *:flex-1 font-medium border h-12 my-1 rounded">
          <div>Date</div>
          <div>Weight</div>
          <div>BMI</div>
          <div>Change</div>
        </li>
        {data.map((weight) => (
          <li key={weight.id} className="flex justify-between items-stretch *:flex *:justify-center *:items-center *:flex-1 border h-12 my-1 rounded">
            <div className="bg-secondary rounded font-medium">{formatDate(weight.date)}</div>
            <div>{weight.weight} kg</div>
            <div>{weight.bmi}</div>
            <div className={cn(weight.change && weight.change > 0 ? "text-red-500" : "text-green-500")}>
              {weight.change} kg
              {weight.change && weight.change < 0 ? <ChevronsDown /> : <ChevronsUp />}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Log;
