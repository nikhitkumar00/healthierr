import { useState } from "react";
import { useActionState } from "react";
import { Minus, Plus } from "lucide-react";
import { pb } from "@/database/db";
import { useWeightsContext } from "@/context/WeightsContext";
import { redirect } from "react-router";

export default function AddWeightForm() {
  const { weights, refreshWeights } = useWeightsContext();
  const initialWeight = weights.length > 0 ? weights[0].weight : 0;
  const [formData, setFormData] = useState({ date: new Date(), weight: initialWeight });
  const [error, setError] = useState<string | null>(null);

  const submitAction = async (_prevState: any, formData: FormData) => {
    try {
      const date = new Date(formData.get("date") as string);
      const weight = parseFloat(formData.get("weight") as string);

      const res = await pb.collection("weight_tracker").create({ date, weight, user: pb.authStore.record?.id as string });
      if (res) {
        await refreshWeights();
        redirect("/log");
        return { success: true, message: "Weight logged successfully" };
      }
    } catch {
      setError("Failed to log weight. Try again later.");
      return { success: false, message: "Failed to log weight. Try again later." };
    }
  };

  const [, formAction, isPending] = useActionState(submitAction, { success: false, message: "" });

  const adjustWeight = (amount: number) => {
    setFormData((prev) => ({
      ...prev,
      weight: Math.max(0, parseFloat((prev.weight + amount).toFixed(1))),
    }));
  };

  return (
    <div className="flex justify-center items-center h-full">
      <fieldset className="fieldset w-96 bg-base-200 border border-base-300 p-4 rounded-box">
        <legend className="text-xl font-semibold">Log Your Weight</legend>
        {error && <p className="text-sm text-error text-center mb-4">{error}</p>}
        <form action={formAction} className="space-y-4">
          {/* Date Picker */}
          <label className="label"></label>
          <span className="label-text">Date</span>
          <input
            type="date"
            className="input input-bordered w-full"
            value={formData.date.toISOString().split("T")[0]}
            onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
          />
          {/* Weight Input */}
          <label className="label"></label>
          <span className="label-text">Weight (kg)</span>
          <div className="flex items-center gap-2">
            <button className="btn btn-outline btn-square" type="button" onClick={() => adjustWeight(-0.1)}>
              <Minus />
            </button>
            <input
              type="number"
              name="weight"
              step="0.1"
              value={formData.weight}
              onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
              className="input input-bordered w-full"
              autoFocus
            />
            <button className="btn btn-outline btn-square" type="button" onClick={() => adjustWeight(0.1)}>
              <Plus />
            </button>
          </div>
          {/* Submit Button */}
          <button type="submit" className="btn btn-primary w-full mt-6" disabled={isPending}>
            {isPending ? "Logging..." : "Add Weight"}
          </button>
        </form>
      </fieldset>
    </div>
  );
}
