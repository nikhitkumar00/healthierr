import { cn } from "@/lib/utils";
import { useDataContext } from "@/context/WeightsContext";

const Cards = () => {
  const { weights, user } = useDataContext();

  if (!weights.length) return <div>No weight data available</div>;

  const currentWeight = weights[0]?.weight || 0;
  const totalDays = weights.length || 0;
  const weightChange = (weights[0].weight - weights[weights.length - 1].weight).toFixed(2);
  const currentBMI = weights[0].bmi;

  const targetWeight = user.target;
  const height = user.height / 100; // Convert height to meters
  const healthyBMIRange = {
    min: (18.5 * height * height).toFixed(1),
    max: (24.9 * height * height).toFixed(1),
  };

  const cardData = [
    {
      title: "Current Weight",
      value: `${currentWeight} kg`,
      description: currentWeight > targetWeight ? `${(currentWeight - targetWeight).toFixed(1)}kg to reach target weight` : "Target weight achieved!",
      bgClassName: currentWeight > targetWeight ? "bg-error/10" : "bg-success/10",
      valueClassName: currentWeight > targetWeight ? "text-error" : "text-success",
      descClassName: currentWeight > targetWeight ? "text-error/70" : "text-success/70",
    },
    {
      title: "Current BMI",
      value: `${currentBMI}`,
      description:
        currentWeight > Number(healthyBMIRange.max)
          ? `${(currentWeight - Number(healthyBMIRange.max)).toFixed(1)}kg to reach healthy BMI`
          : currentWeight < Number(healthyBMIRange.min)
          ? `${(Number(healthyBMIRange.min) - currentWeight).toFixed(1)}kg to reach healthy BMI`
          : "Healthy BMI achieved!",
      bgClassName: currentWeight > Number(healthyBMIRange.max) || currentWeight < Number(healthyBMIRange.min) ? "bg-warning/10" : "bg-success/10",
      valueClassName: currentWeight > Number(healthyBMIRange.max) || currentWeight < Number(healthyBMIRange.min) ? "text-warning" : "text-success",
      descClassName:
        currentWeight > Number(healthyBMIRange.max) || currentWeight < Number(healthyBMIRange.min) ? "text-warning/70" : "text-success/70",
    },
    {
      title: "Total Days Tracked",
      value: `${totalDays}`,
      bgClassName: "bg-info/10",
      valueClassName: "text-info",
    },
    {
      title: "Change in Weight",
      value: `${Number(weightChange) >= 0 ? "+" : ""}${weightChange} kg`,
      bgClassName: Number(weightChange) <= 0 ? "bg-success/10" : "bg-error/10",
      valueClassName: Number(weightChange) <= 0 ? "text-success" : "text-error",
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cardData.map((card, index) => (
        <div key={index} className={cn("card shadow", card.bgClassName)}>
          <div className="card-body p-4 gap-2">
            <h3 className="card-title text-sm text-base-content/70 mb-0">{card.title}</h3>
            <div className={cn("text-xl font-semibold", card.valueClassName)}>{card.value}</div>
            {card.description && <p className={cn("text-xs mt-1", card.descClassName)}>{card.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
