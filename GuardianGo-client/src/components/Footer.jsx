import {
  HeartPulse,
  Mail,
  ShieldCheck,
} from "lucide-react";

function Footer() {
  return (
    <footer className="border-t border-[#17323A]/10 bg-white/35">

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">

          <div>

            <div className="flex items-center gap-2">

              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#67A2C5] text-white">
                <ShieldCheck size={18} />
              </div>

              <span className="font-extrabold">
                GuardianGo
              </span>

            </div>

            <p className="mt-3 max-w-md text-sm leading-6 text-[#17323A]/50">
              Predict. Prevent. Protect.
              <br />
              AI-Powered Safety & Fitness Tracking.
            </p>

          </div>

          <div className="flex gap-2">

            <SocialIcon icon={Mail} />
            <SocialIcon icon={HeartPulse} />

          </div>

        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[#17323A]/10 pt-5 text-[10px] font-bold uppercase tracking-[.14em] text-[#17323A]/35 sm:flex-row sm:justify-between">

          <span>
            © 2026 GuardianGo. All Rights Reserved.
          </span>

          <span>
            Links · References · Credits
          </span>

        </div>

      </div>

    </footer>
  );
}

function SocialIcon({ icon: Icon }) {
  return (
    <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 transition hover:bg-[#FFB6A6]">
      <Icon size={16} />
    </button>
  );
}

export default Footer;