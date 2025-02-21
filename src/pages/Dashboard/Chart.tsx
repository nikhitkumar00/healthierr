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
  bmi: {
    label: "BMI",
    color: "var(--chart-2)",
  },
} satisfies ChartConfig;

export default function Component() {
  const { weights, loading, error } = useWeightsContext();
  const [activeMetric, setActiveMetric] = React.useState<"weight" | "bmi">("weight");

  const stats = React.useMemo(() => {
    if (!weights.length) return null;
    const latest = weights[0];
    const first = weights[weights.length - 1];
    return {
      weight: {
        current: latest?.weight ?? 0,
        change: (latest?.weight ?? 0) - (first?.weight ?? 0),
      },
      bmi: {
        current: latest?.bmi ?? 0,
        change: (latest?.bmi ?? 0) - (first?.bmi ?? 0),
      },
    };
  }, [weights]);

  if (loading) return <div className="h-full flex justify-center items-center animate-pulse">Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;
  if (!weights.length || !stats) return <div>No weight data available</div>;

  return (
    <Card className="flex-1 flex flex-col">
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Health Metrics</CardTitle>
          <CardDescription>Tracking weight and BMI over the last 30 days</CardDescription>
        </div>
        <div className="flex">
          {(["weight", "bmi"] as const).map((metric) => (
            <button
              key={metric}
              data-active={activeMetric === metric}
              className="flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
              onClick={() => setActiveMetric(metric)}
            >
              <span className="text-xs text-muted-foreground">{chartConfig[metric].label}</span>
              <div className="flex items-baseline gap-2">
                <span className="text-lg font-bold leading-none sm:text-3xl">{stats[metric].current.toFixed(1)}</span>
                <span className={`text-xs ${stats[metric].change <= 0 ? "text-green-500" : "text-red-500"}`}>
                  {stats[metric].change >= 0 ? "+" : ""}
                  {stats[metric].change.toFixed(2)}
                </span>
              </div>
            </button>
          ))}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6 flex-1 flex">
        <ChartContainer config={chartConfig} className="aspect-auto min-h-[300px] w-full">
          <LineChart
            accessibilityLayer
            data={weights.slice().reverse()}
            margin={{
              left: 12,
              right: 12,
            }}
          >
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={32}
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
              domain={activeMetric === "weight" ? ["dataMin - 1", "dataMax + 1"] : ["dataMin - 0.5", "dataMax + 0.5"]}
              tickFormatter={(value) => value.toFixed(1)}
            />
            <ChartTooltip
              content={
                <ChartTooltipContent
                  className="w-[180px]"
                  nameKey="metrics"
                  labelFormatter={(value) => {
                    return new Date(value).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    });
                  }}
                  formatter={(value) => typeof value === 'number' ? value.toFixed(2) : value}
                />
              }
            />
            <Line dataKey={activeMetric} type="monotone" stroke={chartConfig[activeMetric].color} strokeWidth={2} dot={false} />
          </LineChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
