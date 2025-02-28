import { useEffect, useState } from "react";
import { useActionState } from "react";
import { Minus, Plus } from "lucide-react";
import { pb } from "@/database/db";
import { useWeightsContext } from "@/context/WeightsContext";
import { useNavigate } from "react-router";
import { toast } from "sonner";

export default function AddWeightForm() {
  const navigate = useNavigate();
  const { weights, refreshWeights } = useWeightsContext();
  const [formData, setFormData] = useState({ date: new Date(), weight: 0 });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (weights?.[0]?.weight) {
      setFormData((prev) => ({ ...prev, weight: weights[0].weight }));
    }
  }, [weights]);

  const submitAction = async (_prevState: any, formData: FormData) => {
    if (!pb.authStore.record) {
      setError("User not authenticated");
      return { success: false, message: "User not authenticated" };
    }

    try {
      const date = new Date(formData.get("date") as string).toISOString();
      const weight = parseFloat(formData.get("weight") as string);

      if (isNaN(weight) || weight <= 0) {
        setError("Please enter a valid weight");
        return { success: false, message: "Invalid weight value" };
      }

      toast.promise(
        async () => {
          const res = await pb.collection("weight_tracker").create({
            date,
            weight,
            user: pb.authStore.record!.id,
          });

          if (res) {
            await refreshWeights();
            navigate("/log");
          } else {
            throw new Error("Failed to create weight entry");
          }
        },
        {
          loading: "Logging weight...",
          success: "Weight logged successfully",
          error: "Failed to log weight",
        }
      );

      return { success: true, message: "Weight logged successfully" };
    } catch (err) {
      const errorMessage = "Failed to log weight. Try again later." + (err as Error).message;
      setError(errorMessage);
      return { success: false, message: errorMessage };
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
          <label className="label">Date</label>
          <input
            type="date"
            className="input input-bordered w-full"
            value={formData.date.toISOString().split("T")[0]}
            onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
          />
          <input type="hidden" name="date" value={formData.date.toISOString()} />
          {/* Weight Input */}
          <label className="label">Weight (kg)</label>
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
