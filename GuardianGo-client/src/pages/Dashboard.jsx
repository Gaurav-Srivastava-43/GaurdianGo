import {
  Activity,
  BatteryCharging,
  HeartPulse,
  MapPin,
  ShieldAlert,
  Smartphone,
  Footprints,
  Droplets,
  Gauge,
  Timer,
  Users,
  AlertTriangle,
} from "lucide-react";

import { useState } from "react";

function Dashboard() {
  const [deviceConnected, setDeviceConnected] = useState(true);
  const [sosActive, setSosActive] = useState(false);

  return (
    <div className="py-12 sm:py-16 lg:py-20">

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* HEADER */}
        <div>

          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#67A2C5]">
            Dashboard
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tighter sm:text-5xl">
            Your health & safety console.
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#17323A]/60">
            Health statistics from the connected IoT device,
            health check tools and safety utilities in one place.
          </p>

        </div>

        {/* CONNECTION BAR */}
        <div className="mt-7 flex flex-col justify-between gap-4 rounded-3xl bg-white/65 p-4 shadow-sm ring-1 ring-white sm:flex-row sm:items-center">

          <div className="flex items-center gap-3">

            <div
              className={`h-3 w-3 rounded-full ${
                deviceConnected
                  ? "bg-emerald-500"
                  : "bg-red-400"
              }`}
            />

            <div>

              <p className="text-sm font-bold">
                {deviceConnected
                  ? "GuardianGo device connected"
                  : "Device disconnected"}
              </p>

              <p className="text-xs text-[#17323A]/45">
                {deviceConnected
                  ? "Receiving sensor data"
                  : "Connect through your IoT bridge"}
              </p>

            </div>

          </div>

          <button
            onClick={() => setDeviceConnected(!deviceConnected)}
            className="rounded-full bg-[#17323A] px-5 py-2.5 text-xs font-bold text-white"
          >
            {deviceConnected ? "Disconnect" : "Connect Device"}
          </button>

        </div>

        {/* ANALYTICS */}
        <section className="mt-8">

          <div className="mb-4">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#17323A]/40">
              Analytics Summary
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-12">

            <div className="lg:col-span-8">
              <HealthAnalytics />
            </div>

            <div className="lg:col-span-4">
              <ActivitySummary />
            </div>

          </div>

        </section>

        {/* HEALTH CHECK */}
        <section className="mt-14">

          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
              Health Check Tools
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Health risk screening
            </h2>

            <p className="mt-2 max-w-2xl text-sm text-[#17323A]/55">
              These tools can later be connected to your trained
              machine-learning models.
            </p>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <HealthTool
              title="Diabetes Risk Check"
              description="Enter basic health measurements to run your diabetes risk model."
              accent="bg-[#FFB6A6]"
              link="https://diabetes-risk-prediction-app-ysurfj8nbs5quepvzntdmo.streamlit.app/"
            />

            <HealthTool
              title="Heart Attack Risk Check"
              description="Use patient health parameters with your planned ML risk model."
              accent="bg-[#67A2C5]"
              link = ""
            />

          </div>

        </section>

        {/* SAFETY */}
        <section className="mt-14">

          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
            Safety Check Tools
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Safety when it matters.
          </h2>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">

            <SOSCard
              active={sosActive}
              onClick={() => setSosActive(!sosActive)}
            />

            <SafetyCard
              icon={Timer}
              title="Timed Safety Escort"
              text="Start a countdown timer and automatically notify trusted contacts if the timer expires."
            />

            <SafetyCard
              icon={Users}
              title="Trusted Contact Circle"
              text="Keep emergency contacts available for quick safety communication."
            />

          </div>

        </section>

      </div>

    </div>
  );
}

