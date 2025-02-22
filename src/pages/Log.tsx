import { useWeightsContext } from "@/context/WeightsContext";
import { cn, formatDate } from "@/lib/utils";
import { ChevronsDown, ChevronsUp } from "lucide-react";

const Log = () => {
  const { weights, loading, error } = useWeightsContext();

  if (loading) return <div className="h-full flex justify-center items-center animate-pulse">Loading log...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="overflow-auto h-[calc(100svh-70px)]">
      <ul>
        <li className="sticky top-0 bg-secondary flex justify-between items-stretch *:flex *:justify-center *:items-center *:flex-1 font-medium border h-12 my-1 rounded">
          <div>Date</div>
          <div>Weight</div>
          <div>BMI</div>
          <div>Change</div>
        </li>
        {weights.map((weight) => (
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
