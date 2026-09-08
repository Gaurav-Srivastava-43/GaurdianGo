import { useState } from "react";
import {
  Apple,
  Calculator,
  Flame,
  Leaf,
  Plus,
  Utensils,
} from "lucide-react";

function DietPal() {
  const [calories, setCalories] = useState("");
  const [plan, setPlan] = useState(null);

  const generatePlan = () => {
    const target = Number(calories);

    if (!target || target < 1000 || target > 5000) {
      setPlan(null);
      return;
    }

    setPlan({
      breakfast: Math.round(target * 0.25),
      lunch: Math.round(target * 0.32),
      snack: Math.round(target * 0.13),
      dinner: Math.round(target * 0.30),
    });
  };

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#67A2C5]">
            Diet Pal
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tighter sm:text-5xl">
            Build a practical diet plan.
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#17323A]/60">
            Enter a daily calorie target to create a simple
            meal structure for planning purposes.
          </p>
        </div>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">

          {/* CALORIE GUIDE */}
          <section className="rounded-4xl bg-[#17323A] p-6 text-white lg:col-span-5 sm:p-8">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFB6A6] text-[#17323A]">
              <Calculator size={22} />
            </div>

            <h2 className="mt-7 text-2xl font-bold">
              Calorie Guide
            </h2>

            <p className="mt-2 text-sm leading-6 text-white/55">
              Enter your approximate daily calorie target
              to create a basic meal plan.
            </p>

            <label className="mt-7 block text-xs font-bold text-white/55">
              Daily calorie target
            </label>

            <input
              type="number"
              min="1000"
              max="5000"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              placeholder="e.g. 2200"
              className="mt-2 w-full rounded-2xl bg-white/10 px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/25 focus:ring-2 focus:ring-[#9BCEC1]"
            />

            <button
              onClick={generatePlan}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#9BCEC1] py-3.5 text-sm font-extrabold text-[#17323A] transition hover:opacity-90"
            >
              Generate Diet Plan
              <Plus size={17} />
            </button>

            <p className="mt-4 text-xs leading-5 text-white/40">
              Enter a value between 1000 and 5000 kcal.
              This tool provides a basic planning structure,
              not medical or dietary advice.
            </p>

          </section>

          {/* PLAN */}
          <section className="rounded-4xl bg-white/65 p-6 shadow-sm ring-1 ring-white lg:col-span-7 sm:p-8">

            <div className="flex items-center gap-3">

              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9BCEC1]/40">
                <Utensils size={20} />
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[#17323A]/40">
                  Generated Plan
                </p>

                <h2 className="mt-1 text-xl font-bold">
                  Today's Meals
                </h2>
              </div>

            </div>

            {!plan ? (
              <div className="mt-10 rounded-3xl bg-[#FFEBD3] p-7 text-center">

                <Apple className="mx-auto text-[#67A2C5]" size={32} />

                <p className="mt-4 text-sm font-semibold">
                  Enter your calorie target to generate a plan.
                </p>

              </div>
            ) : (
              <div className="mt-7 space-y-3">

                <Meal
                  title="Breakfast"
                  food="Oats + banana + Greek yogurt"
                  calories={`${plan.breakfast} kcal`}
                />

                <Meal
                  title="Lunch"
                  food="Brown rice + vegetables + protein"
                  calories={`${plan.lunch} kcal`}
                />

                <Meal
                  title="Evening Snack"
                  food="Fruit + nuts"
                  calories={`${plan.snack} kcal`}
                />

                <Meal
                  title="Dinner"
                  food="Dal + vegetables + roti"
                  calories={`${plan.dinner} kcal`}
                />

              </div>
            )}

          </section>

        </div>

        {/* CALORIE INFO */}
        <section className="mt-10">

          <h2 className="text-2xl font-bold">
            Calorie Guide
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-3">

            <InfoCard
              icon={Flame}
              title="Calories In"
              text="Energy consumed through food and drinks."
            />

            <InfoCard
              icon={Leaf}
              title="Food Quality"
              text="Focus on balanced meals, vegetables and protein."
            />

            <InfoCard
              icon={Flame}
              title="Calories Out"
              text="Energy used by the body through daily movement and activity."
            />

          </div>

        </section>

      </div>
    </div>
  );
}

function Meal({ title, food, calories }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl bg-[#FFEBD3]/75 p-4">

      <div>
        <p className="text-sm font-bold">
          {title}
        </p>

        <p className="mt-1 text-xs text-[#17323A]/55">
          {food}
        </p>
      </div>

      <span className="shrink-0 text-xs font-bold text-[#67A2C5]">
        {calories}
      </span>

    </div>
  );
}

function InfoCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-4xl bg-white/65 p-5 ring-1 ring-white">

      <Icon size={20} />

      <h3 className="mt-5 font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/55">
        {text}
      </p>

    </div>
  );
}

export default DietPal;