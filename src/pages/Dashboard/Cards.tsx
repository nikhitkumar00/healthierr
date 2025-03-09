import { cn } from "@/lib/utils";
import { useWeightCalculations } from "@/hooks/useWeightCalculations";
import { getStatusColors, formatWeight, formatDifference } from "@/utils/statusUtils";

const Cards = () => {
  const calculations = useWeightCalculations();

  if (!calculations) return <div className="text-center p-4 text-base-content/70">No weight data available</div>;

  const {
    currentWeight,
    currentBMI,
    isHealthyBMI,
    targetDifference,
    bmiDifference,
    weeklyChange,
    goalProgress,
  } = calculations;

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
      title: "Weekly Change",
      value: weeklyChange.value,
      description: weeklyChange.hasEnoughData
        ? `Compared to 7-day average (${weeklyChange.average.toFixed(1)} kg)`
        : "Track for 7 days to see weekly change",
      ...getStatusColors(weeklyChange.hasEnoughData && parseFloat(weeklyChange.value) > 0, "error"),
    },
    {
      title: "Goal Progress",
      value: `${goalProgress.toFixed(1)}%`,
      description: "Progress towards target weight",
      ...getStatusColors(true, "info"),
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {cardData.map((card, index) => (
        <div key={index} className={cn("card shadow", card.bgClassName)}>
          <div className="card-body p-4 gap-2">
            <h2 className="card-title text-sm">{card.title}</h2>
            <div className={cn("text-xl font-semibold", card.valueClassName)}>{card.value}</div>
            {"description" in card && <p className={cn("text-xs mt-1", card.descClassName)}>{card.description}</p>}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Cards;
