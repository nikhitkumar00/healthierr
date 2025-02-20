import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useWeightsContext } from "@/context/WeightsContext";
import { cn } from "@/lib/utils";

function Dashboard() {
  const { weights, loading, error } = useWeightsContext();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const currentWeight = weights[0]?.weight || 0;
  const averageWeight = (weights.reduce((acc, weight) => acc + weight.weight, 0) / weights.length || 0).toFixed(1);
  const totalDays = weights.length || 0;
  const weightChange = (weights[0].weight - weights[weights.length - 1].weight).toFixed(1);

  const cardData = [
    {
      title: "Current Weight",
      description: "This is your most recent measurement.",
      value: `${currentWeight} kg`,
    },
    {
      title: "Average Weight",
      description: "Average weight over your logs.",
      value: `${averageWeight} kg`,
    },
    {
      title: "Total Days Tracked",
      description: "Number of days you've logged weight.",
      value: `${totalDays}`,
    },
    {
      title: "Weight Change",
      description: "Difference between your latest and earliest entries.",
      value: `${Number(weightChange) >= 0 ? "+" : ""}${weightChange} kg`,
      valueClassName: Number(weightChange) <= 0 ? "text-green-500" : "text-red-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 py-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
      {cardData.map((card, index) => (
        <Card key={index} className="flex flex-col">
          <CardHeader className="flex-1">
            <CardTitle>{card.title}</CardTitle>
            <CardDescription>{card.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <p className={cn("text-2xl font-bold", card.valueClassName)}>{card.value}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export default Dashboard;
