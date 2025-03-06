import { cn } from "@/lib/utils";
import { useDataContext } from "@/context/WeightsContext";

const getStatusColors = (isPositive: boolean, type: "success" | "error" | "warning" = "success") => {
  if (type === "error") {
    return {
      bgClassName: isPositive ? "bg-error/10" : "bg-success/10",
      valueClassName: isPositive ? "text-error" : "text-success",
      descClassName: isPositive ? "text-error/70" : "text-success/70",
    };
  }
  if (type === "warning") {
    return {
      bgClassName: isPositive ? "bg-warning/10" : "bg-success/10",
      valueClassName: isPositive ? "text-warning" : "text-success",
      descClassName: isPositive ? "text-warning/70" : "text-success/70",
    };
  }
  return {
    bgClassName: "bg-success/10",
    valueClassName: "text-success",
    descClassName: "text-success/70",
  };
};

const formatWeight = (weight: number) => `${weight} kg`;
const formatDifference = (diff: number) => `${Math.abs(diff).toFixed(1)}kg`;

const Cards = () => {
  const { weights, user } = useDataContext();

  if (!weights.length) return <div className="text-center p-4 text-base-content/70">No weight data available</div>;

  // Extract basic data
  const currentWeight = weights[0]?.weight || 0;
  const currentBMI = weights[0].bmi;
  const targetWeight = user.target;

  // Calculate BMI range
  const heightInMeters = user.height / 100;
  const heightSquared = heightInMeters * heightInMeters;
  const healthyBMIRange = {
    min: Number((18.5 * heightSquared).toFixed(1)),
    max: Number((24.9 * heightSquared).toFixed(1)),
  };

  // Determine BMI status
  const isOverweight = currentWeight > healthyBMIRange.max;
  const isUnderweight = currentWeight < healthyBMIRange.min;
  const isHealthyBMI = !isOverweight && !isUnderweight;

  // Calculate differences
  const targetDifference = currentWeight - targetWeight;
  const bmiDifference = isOverweight ? currentWeight - healthyBMIRange.max : isUnderweight ? healthyBMIRange.min - currentWeight : 0;

  const cardData = [
    {
      title: "Current Weight",
      value: formatWeight(currentWeight),
      description: targetDifference > 0 ? `${formatDifference(targetDifference)} to reach target weight` : "Target weight achieved!",
      ...getStatusColors(targetDifference > 0, "error"),
    },
    {
      title: "Current BMI",
      value: currentBMI.toString(),
      description: isHealthyBMI ? "Healthy BMI achieved!" : `${formatDifference(bmiDifference)} to reach healthy BMI`,
      ...getStatusColors(!isHealthyBMI, "warning"),
    },
    {
      title: "Goal Progress",
      value: `${Math.min(100, Math.max(0, ((user.target - currentWeight) / (user.target - weights[weights.length - 1].weight) * 100))).toFixed(1)}%`,
      description: `${weights.length} days of consistent tracking`,
      bgClassName: "bg-info/10",
      valueClassName: "text-info",
      descClassName: "text-info/70",
    },
    {
      title: "Change in Weight",
      value: weights.length > 1 ? `${weights[0].change >= 0 ? "+" : ""}${weights[0].change} kg` : "No change",
      description: weights.length > 1 ? `You ${weights[0].change > 0 ? "gained" : "lost"} ${Math.abs(weights[0].change)} kg since last entry` : undefined,
      ...getStatusColors(weights.length > 1 && weights[0].change > 0, "error"),
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cardData.map((card, index) => (
        <div key={index} className={cn("card shadow", card.bgClassName)}>
          <div className="card-body p-4 gap-2">
            <h3 className="card-title text-sm text-base-content/70 mb-0">{card.title}</h3>
            <div className={cn("text-xl font-semibold", card.valueClassName)}>{card.value}</div>
            {"description" in card && <p className={cn("text-xs mt-1", card.descClassName)}>{card.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
