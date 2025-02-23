import * as React from "react";
import { CartesianGrid, Line, LineChart, XAxis, YAxis } from "recharts";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { type ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useWeightsContext } from "@/context/WeightsContext";

const chartConfig = {
  metrics: {
    label: "Metrics",
  },
  weight: {
    label: "Weight (kg)",
    color: "var(--chart-1)",
  },
} satisfies ChartConfig;

export default function Component() {
  const { weights, error } = useWeightsContext();

  const stats = React.useMemo(() => {
    if (!weights.length) return null;
    const latest = weights[0];
    const first = weights[weights.length - 1];
    return {
      current: latest?.weight ?? 0,
      change: (latest?.weight ?? 0) - (first?.weight ?? 0),
    };
  }, [weights]);

  if (error) return <div>Error: {error.message}</div>;
  if (!weights.length || !stats) return <div>No weight data available</div>;

  return (
    <Card className="flex-1 flex flex-col">
      <CardHeader>
        <CardTitle>Weight Tracking</CardTitle>
        <CardDescription>Your weight changes over time</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-1">
        <ChartContainer className="min-h-[150px] w-full md:w-fit" config={chartConfig}>
          <LineChart
            accessibilityLayer
            data={weights.slice().reverse().slice(0, 20)}
            margin={{
              left: 10,
              right: 10,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={10}
              tickFormatter={(value) => {
                const date = new Date(value);
                return date.toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                });
              }}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              domain={["dataMin - 1", "dataMax + 1"]}
              tickFormatter={(value) => value.toFixed(1)}
            />
            <ChartTooltip cursor={true} content={<ChartTooltipContent />} />
            <Line dataKey="weight" type="monotone" stroke={chartConfig.weight.color} strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
