import { useDataContext } from "@/context/WeightsContext";
import { cn } from "@/lib/utils";

interface BMICategory {
  name: string;
  startValue: number;
  endValue: number;
  fill: string;
  textColor: string;
  bgColor: string;
}

const BMI_CATEGORIES: BMICategory[] = [
  {
    name: "Underweight",
    startValue: 0,
    endValue: 18.5,
    fill: "var(--color-info)",
    textColor: "text-info",
    bgColor: "bg-info/10",
  },
  {
    name: "Healthy",
    startValue: 18.5,
    endValue: 24.9,
    fill: "var(--color-success)",
    textColor: "text-success",
    bgColor: "bg-success/10",
  },
  {
    name: "Overweight",
    startValue: 24.9,
    endValue: 29.9,
    fill: "var(--color-warning)",
    textColor: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    name: "Obese",
    startValue: 29.9,
    endValue: 40,
    fill: "var(--color-error)",
    textColor: "text-error",
    bgColor: "bg-error/10",
  },
];

interface RadialProgressProps {
  value: number;
  category: BMICategory;
  bmi: number;
}

const RadialProgress = ({ value, category, bmi }: RadialProgressProps) => (
  <div className="flex flex-col items-center gap-2 flex-1">
    <div
      className={cn("radial-progress border-8 border-transparent", category.bgColor, category.textColor)}
      style={
        {
          "--value": value,
          "--size": "12rem",
          "--thickness": "10px",
        } as React.CSSProperties
      }
      role="progressbar"
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="flex flex-col items-center">
        <span className="text-4xl font-bold">{bmi.toFixed(2)}</span>
        <span className="text-sm font-medium">{category.name}</span>
      </div>
    </div>
  </div>
);

interface CategoryListProps {
  categories: BMICategory[];
}

const CategoryList = ({ categories }: CategoryListProps) => (
  <div className="grid grid-cols-1 gap-4 w-full md:w-96">
    {categories.map((category) => (
      <div key={category.name} className={cn("p-3 rounded-lg flex items-center justify-between", category.bgColor)}>
        <span className={cn("text-sm font-medium", category.textColor)}>{category.name}</span>
        <span className={cn("text-xs", category.textColor)}>
          {category.startValue.toFixed(1)} - {category.endValue.toFixed(1)}
        </span>
      </div>
    ))}
  </div>
);

const getBMICategory = (bmi: number): BMICategory =>
  BMI_CATEGORIES.find((category) => bmi <= category.endValue) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];

const calculateBMIProgress = (bmi: number, category: BMICategory): number => {
  const range = category.endValue - category.startValue;
  const progress = ((bmi - category.startValue) / range) * 100;
  return Math.min(Math.max(progress, 0), 100);
};

const BMIGauge = () => {
  const { weights } = useDataContext();

  if (!weights.length) {
    return <div className="text-center p-8 text-base-content/70">No weight data available</div>;
  }

  const currentBMI = weights[0].bmi;
  const currentCategory = getBMICategory(currentBMI);
  const progress = calculateBMIProgress(currentBMI, currentCategory);

  return (
    <div className="bg-base-100 rounded-xl shadow p-6 flex flex-col md:flex-row items-center gap-6">
      <RadialProgress value={progress} category={currentCategory} bmi={currentBMI} />
      <CategoryList categories={BMI_CATEGORIES} />
    </div>
  );
};

export default BMIGauge;
