import {
  Activity,
  BatteryCharging,
  HeartPulse,
  Droplets,
  ShieldAlert,
  Timer,
  Users,
  MapPin,
  Smartphone,
  AlertTriangle,
} from "lucide-react";

import { useState } from "react";
import { guardianGoData } from "../data/guardianGoData";

function Dashboard() {
  const [deviceConnected, setDeviceConnected] = useState(true);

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
            Monitor connected health data, device status and
            safety information from one place.
          </p>

        </div>

        {/* DEVICE CONNECTION */}
        <section className="mt-7">

          <div className="flex flex-col justify-between gap-4 rounded-3xl bg-white/65 p-4 shadow-sm ring-1 ring-white sm:flex-row sm:items-center">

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
                    ? "Temporary frontend connection state"
                    : "Device connection will be handled by the backend"}
                </p>

              </div>

            </div>

            <button
              onClick={() => setDeviceConnected(!deviceConnected)}
              className="rounded-full bg-[#17323A] px-5 py-2.5 text-xs font-bold text-white transition hover:opacity-90"
            >
              {deviceConnected
                ? "Disconnect"
                : "Connect Device"}
            </button>

          </div>

        </section>

        {/* HEALTH MONITORING */}
        <section className="mt-10">

          <div className="mb-4">

            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#17323A]/40">
              Health Monitoring
            </p>

          </div>

          <div className="grid gap-4 lg:grid-cols-12">

            <div className="lg:col-span-8">
              <HealthAnalytics />
            </div>

            <div className="lg:col-span-4">
              <DeviceSnapshot />
            </div>

          </div>

        </section>

        {/* HEALTH CHECK TOOLS */}
        <section className="mt-14">

          <div>

            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
              Health Check Tools
            </p>

            <h2 className="mt-2 text-3xl font-bold tracking-tight">
              Health risk screening
            </h2>

            <p className="mt-2 max-w-2xl text-sm text-[#17323A]/55">
              Use available health screening tools and connect
              additional prediction models as they become available.
            </p>

          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">

            <HealthTool
              title="Diabetes Risk Check"
              description="Enter basic health measurements to run the available diabetes risk prediction model."
              accent="bg-[#FFB6A6]"
              link="https://diabetes-risk-prediction-app-ysurfj8nbs5quepvzntdmo.streamlit.app/"
              available
            />

            <HealthTool
              title="Heart Attack Risk Check"
              description="This screening tool will become available when the corresponding prediction model is integrated."
              accent="bg-[#67A2C5]"
              available={false}
            />

          </div>

        </section>

        {/* SAFETY */}
        <section className="mt-14">

          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
            Safety
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Safety when it matters.
          </h2>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">

            <SOSCard/>

            <SafetyCard
              icon={Timer}
              title="Timed Safety Escort"
              text="A future backend-connected safety timer can notify trusted contacts when the countdown expires."
            />

            <SafetyCard
              icon={Users}
              title="Trusted Contact Circle"
              text="Trusted contacts will be managed through the GuardianGo backend."
            />

          </div>

        </section>

        {/* LOCATION */}
        <section className="mt-14">

          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
            Location
          </p>

          <h2 className="mt-2 text-3xl font-bold tracking-tight">
            Current device location.
          </h2>

          <LocationCard />

        </section>

      </div>

    </div>
  );
}


/* =========================================================
   HEALTH ANALYTICS
========================================================= */

