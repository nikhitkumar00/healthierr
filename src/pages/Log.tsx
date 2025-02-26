import { useWeightsContext } from "@/context/WeightsContext";
import { cn, formatDate } from "@/lib/utils";
import { ChevronsDown, ChevronsUp } from "lucide-react";

const Log = () => {
  const { weights, loading, error } = useWeightsContext();

  if (loading) return <div className="h-full flex justify-center items-center animate-pulse">Loading log...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="h-full overflow-auto">
      <table className="table">
        <thead>
          <tr className="bg-base-200 sticky top-0">
            <th>Date</th>
            <th>Weight</th>
            <th>BMI</th>
            <th>Change</th>
          </tr>
        </thead>
        <tbody>
          {weights.map((weight) => (
            <tr key={weight.id} className="hover:bg-base-300">
              <td className="font-medium">{formatDate(weight.date)}</td>
              <td>{weight.weight} kg</td>
              <td>{weight.bmi}</td>
              <td className={cn("flex gap-1", weight.change && weight.change > 0 ? "text-red-500" : "text-green-500")}>
                {weight.change} kg
                {weight.change && weight.change < 0 ? <ChevronsDown /> : <ChevronsUp />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Log;
