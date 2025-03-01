import { useWeightsContext } from "@/context/WeightsContext";
import { LineChart, Line, XAxis, YAxis, Tooltip, ReferenceLine, ResponsiveContainer } from "recharts";

const Chart = () => {
  const { weights, user, error } = useWeightsContext();

  if (error) return <div>Error: {error.message}</div>;
  if (!weights.length) return <div>No weight data available</div>;

  const last30DaysData = weights
    .slice(0, 30)
    .map((weight) => ({
      date: new Date(weight.date).toLocaleDateString("en-US", { day: "numeric", month: "short" }),
      weight: weight.weight,
    }))
    .reverse();
  console.log(user.target);

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={last30DaysData}
          margin={{
            top: 0,
            right: 30,
            left: 0,
            bottom: 0,
          }}
        >
          <XAxis dataKey="date" />
          <YAxis domain={["dataMin - 1", "dataMax + 1"]} />
          <Tooltip />
          <ReferenceLine y={user.target} label="Target Weight" stroke="red" />
          <Line type="monotone" dataKey="weight" stroke="#8884d8" name="Weight (kg)" dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Chart;