function HealthAnalytics() {
  const [timeRange, setTimeRange] = useState("24 Hours");

  const ranges = {
    "24 Hours": [
      { time: "00:00", hr: 76, spo2: 98 },
      { time: "04:00", hr: 74, spo2: 97 },
      { time: "08:00", hr: 80, spo2: 98 },
      { time: "12:00", hr: 82, spo2: 98 },
      { time: "16:00", hr: 79, spo2: 99 },
      { time: "20:00", hr: 78, spo2: 98 },
    ],
    "7 Days": [
      { time: "Mon", hr: 77, spo2: 98 },
      { time: "Tue", hr: 79, spo2: 98 },
      { time: "Wed", hr: 76, spo2: 97 },
      { time: "Thu", hr: 81, spo2: 98 },
      { time: "Fri", hr: 78, spo2: 99 },
      { time: "Sat", hr: 80, spo2: 98 },
      { time: "Sun", hr: 78, spo2: 98 },
    ],
    "30 Days": [
      { time: "Week 1", hr: 78, spo2: 98 },
      { time: "Week 2", hr: 79, spo2: 98 },
      { time: "Week 3", hr: 77, spo2: 97 },
      { time: "Week 4", hr: 78, spo2: 98 },
    ],
  };

  const history = ranges[timeRange];

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#17323A]">
            Health Analytics
          </h2>

          <p className="mt-1 text-sm text-gray-600">
            Heart rate and SpO₂ monitoring history
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {Object.keys(ranges).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                timeRange === range
                  ? "bg-[#67A2C5] text-white"
                  : "bg-white text-[#17323A] border border-gray-200 hover:bg-gray-50"
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Current readings */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Heart Rate</p>

          <div className="mt-2 flex items-end gap-2">
            <span className="text-3xl font-bold text-[#17323A]">
              {guardianGoData.vitals.heartRate.value}
            </span>

            <span className="mb-1 text-sm text-gray-500">
              {guardianGoData.vitals.heartRate.unit}
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            Current device reading
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">SpO₂</p>

          <div className="mt-2 flex items-end gap-2">
            <span className="text-3xl font-bold text-[#17323A]">
              {guardianGoData.vitals.spo2.value}
            </span>

            <span className="mb-1 text-sm text-gray-500">
              {guardianGoData.vitals.spo2.unit}
            </span>
          </div>

          <p className="mt-2 text-xs text-gray-500">
            Current device reading
          </p>
        </div>

        <div className="rounded-2xl bg-white p-5 shadow-sm">
          <p className="text-sm text-gray-500">Monitoring Period</p>

          <p className="mt-2 text-2xl font-bold text-[#17323A]">
            {timeRange}
          </p>

          <p className="mt-2 text-xs text-gray-500">
            Selected history range
          </p>
        </div>
      </div>

      {/* History */}
      <div className="rounded-2xl bg-[#17323A] p-6 shadow-sm">
        <div className="mb-5">
          <h3 className="text-lg font-semibold text-white">
            Vital History
          </h3>

          <p className="text-sm text-white/50">
            Reference readings for the selected period
          </p>
        </div>

        <div className="space-y-5">
          {history.map((item, index) => (
            <div key={`${item.time}-${index}`}>
              <div className="mb-2 flex-col text-sm">
                <span className="font-bold bg-[#FFB6A6] rounded-full inline-block p-1 mb-1 text-gray">
                  {item.time}
                </span>

                <div className="flex gap-4 justify-between">
                  <span className="text-white">
                    HR: {item.hr} BPM
                  </span>

                  <span className="text-white">
                    SpO₂: {item.spo2}%
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-[#67A2C5]"
                    style={{
                      width: `${Math.min((item.hr / 120) * 100, 100)}%`,
                    }}
                  />
                </div>

                <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full bg-[#9BCEC1]"
                    style={{
                      width: `${Math.min(item.spo2, 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-[#FFEBD3] p-4 text-sm text-[#17323A]">
          <strong>Note:</strong> Historical readings shown here are temporary
          frontend data. They will later be replaced with actual readings
          retrieved through the backend/Blynk integration.
        </div>
      </div>
    </section>
  );
}

/* =========================================================
   VITAL : NOT IN USE FOR NOW
========================================================= */

function Vital({
  icon: Icon,
  title,
  value,
  unit,
}) {

  return (
    <div className="rounded-3xl bg-white/[.07] p-4">

      <Icon
        size={18}
        className="text-[#FFB6A6]"
      />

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


/* =========================================================
   DEVICE SNAPSHOT
========================================================= */

function DeviceSnapshot() {

  return (
    <div className="h-full rounded-4xl bg-[#9BCEC1]/45 p-6">

      <p className="text-xs font-bold uppercase tracking-[.18em] text-[#17323A]/45">
        Device Snapshot
      </p>

      <div className="mt-7 space-y-5">

        <StatusRow
          label="Wrist Status"
          value={guardianGoData.device.wristWorn ? "Worn" : "Not Worn"}
        />

        <StatusRow
          label="Device Status"
          value={guardianGoData.device.status}
        />

        <StatusRow
          label="Battery"
          value={`${guardianGoData.device.battery}%`}
        />

        <StatusRow
          label="SOS Status"
          value={guardianGoData.safety.sosActive ? "Active" : "Inactive"}
        />

      </div>

      <div className="mt-7 rounded-2xl bg-white/55 p-4">

        <div className="flex items-center gap-3">

          <Smartphone size={18} />

          <div>

            <p className="text-sm font-bold">
              Smartphone Link
            </p>

            <p className="text-xs text-[#17323A]/50">
              Location and emergency communication
            </p>

          </div>

        </div>

      </div>

    </div>
  );
}


function StatusRow({
  label,
  value,
}) {

  return (
    <div className="flex items-center justify-between">

      <span className="text-sm text-[#17323A]/60">
        {label}
      </span>

      <span className="text-sm font-bold">
        {value}
      </span>

    </div>
  );
}


/* =========================================================
   HEALTH TOOLS
========================================================= */

function HealthTool({
  title,
  description,
  accent,
  link,
  available,
}) {

  return (
    <div className="rounded-4xl bg-white/65 p-6 shadow-sm ring-1 ring-white">

      <div className={`h-2 w-12 rounded-full ${accent}`} />

      <h3 className="mt-6 text-xl font-bold">
        {title}
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/55">
        {description}
      </p>

      {available ? (

        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          className="mt-6 inline-block rounded-full bg-[#17323A] px-5 py-3 text-xs font-bold text-white transition hover:opacity-90"
        >
          Open Health Check
        </a>

      ) : (

        <button
          disabled
          className="mt-6 cursor-not-allowed rounded-full bg-[#17323A]/10 px-5 py-3 text-xs font-bold text-[#17323A]/40"
        >
          Coming Later
        </button>

      )}

    </div>
  );
}


/* =========================================================
   SOS
========================================================= */

function SOSCard() {
  const { safety } = guardianGoData;

  const sosActive = safety.sosActive;

  return (
    <div className="rounded-2xl bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-[#17323A]">
            Emergency SOS
          </h3>

          <p className="mt-1 text-sm text-gray-500">
            Current emergency safety status
          </p>
        </div>

        <div
          className={`rounded-full px-4 py-2 text-sm font-semibold ${
            sosActive
              ? "bg-red-100 text-red-700"
              : "bg-[#9BCEC1]/30 text-[#17323A]"
          }`}
        >
          {sosActive ? "SOS ACTIVE" : "No Active SOS"}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-[#FFEBD3] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Trigger Source
          </p>

          <p className="mt-2 font-semibold text-[#17323A]">
            {safety.triggerSource || "None"}
          </p>
        </div>

        <div className="rounded-xl bg-[#FFEBD3] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Disarm Action
          </p>

          <p className="mt-2 font-semibold text-[#17323A]">
            {safety.disarmAction || "None"}
          </p>
        </div>

        <div className="rounded-xl bg-[#FFEBD3] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Countdown
          </p>

          <p className="mt-2 font-semibold text-[#17323A]">
            {sosActive
              ? `${safety.countdown} seconds`
              : "Standby"}
          </p>
        </div>

        <div className="rounded-xl bg-[#FFEBD3] p-4">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            Alert Status
          </p>

          <p className="mt-2 font-semibold text-[#17323A]">
            {sosActive
              ? "Emergency sequence in progress"
              : "System ready"}
          </p>
        </div>
      </div>

      <div className="mt-5 rounded-xl border border-gray-200 p-4">
        <p className="text-sm text-gray-600">
          <span className="font-semibold text-[#17323A]">
            Device-controlled SOS:
          </span>{" "}
          Emergency detection and disarm actions are handled by the GuardianGo
          wearable. This dashboard currently displays the received status only.
        </p>
      </div>
    </div>
  );
}

/* =========================================================
   SAFETY CARD
========================================================= */

function SafetyCard({
  icon: Icon,
  title,
  text,
}) {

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


/* =========================================================
   LOCATION
========================================================= */

function LocationCard() {

  return (
    <div className="mt-6 overflow-hidden rounded-4xl bg-white/65 shadow-sm ring-1 ring-white">

      <div className="grid lg:grid-cols-2">

        <div className="p-6 sm:p-7">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#67A2C5]/20">

              <MapPin size={20} />

            </div>

            <div>

              <p className="text-sm font-bold">
                GuardianGo Location
              </p>

              <p className="text-xs text-[#17323A]/45">
                Temporary frontend location state
              </p>

            </div>

          </div>

          <div className="mt-7 space-y-4">

            <LocationRow
              label="Latitude"
              value={guardianGoData.location.latitude}
            />

            <LocationRow
              label="Longitude"
              value={guardianGoData.location.longitude}
            />

            <LocationRow
              label="Source"
              value={guardianGoData.location.source}
            />

          </div>

        </div>

        <div className="min-h-64 bg-linear-to-br from-[#67A2C5] via-[#9BCEC1] to-[#FFB6A6]">

          <div className="flex h-full min-h-64 items-center justify-center">

            <div className="rounded-full bg-[#17323A] p-4 text-white shadow-xl">

              <MapPin size={28} />

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}


function LocationRow({
  label,
  value,
}) {

  return (
    <div className="flex items-center justify-between rounded-2xl bg-[#FFEBD3]/70 px-4 py-3">

      <span className="text-xs text-[#17323A]/50">
        {label}
      </span>

      <span className="text-xs font-bold">
        {value}
      </span>

    </div>
  );
}


export default Dashboard;