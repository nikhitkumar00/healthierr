import { useEffect, useState } from "react";
import { useActionState } from "react";
import { Minus, Plus } from "lucide-react";
import { pb } from "@/database/db";
import { useDataContext } from "@/context/Context";
import { useNavigate } from "react-router";
import { toast } from "sonner";

interface AddWeightFormData {
  date: Date;
  weight: number;
}
const AddWeightForm: React.FC = () => {
  const navigate = useNavigate();
  const { weights, refreshWeights } = useDataContext();
  const [formData, setFormData] = useState<AddWeightFormData>({ date: new Date(), weight: 0 });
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
          error: () => {
            if (!window.navigator.onLine) {
              toast.info("No internet connection, data will be synced when you come back online");
              return "Failed to log weight";
            }
            return "Failed to log weight";
          },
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
    <div className="flex justify-center items-center p-5" role="main" aria-label="Add weight form">
      <fieldset className="fieldset w-96 bg-base-200 border border-base-300 p-4 rounded-box">
        <legend className="text-xl font-semibold">Add Your Weight</legend>
        {error && (
          <div role="alert" className="text-sm text-error text-center mb-4">
            {error}
          </div>
        )}
        <form action={formAction} className="space-y-4" aria-label="Weight entry form">
          <div className="form-control">
            <label htmlFor="date" className="label">
              <span className="label-text">Date</span>
            </label>
            <input
              id="date"
              type="date"
              className="input w-full"
              value={formData.date.toISOString().split("T")[0]}
              onChange={(e) => setFormData({ ...formData, date: new Date(e.target.value) })}
              aria-label="Select date"
            />
            <input type="hidden" name="date" value={formData.date.toISOString()} />
          </div>

          <div className="form-control">
            <label htmlFor="weight" className="label">
              <span className="label-text">Weight (kg)</span>
            </label>
            <div className="flex items-center gap-2">
              <button className="btn btn-outline btn-square" type="button" onClick={() => adjustWeight(-0.1)} aria-label="Decrease weight">
                <Minus aria-hidden="true" />
              </button>
              <input
                id="weight"
                type="number"
                name="weight"
                step="0.1"
                value={formData.weight}
                onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
                className="input w-full"
                aria-label="Weight in kilograms"
              />
              <button className="btn btn-outline btn-square" type="button" onClick={() => adjustWeight(0.1)} aria-label="Increase weight">
                <Plus aria-hidden="true" />
              </button>
            </div>
          </div>

          <button type="submit" className="btn btn-primary w-full mt-6" disabled={isPending} aria-busy={isPending}>
            {isPending ? "Logging..." : "Add Weight"}
          </button>
        </form>
      </fieldset>
    </div>
  );
};

export default AddWeightForm;
