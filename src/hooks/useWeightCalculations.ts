import { useDataContext } from "@/context/Context";
import { useMemo } from "react";

/**
 * Interface defining the structure of weight-related calculations
 */
export interface WeightCalculations {
  currentWeight: number;
  currentBMI: number;
  targetWeight: number;
  healthyBMIRange: {
    min: number;
    max: number;
  };
  isOverweight: boolean;
  isUnderweight: boolean;
  isHealthyBMI: boolean;
  targetDifference: number;
  bmiDifference: number;
  weeklyChange: {
    value: string;
    hasEnoughData: boolean;
    average: number;
  };
  goalProgress: number;
}

/**
 * Custom hook for calculating weight-related metrics and BMI status
 * @returns WeightCalculations object containing various weight-related calculations and metrics
 */
export const useWeightCalculations = (): WeightCalculations | null => {
  const { weights, user } = useDataContext();

  return useMemo(() => {
    if (!weights.length) return null;

    // Extract basic data with safe fallbacks
    const currentWeight = weights[0]?.weight ?? 0;
    const currentBMI = weights[0]?.bmi ?? 0;
    const targetWeight = user.target;

    // Calculate BMI range using memoized values
    const heightInMeters = user.height / 100;
    const heightSquared = heightInMeters * heightInMeters;
    const healthyBMIRange = {
      min: Number((18.5 * heightSquared).toFixed(1)),
      max: Number((24.9 * heightSquared).toFixed(1)),
    };

    // Determine BMI status using calculated ranges
    const isOverweight = currentWeight > healthyBMIRange.max;
    const isUnderweight = currentWeight < healthyBMIRange.min;
    const isHealthyBMI = !isOverweight && !isUnderweight;

    // Calculate weight differences
    const targetDifference = currentWeight - targetWeight;
    const bmiDifference = isOverweight ? currentWeight - healthyBMIRange.max : isUnderweight ? healthyBMIRange.min - currentWeight : 0;

    // Calculate weekly change with data validation
    const hasEnoughData = weights.length >= 7;
    const weeklyAverage = hasEnoughData ? weights.slice(0, 7).reduce((acc, w) => acc + w.weight, 0) / 7 : 0;
    const weeklyDifference = hasEnoughData ? currentWeight - weeklyAverage : 0;

    // Calculate goal progress with bounds checking
    const goalProgress = Math.min(100, Math.max(0, ((user.target - currentWeight) / (user.target - weights[weights.length - 1].weight)) * 100));

    return {
      currentWeight,
      currentBMI,
      targetWeight,
      healthyBMIRange,
      isOverweight,
      isUnderweight,
      isHealthyBMI,
      targetDifference,
      bmiDifference,
      weeklyChange: {
        value: hasEnoughData ? `${weeklyDifference >= 0 ? "+" : ""}${weeklyDifference.toFixed(1)} kg` : "Need more data",
        hasEnoughData,
        average: weeklyAverage,
      },
      goalProgress,
    };
  }, [weights, user.height, user.target]);
};
