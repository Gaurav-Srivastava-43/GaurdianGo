import {
  ArrowRight,
  HeartPulse,
  MapPin,
  ShieldAlert,
  Activity,
  Footprints,
  BrainCircuit,
  Cpu,
  Cloud,
} from "lucide-react";

import { Link } from "react-router-dom";

function Home() {
  return (
    <div>

      {/* HERO */}
      <section className="relative overflow-hidden">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(255,182,166,.5),transparent_28%),radial-gradient(circle_at_10%_80%,rgba(103,162,197,.25),transparent_35%)]" />

        <div className="relative mx-auto grid min-h-170 max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">

          <div>

            <div className="mb-5 inline-flex rounded-full border border-[#17323A]/10 bg-white/60 px-4 py-2 text-xs font-bold uppercase tracking-[.18em]">
              AI-Powered Safety & Fitness Tracking
            </div>

            <h1 className="max-w-3xl text-5xl font-extrabold leading-[.95] tracking-[-.07em] sm:text-6xl lg:text-7xl">

              Predict.
              <br />

              <span className="text-[#67A2C5]">
                Prevent.
              </span>

              <br />

              Protect.

            </h1>

            <p className="mt-7 max-w-xl text-base leading-7 text-[#17323A]/65 sm:text-lg">
              GuardianGo brings health monitoring, emergency safety,
              location tracking and fitness data together in one
              connected experience.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-full bg-[#17323A] px-6 py-3.5 text-sm font-bold text-white transition hover:-translate-y-0.5"
              >
                Open Dashboard
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/know-more"
                className="inline-flex items-center gap-2 rounded-full border border-[#17323A]/15 bg-white/60 px-6 py-3.5 text-sm font-bold transition hover:bg-white"
              >
                Explore GuardianGo
              </Link>

            </div>

          </div>

          {/* HERO DEVICE CARD */}
          <div className="relative mx-auto w-full max-w-117.5">

            <div className="absolute -inset-10 rounded-full bg-[#67A2C5]/20 blur-3xl" />

            <div className="relative rounded-4xl bg-[#67A2C5] p-3 shadow-2xl sm:rounded-[3rem] sm:p-4">

              <div className="rounded-[1.7rem] bg-[#17323A] p-4 text-white sm:rounded-[2.4rem] sm:p-6"> 

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-[10px] font-medium uppercase tracking-[.2em] text-white/40">
                      GuardianGo / Live
                    </p>

                    <h3 className="mt-1 text-xl font-bold">
                      Safety Snapshot
                    </h3>
                  </div>

                  <div className="rounded-2xl bg-[#9BCEC1]/15 p-3 text-[#9BCEC1]">
                    <HeartPulse size={22} />
                  </div>

                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">

                  <div className="rounded-3xl bg-white/[.07] p-4">
                    <HeartPulse className="text-[#FFB6A6]" size={19} />
                    <p className="mt-5 text-xs text-white/45">
                      Heart Rate
                    </p>
                    <p className="mt-1 text-4xl font-extrabold">
                      78
                      <span className="ml-1 text-xs text-white/40">
                        BPM
                      </span>
                    </p>
                  </div>

                  <div className="rounded-3xl bg-white/[.07] p-4">
                    <Activity className="text-[#9BCEC1]" size={19} />
                    <p className="mt-5 text-xs text-white/45">
                      SpO₂
                    </p>
                    <p className="mt-1 text-4xl font-extrabold">
                      98
                      <span className="ml-1 text-xs text-white/40">
                        %
                      </span>
                    </p>
                  </div>

                </div>

                <div className="mt-3 rounded-3xl bg-white/[.07] p-4">

                  <div className="flex justify-between text-xs">
                    <span className="font-semibold">
                      GPS Location
                    </span>

                    <span className="text-[#9BCEC1]">
                      ● Live
                    </span>
                  </div>

                  <div className="relative mt-4 h-28 overflow-hidden rounded-2xl bg-linear-to-br from-[#67A2C5] via-[#9BCEC1] to-[#FFB6A6]">

                    <MapPin
                      className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-white"
                      size={30}
                    />

                  </div>

                </div>

                <Link
                  to="/dashboard"
                  className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#FFB6A6] py-3.5 text-sm font-extrabold text-[#17323A] transition hover:opacity-90"
                >
                  <ShieldAlert size={18} />
                  Emergency SOS
                </Link>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* QUIRKY QUOTES */}
      <section className="bg-[#17323A] py-20 text-white">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="grid gap-5 md:grid-cols-3">

            <Quote
              quote="Your heartbeat has a story. Keep listening."
              number="01"
            />

            <Quote
              quote="Safety is better when help knows where you are."
              number="02"
            />

            <Quote
              quote="Small steps today become stronger habits tomorrow."
              number="03"
            />

          </div>

        </div>

      </section>

      {/* WEBSITE GLIMPSES */}
      <section className="py-20">

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          <div className="max-w-2xl">

            <p className="text-xs font-bold uppercase tracking-[.2em] text-[#67A2C5]">
              Website Glimpses
            </p>

            <h2 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Everything important,
              <br />
              in one place.
            </h2>

          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">

            <Feature
              icon={Activity}
              title="Health Monitoring"
              text="Track heart rate and SpO₂ continuously."
            />

            <Feature
              icon={ShieldAlert}
              title="Emergency Safety"
              text="Quick access to emergency workflows."
            />

            <Feature
              icon={Cpu}
              title="Edge AI"
              text="Recognizes help words to initiate the SOS workflow."
            />

            <Feature
              icon={BrainCircuit}
              title="ML Health Tools"
              text="Use machine-learning based health analysis."
            />

          </div>

          <div className="mt-8 rounded-4xl bg-[#9BCEC1]/35 p-7">

            <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

              <div>
                <p className="text-sm font-bold">
                  Connected health history
                </p>

                <p className="mt-1 text-sm text-[#17323A]/60">
                  Persistent records through secure cloud storage.
                </p>
              </div>

              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 self-start rounded-full bg-[#17323A] px-5 py-3 text-xs font-bold text-white"
              >
                View Dashboard
                <ArrowRight size={15} />
              </Link>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}

function Quote({ quote, number }) {
  return (
    <div className="rounded-4xl border border-white/10 bg-white/5 p-6">

      <p className="text-xs font-mono text-[#FFB6A6]">
        {number}
      </p>

      <p className="mt-8 text-2xl font-semibold leading-tight tracking-[-.04em]">
        “{quote}”
      </p>

    </div>
  );
}

function Feature({ icon: Icon, title, text }) {
  return (
    <div className="group rounded-4xl bg-white/65 p-5 shadow-[0_12px_40px_rgba(23,50,58,.08)] ring-1 ring-white transition hover:-translate-y-1">

      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9BCEC1]/40 transition group-hover:bg-[#FFB6A6]">
        <Icon size={20} />
      </div>

      <h3 className="mt-6 font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/55">
        {text}
      </p>

    </div>
  );
}

export default Home;