export interface BMICategory {
  name: string;
  startValue: number;
  endValue: number;
  textColor: string;
  bgColor: string;
}

export const BMI_CATEGORIES: BMICategory[] = [
  {
    name: "Underweight",
    startValue: 0,
    endValue: 18.5,
    textColor: "text-info",
    bgColor: "bg-info/10",
  },
  {
    name: "Healthy",
    startValue: 18.5,
    endValue: 24.9,
    textColor: "text-success",
    bgColor: "bg-success/10",
  },
  {
    name: "Overweight",
    startValue: 24.9,
    endValue: 29.9,
    textColor: "text-warning",
    bgColor: "bg-warning/10",
  },
  {
    name: "Obese",
    startValue: 29.9,
    endValue: 40,
    textColor: "text-error",
    bgColor: "bg-error/10",
  },
];

export const getBMICategory = (bmi: number): BMICategory =>
  BMI_CATEGORIES.find((category) => bmi <= category.endValue) || BMI_CATEGORIES[BMI_CATEGORIES.length - 1];

export const calculateBMIProgress = (bmi: number, category: BMICategory): number => {
  const range = category.endValue - category.startValue;
  const progress = ((bmi - category.startValue) / range) * 100;
  return Math.min(Math.max(progress, 0), 100);
};