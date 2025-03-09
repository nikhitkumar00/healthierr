import { useEffect, useState } from "react";
import { Plus, Minus } from "lucide-react";
import confetti from "canvas-confetti";

const Water = () => {
  const [waterIntake, setWaterIntake] = useState<number>(() => {
    const savedIntake = localStorage.getItem("waterIntake");
    const today = new Date().toDateString();
    const savedDate = localStorage.getItem("waterIntakeDate");

    if (savedIntake && savedDate === today) {
      return Number(savedIntake);
    }
    return 0;
  });

  const [customAmount, setCustomAmount] = useState<number>(200);

  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem("waterIntake", waterIntake.toString());
    localStorage.setItem("waterIntakeDate", today);
  }, [waterIntake]);

  const handleIncrement = () => {
    if (waterIntake < 2000) {
      const newIntake = Math.min(waterIntake + customAmount, 2000);
      setWaterIntake(newIntake);

      if (newIntake === 2000) {
        confetti({
          particleCount: 800,
          spread: 120,
          origin: { y: 0.6 },
        });
      }
    }
  };

  const handleDecrement = () => {
    if (waterIntake > 0) {
      const newIntake = Math.max(waterIntake - customAmount, 0);
      setWaterIntake(newIntake);
    }
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = Math.max(0, parseInt(e.target.value) || 0);
    setCustomAmount(value);
  };

  const progress = (waterIntake / 2000) * 100;

  return (
    <div className="card bg-base-100 rounded-xl shadow p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold">Water Intake</h2>
        <div className="text-sm text-base-content/70">{waterIntake}ml / 2000ml</div>
      </div>

      <div className="w-full bg-base-200 rounded-full h-4 mb-4">
        <div
          className="bg-primary h-4 rounded-full transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
          role="progressbar"
          aria-label="Water intake progress"
          aria-valuenow={waterIntake}
          aria-valuemin={0}
          aria-valuemax={2000}
        />
      </div>

      <div className="flex flex-col gap-4 items-center">
        <div className="flex items-center justify-center gap-2">
          <button
            onClick={handleDecrement}
            disabled={waterIntake <= 0}
            className="btn btn-primary btn-circle"
            aria-label={`Remove ${customAmount}ml water`}
          >
            <Minus size={24} />
          </button>
          <input
            type="number"
            value={customAmount}
            onChange={handleCustomAmountChange}
            className="input w-24 text-center rounded-2xl"
            min="0"
            step="50"
          />
          <button
            onClick={handleIncrement}
            disabled={waterIntake >= 2000}
            className="btn btn-primary btn-circle"
            aria-label={`Add ${customAmount}ml water`}
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      <div className="mt-4 text-center text-sm text-base-content/70">
        {waterIntake >= 2000 ? "Daily goal achieved! 🎉" : `${Math.ceil((2000 - waterIntake) / customAmount)} glasses remaining`}
      </div>
    </div>
  );
};

export default Water;
