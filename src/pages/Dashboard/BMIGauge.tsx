import { useDataContext } from "@/context/WeightsContext";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

interface BMICategory {
  name: string;
  startValue: number;
  endValue: number;
  fill: string;
}

const BMI_CATEGORIES: BMICategory[] = [
  { name: "Underweight", startValue: 0, endValue: 18.5, fill: "var(--color-info)" },
  { name: "Healthy", startValue: 18.5, endValue: 24.9, fill: "var(--color-success)" },
  { name: "Overweight", startValue: 24.9, endValue: 29.9, fill: "var(--color-warning)" },
  { name: "Obese", startValue: 29.9, endValue: 40, fill: "var(--color-error)" },
];

const getBMICategory = (bmi: number): BMICategory => {
  return BMI_CATEGORIES.find((category) => bmi <= category.endValue) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];
};

const BMIGauge = () => {
  const { weights, error } = useDataContext();

  if (error) return <div className="text-error p-4 rounded-lg bg-error/10">Error: {error.message}</div>;
  if (!weights.length) return <div className="text-center p-8 text-base-content/70">No weight data available</div>;

  const currentBMI = weights[0].bmi;
  const currentCategory = getBMICategory(currentBMI);

  const gaugeData = BMI_CATEGORIES.map((category) => ({
    name: category.name,
    value: category.endValue - category.startValue,
    fill: category.fill,
  }));

  return (
    <div className="bg-base-100 rounded-xl shadow p-4 flex flex-col items-center">
      <div className="relative">
        <ResponsiveContainer className="min-h-50" width="100%" height="100%">
          <PieChart>
            <Pie
              dataKey="value"
              startAngle={180}
              endAngle={0}
              data={gaugeData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={100}
              fill="var(--color-primary)"
              stroke="none"
            >
              {gaugeData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.fill} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center" style={{ color: currentCategory.fill }}>
          <div className="text-3xl font-bold">{currentBMI.toFixed(1)}</div>
          <div className="text-sm font-medium mt-1">{currentCategory.name}</div>
        </div>
      </div>
      <div className="flex justify-center gap-2 flex-wrap">
        {BMI_CATEGORIES.map((category) => (
          <div key={category.name} className="flex items-center gap-1">
            <div className="size-3 rounded-full" style={{ backgroundColor: category.fill }} />
            <span className="text-xs">{category.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BMIGauge;
