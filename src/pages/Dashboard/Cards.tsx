import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useWeightsContext } from "@/context/WeightsContext";

const Cards = () => {
  const { weights, user, error } = useWeightsContext();

  if (error) return <div>Error: {error.message}</div>;
  if (!weights.length) return <div>No weight data available</div>;

  const currentWeight = weights[0]?.weight || 0;
  const totalDays = weights.length || 0;
  const weightChange = (weights[0].weight - weights[weights.length - 1].weight).toFixed(2);
  const currentBMI = weights[0].bmi;
  
  const targetWeight = user.target;
  const height = user.height / 100; // Convert height to meters
  const healthyBMIRange = {
    min: (18.5 * height * height).toFixed(1),
    max: (24.9 * height * height).toFixed(1)
  };

  const cardData = [
    {
      title: "Current Weight",
      value: `${currentWeight} kg`,
      description: currentWeight > targetWeight
        ? `${(currentWeight - targetWeight).toFixed(1)}kg to reach target weight`
        : "Target weight achieved!",
    },
    {
      title: "Current BMI",
      value: `${currentBMI}`,
      description: currentWeight > Number(healthyBMIRange.max)
        ? `${(currentWeight - Number(healthyBMIRange.max)).toFixed(1)}kg to reach healthy BMI`
        : currentWeight < Number(healthyBMIRange.min)
        ? `${(Number(healthyBMIRange.min) - currentWeight).toFixed(1)}kg to reach healthy BMI`
        : "Healthy BMI achieved!",
    },
    {
      title: "Total Days Tracked",
      value: `${totalDays}`,
    },
    {
      title: "Change in Weight",
      value: `${Number(weightChange) >= 0 ? "+" : ""}${weightChange} kg`,
      valueClassName: Number(weightChange) <= 0 ? "text-green-500" : "text-red-500",
    },
  ];

  return (
    <div className="grid py-1 grid-cols-2 lg:grid-cols-4 gap-1">
      {cardData.map((card, index) => (
        <Card key={index}>
          <CardHeader>
            <CardTitle className="text-sm">{card.title}</CardTitle>
            <CardDescription>{card.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className={cn("text-2xl font-semibold", card.valueClassName)}>{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default Cards;
