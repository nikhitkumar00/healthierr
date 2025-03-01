import { useWeightsContext } from "@/context/WeightsContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, ReferenceLine, ResponsiveContainer, CartesianGrid } from "recharts";
import { useState } from "react";

const Chart = () => {
  const { weights, user, error } = useWeightsContext();
  const [opacity, setOpacity] = useState(1);

  if (error) return <div className="text-error p-4 rounded-lg bg-error/10">Error: {error.message}</div>;
  if (!weights.length) return <div className="text-center p-8 text-base-content/70">No weight data available</div>;

  const last30DaysData = weights
    .slice(0, 30)
    .map((weight) => ({
      date: new Date(weight.date).toLocaleDateString("en-US", { day: "numeric", month: "short" }),
      weight: weight.weight,
    }))
    .reverse();

  const handleMouseEnter = () => {
    setOpacity(0.8);
  };

  const handleMouseLeave = () => {
    setOpacity(1);
  };

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-base-100 p-3 rounded-md shadow-lg border border-base-300">
          <p className="font-medium">{label}</p>
          <p className="text-primary font-bold">{`${payload[0].value} kg`}</p>
          {user.target && (
            <p className="text-xs text-base-content/70">
              {payload[0].value > user.target
                ? `${(payload[0].value - user.target).toFixed(1)}kg above target`
                : payload[0].value < user.target
                ? `${(user.target - payload[0].value).toFixed(1)}kg below target`
                : "At target weight!"}
            </p>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="w-full h-[400px] p-2 bg-base-100 rounded-xl shadow-sm">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={last30DaysData}
          margin={{
            top: 20,
            right: 20,
            left: 0,
            bottom: 20,
          }}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" />
          <XAxis
            dataKey="date"
            style={{ fontSize: "11px" }}
            tick={{ fill: "var(--color-base-content)" }}
            axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
            tickLine={{ stroke: "rgba(0,0,0,0.1)" }}
          />
          <YAxis
            domain={["dataMin - 1", "dataMax + 1"]}
            style={{ fontSize: "11px" }}
            tickCount={7}
            width={40}
            tick={{ fill: "var(--color-base-content)" }}
            axisLine={{ stroke: "rgba(0,0,0,0.1)" }}
            tickLine={{ stroke: "rgba(0,0,0,0.1)" }}
          />
          <Tooltip content={<CustomTooltip />} />
          <ReferenceLine
            y={user.target}
            label={{
              value: "Target",
              position: "right",
              fill: "var(--color-primary)",
              fontSize: 12,
            }}
            stroke="var(--color-primary)"
            strokeDasharray="3 3"
            strokeWidth={2}
            opacity={0.7}
          />
          <defs>
            <linearGradient id="weightGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-primary)" stopOpacity={0.8} />
              <stop offset="95%" stopColor="var(--color-primary)" stopOpacity={0.2} />
            </linearGradient>
          </defs>
          <Line
            type="monotone"
            dataKey="weight"
            stroke="var(--color-primary)"
            strokeWidth={2}
            name="Weight (kg)"
            dot={{ r: 3, strokeWidth: 1, fill: "var(--color-base-100)" }}
            activeDot={{ r: 6, strokeWidth: 0, fill: "var(--color-primary)" }}
            opacity={opacity}
            animationDuration={1500}
            animationEasing="ease-in-out"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
