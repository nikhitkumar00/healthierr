import { Card, CardHeader, CardTitle, CardContent, CardFooter } from "@/components/ui/card";
import { useWeightsContext } from "@/context/WeightsContext";
import { cn } from "@/lib/utils";

function Dashboard() {
  const { weights, loading, error } = useWeightsContext();

  if (loading) return <div className="h-full flex justify-center items-center animate-pulse">Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const currentWeight = weights[0]?.weight || 0;
  const averageWeight = (weights.reduce((acc, weight) => acc + weight.weight, 0) / weights.length || 0).toFixed(2);
  const totalDays = weights.length || 0;
  const weightChange = (weights[0].weight - weights[weights.length - 1].weight).toFixed(2);
  const currentBMI = weights[0].bmi;
  const averageBMI = (weights.reduce((acc, weight) => acc + weight.bmi, 0) / weights.length).toFixed(2) || 0;

  const cardData = [
    {
      title: "Current Weight",
      description: "Latest recorded body mass measurement in kilograms.",
      value: `${currentWeight} kg`,
    },
    {
      title: "Average Weight",
      description: "Statistical mean of all recorded weight measurements.",
      value: `${averageWeight} kg`,
    },
    {
      title: "Current BMI",
      description: "Body mass index calculated using current weight and height.",
      value: `${currentBMI}`,
    },
    {
      title: "Average BMI",
      description: "Statistical mean of all recorded BMI measurements.",
      value: `${averageBMI}`,
    },
    {
      title: "Total Days Tracked",
      description: "Cumulative count of weight tracking measurements.",
      value: `${totalDays}`,
    },
    {
      title: "Weight Change",
      description: "Net difference between initial and current measurements.",
      value: `${Number(weightChange) >= 0 ? "+" : ""}${weightChange} kg`,
      valueClassName: Number(weightChange) <= 0 ? "text-green-500" : "text-red-500",
    },
  ];

  return (
    <div className="grid py-1 grid-cols-2 lg:grid-cols-4 gap-1">
      {cardData.map((card, index) => (
        <Card key={index} className="flex flex-col">
          <CardHeader>
            <CardTitle className="text-sm">{card.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className={cn("text-xl font-semibold", card.valueClassName)}>{card.value}</p>
          </CardContent>
          <CardFooter>
            <p className="text-xs text-muted-foreground">{card.description}</p>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}

export default Dashboard;