function HealthAnalytics() {
  return (
    <div className="rounded-4xl bg-[#17323A] p-5 text-white shadow-2xl sm:p-7">

      <div className="flex items-start justify-between">

        <div>

          <p className="text-[10px] uppercase tracking-[.2em] text-white/40">
            IoT / Blynk data
          </p>

          <h3 className="mt-2 text-2xl font-bold">
            Live Health Analytics
          </h3>

        </div>

        <Activity className="text-[#9BCEC1]" />

      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-3">

        <Vital
          icon={HeartPulse}
          title="Heart Rate"
          value="78"
          unit="BPM"
        />

        <Vital
          icon={Droplets}
          title="SpO₂"
          value="98"
          unit="%"
        />

        <Vital
          icon={BatteryCharging}
          title="Device"
          value="86"
          unit="%"
        />

      </div>

      <div className="mt-4 rounded-3xl bg-white/6 p-5">

        <div className="flex justify-between text-xs text-white/45">
          <span>Heart rate history</span>
          <span>Last 24 hours</span>
        </div>

        <div className="mt-5 flex h-36 items-end gap-1">

          {[42, 58, 47, 65, 51, 72, 64, 78, 55, 69, 82, 68, 76, 60, 73, 88, 71, 79].map(
            (height, index) => (
              <div
                key={index}
                className="flex-1 rounded-t-full bg-[#9BCEC1]/70"
                style={{ height: `${height}%` }}
              />
            )
          )}

        </div>

      </div>

    </div>
  );
}

function Vital({ icon: Icon, title, value, unit }) {
  return (
    <div className="rounded-3xl bg-white/[.07] p-4">

      <Icon size={18} className="text-[#FFB6A6]" />

      <p className="mt-5 text-xs text-white/40">
        {title}
      </p>

      <p className="mt-1 text-3xl font-extrabold">
        {value}
        <span className="ml-1 text-xs text-white/40">
          {unit}
        </span>
      </p>

    </div>
  );
}

function ActivitySummary() {
  return (
    <div className="h-full rounded-4xl bg-[#9BCEC1]/45 p-6">

      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#17323A]/45">
        Today's Activity
      </p>

      <div className="mt-7 space-y-5">

        <Progress
          icon={Footprints}
          title="Steps"
          value="7,842"
          percent={78}
        />

        <Progress
          icon={Gauge}
          title="Calories"
          value="1,684 kcal"
          percent={76}
        />

        <Progress
          icon={Activity}
          title="Activity"
          value="82 / 100"
          percent={82}
        />

      </div>

    </div>
  );
}

function Progress({ icon: Icon, title, value, percent }) {
  return (
    <div>

      <div className="flex items-center justify-between">

        <div className="flex items-center gap-2">
          <Icon size={16} />
          <span className="text-sm font-bold">
            {title}
          </span>
        </div>

        <span className="text-xs font-bold">
          {value}
        </span>

      </div>

      <div className="mt-2 h-2 rounded-full bg-white/70">
        <div
          className="h-full rounded-full bg-[#67A2C5]"
          style={{ width: `${percent}%` }}
        />
      </div>

    </div>
  );
}

function HealthTool({ title, description, accent, link }) {
  return (
    <div className="rounded-4xl bg-white/65 p-6 shadow-sm ring-1 ring-white">

      <div className={`h-2 w-12 rounded-full ${accent}`} />

      <h3 className="mt-6 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/55">
        {description}
      </p>

      <a className="mt-6 inline-block rounded-full bg-[#17323A] px-5 py-3 text-s font-bold text-white"
      href = {link}
      target="_blank">
        Open Health Check
      </a>
    

    </div>
  );
}

function SOSCard({ active, onClick }) {
  return (
    <div className="rounded-4xl bg-[#FFB6A6]/55 p-6">

      <ShieldAlert size={24} />

      <h3 className="mt-5 text-xl font-bold">
        Emergency SOS
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/60">
        One-touch manual emergency activation with
        multi-channel alert support.
      </p>

      <button
        onClick={onClick}
        className={`mt-6 w-full rounded-2xl py-4 text-sm font-extrabold ${
          active
            ? "bg-[#17323A] text-white"
            : "bg-white/70"
        }`}
      >
        {active
          ? "SOS ACTIVE — RESET"
          : "ACTIVATE SOS"}
      </button>

    </div>
  );
}

function SafetyCard({ icon: Icon, title, text }) {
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

      <button className="mt-6 rounded-full border border-[#17323A]/15 px-5 py-3 text-xs font-bold">
        Open Tool
      </button>

    </div>
  );
}

export default Dashboard;