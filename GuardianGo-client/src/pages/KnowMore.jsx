import {
  Dumbbell,
  BookOpen,
  ShieldAlert,
  CloudSun,
  ArrowRight,
} from "lucide-react";

const sections = [
  {
    icon: Dumbbell,
    title: "Exercise Guide",
    description:
      "Explore exercise basics, activity ideas and new workout recommendations.",
  },
  {
    icon: BookOpen,
    title: "Health Care Research",
    description:
      "Explore health-related research and educational resources.",
  },
  {
    icon: ShieldAlert,
    title: "First Aid & Emergency Guide",
    description:
      "Quick-reference information for common first-aid and emergency situations.",
  },
  {
    icon: CloudSun,
    title: "Weather Alerts",
    description:
      "Understand weather conditions that may affect outdoor activity and health.",
  },
];

function KnowMore() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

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

        <div className="mt-10 grid gap-5 md:grid-cols-2">

          {sections.map((item, index) => {
            const Icon = item.icon;

            return (
              <article
                key={item.title}
                className="group rounded-4xl bg-white/65 p-6 shadow-sm ring-1 ring-white transition hover:-translate-y-1 sm:p-7"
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

                <button className="mt-7 inline-flex items-center gap-2 text-xs font-bold">
                  Explore
                  <ArrowRight
                    size={15}
                    className="transition group-hover:translate-x-1"
                  />
                </button>

              </article>
            );
          })}

        </div>

        <div className="mt-8 rounded-4xl bg-[#67A2C5] p-7 text-white sm:p-9">

          <p className="text-xs font-bold uppercase tracking-[.18em] text-white/50">
            GuardianGo Resource Hub
          </p>

          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight">
            Knowledge is another layer of protection.
          </h2>

          <p className="mt-3 max-w-2xl text-sm leading-6 text-white/65">
            The Know More section can later be expanded with
            videos, articles, guides, research links and
            live environmental information.
          </p>

        </div>

      </div>

    </div>
  );
}

export default KnowMore;