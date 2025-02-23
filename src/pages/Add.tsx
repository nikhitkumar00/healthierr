import { useEffect, useState } from "react";
import { useActionState } from "react";
import { useNavigate } from "react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Minus, Plus } from "lucide-react";
import { pb } from "@/database/db";
import { toast } from "sonner";
import { useWeightsContext } from "@/context/WeightsContext";

export default function AddWeightForm() {
  const [formData, setFormData] = useState({ date: new Date(), weight: 0 });
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();
  const { weights, refreshWeights } = useWeightsContext();

  // Set initial weight from the latest weight in global state
  useEffect(() => {
    if (weights.length > 0) {
      setFormData((prev) => ({ ...prev, weight: weights[0].weight }));
    }
  }, [weights]);

  const submitAction = async (_prevState: any, formData: FormData) => {
    try {
      const date = new Date(formData.get("date") as string);
      const weight = parseFloat(formData.get("weight") as string);

      const res = await pb.collection("weight_tracker").create({ date, weight, user: pb.authStore.record?.id as string });
      if (res) {
        toast.success("Weight logged successfully!");
        await refreshWeights();
        navigate("/log");
        return { success: true, message: "Weight logged successfully" };
      }
    } catch {
      toast.error("Failed to log weight. Try again later.");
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
      <Card className="my-2 max-w-md mx-auto shadow-lg">
        <CardHeader>
          <h2 className="text-xl font-semibold">Log Your Weight</h2>
        </CardHeader>
        <CardContent>
          {error && <p className="text-sm text-red-500 text-center">{error}</p>}
          <form action={formAction} className="space-y-4">
            {/* Date Picker */}
            <div className="flex flex-col gap-2">
              <Label>Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-full justify-start">
                    <CalendarIcon className="w-5 h-5 mr-2" />
                    {format(formData.date, "PPP")}
                  </Button>
                </PopoverTrigger>
                <PopoverContent align="start" className="p-0">
                  <Calendar mode="single" selected={formData.date} onSelect={(date) => setFormData({ ...formData, date: date || new Date() })} />
                </PopoverContent>
              </Popover>
              <input type="hidden" name="date" value={formData.date.toISOString()} />
            </div>
            {/* Weight Input */}
            <div className="flex flex-col gap-2">
              <Label>Weight (kg)</Label>
              <div className="flex items-center gap-2">
                <Button
                  className="bg-primary text-background aspect-square"
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => adjustWeight(-0.1)}
                >
                  <Minus />
                </Button>
                <Input
                  type="number"
                  name="weight"
                  step="0.1"
                  value={formData.weight}
                  onChange={(e) => setFormData({ ...formData, weight: parseFloat(e.target.value) || 0 })}
                  autoFocus
                />
                <Button
                  className="bg-primary text-background aspect-square"
                  type="button"
                  size="icon"
                  variant="outline"
                  onClick={() => adjustWeight(0.1)}
                >
                  <Plus />
                </Button>
              </div>
            </div>
            {/* Submit Button */}
            <CardFooter>
              <Button type="submit" className="w-full" disabled={isPending}>
                {isPending ? "Logging..." : "Add Weight"}
              </Button>
            </CardFooter>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
