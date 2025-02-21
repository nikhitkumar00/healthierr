import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { useWeightsContext } from "@/context/WeightsContext";

const Cards = () => {
  const { weights, loading, error } = useWeightsContext();

  if (loading) return <div className="h-full flex justify-center items-center animate-pulse">Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!weights.length) return <div>No weight data available</div>;

  const currentWeight = weights[0]?.weight || 0;
  const totalDays = weights.length || 0;
  const weightChange = (weights[0].weight - weights[weights.length - 1].weight).toFixed(2);
  const currentBMI = weights[0].bmi;

  const cardData = [
    {
      title: "Current Weight",
      value: `${currentWeight} kg`,
    },
    {
      title: "Current BMI",
      value: `${currentBMI}`,
    },
    {
      title: "Total Days Tracked",
      value: `${totalDays}`,
    },
    {
      title: "Weight Change",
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
