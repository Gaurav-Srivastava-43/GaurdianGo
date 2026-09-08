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

            <SOSCard
              active={sosActive}
              onClick={() => setSosActive(!sosActive)}
            />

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


      {/* VITALS */}

      <div className="mt-6 grid gap-3 sm:grid-cols-3">

        <Vital
          icon={HeartPulse}
          title="Heart Rate"
          value={guardianGoData.vitals.heartRate.value}
          unit={guardianGoData.vitals.heartRate.unit}
        />

        <Vital
          icon={Droplets}
          title="SpO₂"
          value={guardianGoData.vitals.spo2.value}
          unit={guardianGoData.vitals.spo2.unit}
        />

        <Vital
          icon={BatteryCharging}
          title="Battery"
          value={guardianGoData.device.battery}
          unit="%"
        />

      </div>


      {/* HEART RATE HISTORY */}

      <div className="mt-4 rounded-3xl bg-white/6 p-5">

        <div className="flex justify-between text-xs text-white/45">

          <span>
            Heart rate history
          </span>

          <span>
            Last 24 hours
          </span>

        </div>

        <div className="mt-5 flex h-36 items-end gap-1">

          {[
            42,
            58,
            47,
            65,
            51,
            72,
            64,
            78,
            55,
            69,
            82,
            68,
            76,
            60,
            73,
            88,
            71,
            79,
          ].map((height, index) => (

            <div
              key={index}
              className="flex-1 rounded-t-full bg-[#9BCEC1]/70"
              style={{
                height: `${height}%`,
              }}
            />

          ))}

        </div>

      </div>

    </div>
  );
}


/* =========================================================
   VITAL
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

function SOSCard({
  active,
  onClick,
}) {

  return (
    <div className="rounded-4xl bg-[#FFB6A6]/55 p-6">

      <ShieldAlert size={24} />

      <h3 className="mt-5 text-xl font-bold">
        Emergency SOS
      </h3>

      <p className="mt-2 text-sm leading-6 text-[#17323A]/60">
        Emergency activation and device-side SOS workflows
        will eventually be connected to the GuardianGo backend.
      </p>

      <button
        onClick={onClick}
        className={`mt-6 w-full rounded-2xl py-4 text-sm font-extrabold transition ${
          active
            ? "bg-[#17323A] text-white"
            : "bg-white/70 hover:bg-white"
        }`}
      >
        {active
          ? "SOS ACTIVE — RESET"
          : "ACTIVATE SOS"}
      </button>

      {active && (

        <div className="mt-4 rounded-2xl bg-white/55 p-4">

          <div className="flex items-center gap-2 text-xs font-bold">

            <AlertTriangle size={15} />

            Temporary frontend SOS state

          </div>

          <p className="mt-2 text-xs leading-5 text-[#17323A]/55">
            This does not send a real emergency notification.
            The actual SOS workflow will be connected later.
          </p>

        </div>

      )}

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