import {
  Dumbbell,
  BookOpen,
  ShieldAlert,
  CloudSun,
  ArrowRight,
  X,
} from "lucide-react";
import { useState } from "react";

const sections = [
  {
    icon: Dumbbell,
    title: "Exercise Guide",
    description:
      "Explore exercise basics, activity ideas and practical workout guidance.",
    content: [
      "Start with a light warm-up before exercising.",
      "Increase exercise intensity gradually according to your fitness level.",
      "Stay hydrated during physical activity.",
      "Take adequate rest if you experience unusual fatigue, dizziness or discomfort.",
    ],
  },
  {
    icon: BookOpen,
    title: "Health Care Research",
    description:
      "Explore health-related research and educational information.",
    content: [
      "Learn about common health indicators such as heart rate and SpO2.",
      "Understand how lifestyle factors can influence general health.",
      "Use reliable medical and public-health sources when researching symptoms.",
      "Health information should support awareness and should not replace professional medical advice.",
    ],
  },
  {
    icon: ShieldAlert,
    title: "First Aid & Emergency Guide",
    description:
      "Quick-reference information for common first-aid and emergency situations.",
    content: [
      "In a serious emergency, contact the appropriate local emergency service immediately.",
      "Keep the affected person safe from additional hazards.",
      "Do not give food, drink or medication to an unconscious person.",
      "If someone is unresponsive and not breathing normally, seek emergency help and follow trained first-aid/CPR guidance.",
    ],
  },
  {
    icon: CloudSun,
    title: "Weather Alerts",
    description:
      "Understand weather conditions that may affect outdoor activity and safety.",
    content: [
      "Check local weather conditions before outdoor activities.",
      "Avoid strenuous outdoor activity during extreme heat.",
      "Stay indoors or seek appropriate shelter during severe weather.",
      "Carry sufficient water and use suitable protection during hot or sunny conditions.",
    ],
  },
];

function KnowMore() {
  const [selectedSection, setSelectedSection] = useState(null);

  const handleExplore = (section) => {
    setSelectedSection(section);
  };

  const closeResource = () => {
    setSelectedSection(null);
  };

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#67A2C5]">
            Know More
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tighter sm:text-5xl">
            Learn more. Move better. Stay prepared.
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#17323A]/60">
            A collection of practical resources designed around
            fitness, health awareness, emergency preparedness
            and environmental conditions.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {sections.map((item, index) => {
            const Icon = item.icon;
            const isSelected = selectedSection?.title === item.title;

            return (
              <article
                key={item.title}
                className={`group rounded-4xl bg-white/65 p-6 shadow-sm ring-1 ring-white transition hover:-translate-y-1 sm:p-7 ${
                  isSelected ? "ring-2 ring-[#67A2C5]/40" : ""
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#9BCEC1]/40">
                    <Icon size={22} />
                  </div>

                  <span className="font-mono text-xs text-[#17323A]/30">
                    0{index + 1}
                  </span>
                </div>

                <h2 className="mt-8 text-2xl font-bold tracking-tight">
                  {item.title}
                </h2>

                <p className="mt-3 max-w-lg text-sm leading-7 text-[#17323A]/55">
                  {item.description}
                </p>

                <button
                  type="button"
                  onClick={() => handleExplore(item)}
                  className="mt-7 inline-flex items-center gap-2 text-xs font-bold transition hover:text-[#67A2C5]"
                >
                  {isSelected ? "Viewing" : "Explore"}

                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </button>
              </article>
            );
          })}
        </div>

        {/* Selected Resource */}
        {selectedSection && (
          <section className="mt-8 rounded-4xl bg-white/80 p-7 shadow-sm ring-1 ring-white sm:p-9">

            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
                  Resource Guide
                </p>

                <h2 className="mt-2 text-2xl font-bold tracking-tight">
                  {selectedSection.title}
                </h2>
              </div>

              <button
                type="button"
                onClick={closeResource}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFEBD3] transition hover:bg-[#FFB6A6]/60"
                aria-label="Close resource"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 grid gap-3">
              {selectedSection.content.map((point, index) => (
                <div
                  key={index}
                  className="flex gap-3 rounded-2xl bg-[#FFEBD3]/60 p-4"
                >
                  <span className="mt-0.5 font-mono text-xs font-bold text-[#67A2C5]">
                    0{index + 1}
                  </span>

                  <p className="text-sm leading-6 text-[#17323A]/70">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-6 text-xs leading-5 text-[#17323A]/45">
              This resource section provides general awareness information
              and is not a substitute for professional medical or emergency
              guidance.
            </p>
          </section>
        )}

        {/* Resource Hub */}
        <div className="mt-8 rounded-4xl bg-[#67A2C5] p-7 text-white sm:p-9">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-white/50">
            GuardianGo Resource Hub
          </p>

          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight">
            Knowledge is another layer of protection.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">
            The Know More section can later be expanded with
            videos, articles, trusted research links and
            live environmental information.
          </p>
        </div>

      </div>
    </div>
  );
}

export default KnowMore;