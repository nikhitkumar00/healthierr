import { Card, CardHeader, CardFooter, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { useWeightsContext } from "@/context/WeightsContext";

function Dashboard() {
  const { weights, loading, error } = useWeightsContext();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  const currentWeight = weights[0]?.weight || 0;
  const averageWeight = (weights.reduce((acc, weight) => acc + weight.weight, 0) / weights.length || 0).toFixed(1);
  const totalDays = weights.length || 0;
  const weightChange = (weights[0].weight - weights[weights.length - 1].weight).toFixed(1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
      {/* Current Weight */}
      <Card className="flex flex-col">
        <CardHeader className="flex-1">
          <CardTitle>Current Weight</CardTitle>
          <CardDescription>This is your most recent measurement.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{currentWeight} kg</p>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">Updated today</p>
        </CardFooter>
      </Card>

      {/* Average Weight */}
      <Card className="flex flex-col">
        <CardHeader className="flex-1">
          <CardTitle>Average Weight</CardTitle>
          <CardDescription>Average weight over your logs.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{averageWeight} kg</p>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">Calculated from entries</p>
        </CardFooter>
      </Card>

      {/* Total Days Tracked */}
      <Card className="flex flex-col">
        <CardHeader className="flex-1">
          <CardTitle>Total Days Tracked</CardTitle>
          <CardDescription>Number of days you've logged weight.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-2xl font-bold">{totalDays}</p>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">Keep up the consistency!</p>
        </CardFooter>
      </Card>

      {/* Weight Change */}
      <Card className="flex flex-col">
        <CardHeader className="flex-1">
          <CardTitle>Weight Change</CardTitle>
          <CardDescription>Difference between your latest and earliest entries.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className={`text-2xl font-bold ${Number(weightChange) >= 0 ? "text-green-500" : "text-red-500"}`}>
            {Number(weightChange) <= 0 ? "+" : "-"}
            {weightChange} kg
          </p>
        </CardContent>
        <CardFooter>
          <p className="text-sm text-muted-foreground">Trend over time</p>
        </CardFooter>
      </Card>
    </div>
  );
}

export default Dashboard;
