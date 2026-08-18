import {
  Mail,
  MessageCircle,
  ShieldCheck,
  Users,
  Heart,
} from "lucide-react";

function AboutUs() {
  return (
    <div className="py-12 sm:py-16 lg:py-20">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* INTRO */}
        <div className="max-w-3xl">

          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#67A2C5]">
            About Us
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tighter sm:text-5xl">
            Building technology around people.
          </h1>

          <p className="mt-5 text-sm leading-7 text-[#17323A]/60">
            GuardianGo is designed around a simple idea:
            technology should make health and safety easier
            to understand, monitor and act upon.
          </p>

        </div>

        {/* WHAT WE DO */}
        <section className="mt-12 rounded-[2.5rem] bg-[#17323A] p-7 text-white sm:p-10">

          <div className="grid gap-10 lg:grid-cols-2">

            <div>

              <p className="text-xs font-bold uppercase tracking-[.18em] text-white/40">
                What We Do
              </p>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                Connect sensing,
                <br />
                software & safety.
              </h2>

            </div>

            <div className="space-y-4 text-sm leading-7 text-white/60">

              <p>
                GuardianGo combines IoT-based health monitoring,
                smartphone connectivity, fitness tracking and
                software tools into one platform.
              </p>

              <p>
                The system is intended to provide useful
                information from connected devices while
                supporting safety workflows and health
                screening tools.
              </p>

              <p>
                Machine-learning based tools can be integrated
                into the platform for specific predictive
                analysis tasks.
              </p>

            </div>

          </div>

        </section>

        {/* THREE CARDS */}
        <section className="mt-8 grid gap-5 md:grid-cols-3">

          <InfoCard
            icon={ShieldCheck}
            title="Safety First"
            text="Emergency workflows and trusted-contact tools are designed to be easy to access."
          />

          <InfoCard
            icon={Users}
            title="Human Focused"
            text="The interface focuses on clear information instead of unnecessary complexity."
          />

          <InfoCard
            icon={Heart}
            title="Health & Fitness"
            text="Health monitoring and activity tracking work together in one connected experience."
          />

        </section>

        {/* CONTACT */}
        <section className="mt-12 grid gap-5 lg:grid-cols-2">

          <div className="rounded-4xl bg-[#FFB6A6]/55 p-7">

            <Mail size={24} />

            <h2 className="mt-6 text-2xl font-bold">
              Contact Us
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#17323A]/60">
              Have a question, suggestion or collaboration
              idea? Get in touch with the GuardianGo team.
            </p>

            <button className="mt-6 rounded-full bg-[#17323A] px-5 py-3 text-xs font-bold text-white">
              Send a Message
            </button>

          </div>

          <div className="rounded-4xl bg-[#9BCEC1]/45 p-7">

            <MessageCircle size={24} />

            <h2 className="mt-6 text-2xl font-bold">
              Encourage Us
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#17323A]/60">
              Your feedback helps us improve the GuardianGo
              experience and build better safety-focused tools.
            </p>

            <button className="mt-6 rounded-full bg-white/75 px-5 py-3 text-xs font-bold">
              Share Feedback
            </button>

          </div>

        </section>

      </div>

    </div>
  );
}

function InfoCard({ icon: Icon, title, text }) {
  return (
    <div className="rounded-4xl bg-white/65 p-6 shadow-sm ring-1 ring-white">

      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#67A2C5]/20">
        <Icon size={20} />
      </div>

      <h3 className="mt-6 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/55">
        {text}
      </p>

    </div>
  );
}

export default AboutUs;