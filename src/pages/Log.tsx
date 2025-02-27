import { useWeightsContext } from "@/context/WeightsContext";
import { cn } from "@/lib/utils";
import { ChevronsDown, ChevronsUp, Minus } from "lucide-react";

const Log = () => {
  const { weights, error } = useWeightsContext();

  if (error) return <div>Error: {error.message}</div>;

  return (
    <div className="h-full overflow-auto">
      <table className="table table-zebra table-pin-rows">
        <thead>
          <tr>
            <th className="text-left">Date</th>
            <th className="text-center">Weight (kg)</th>
            <th className="text-center">BMI</th>
            <th className="text-right">Change</th>
          </tr>
        </thead>
        <tbody>
          {weights.map((weight) => (
            <tr key={weight.id} className="hover:bg-base-300">
              <td className="font-medium text-left">{weight.date.split(" ")[0]}</td>
              <td className="text-center">{weight.weight}</td>
              <td className="text-center">{weight.bmi}</td>
              <td
                className={cn("flex items-center justify-end", {
                  "text-red-500": weight.change && weight.change > 0,
                  "text-green-500": weight.change && weight.change < 0,
                  "text-blue-500": !weight.change || weight.change === 0,
                })}
              >
                {weight.change && weight.change}
                {!weight.change || weight.change === 0 ? <Minus /> : weight.change < 0 ? <ChevronsDown /> : <ChevronsUp />}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Log;
