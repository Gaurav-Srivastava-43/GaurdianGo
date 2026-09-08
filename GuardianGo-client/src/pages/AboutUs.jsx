import {
  HeartPulse,
  ShieldCheck,
  MapPin,
  MessageCircle,
  Mail,
  ExternalLink,
} from "lucide-react";

function AboutUs() {
  const handleContact = () => {
    window.location.href = "mailto:guardiango@example.com";
  };

  const handleFeedback = () => {
    window.location.href =
      "mailto:guardiango@example.com?subject=GuardianGo%20Feedback";
  };

  return (
    <div className="py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-[#67A2C5]">
            About GuardianGo
          </p>

          <h1 className="mt-3 text-4xl font-extrabold tracking-tighter sm:text-5xl">
            Technology designed to help you stay safer.
          </h1>

          <p className="mt-4 text-sm leading-7 text-[#17323A]/60">
            GuardianGo is a wearable-based safety and health monitoring
            system designed to continuously observe important health
            parameters and provide timely assistance during critical
            situations.
          </p>
        </div>

        {/* Main About Card */}
        <div className="mt-10 rounded-4xl bg-white/65 p-7 shadow-sm ring-1 ring-white sm:p-9">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_.8fr] lg:items-center">

            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
                Our Purpose
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Safety should not depend on being able to ask for help.
              </h2>

              <p className="mt-4 text-sm leading-7 text-[#17323A]/60">
                GuardianGo combines wearable sensors, connected services
                and a web dashboard to monitor health information and
                support emergency response. The system is designed to
                detect important changes, initiate an SOS workflow when
                required and make relevant information available to the
                user and their safety circle.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#17323A]/60">
                The wearable device communicates with the connected
                platform while the GuardianGo dashboard provides a
                centralized view of health and safety information.
              </p>
            </div>

            <div className="rounded-3xl bg-[#FFEBD3] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FFB6A6]/50">
                <HeartPulse size={24} />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Built around real-world safety
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#17323A]/60">
                From continuous vital monitoring to emergency alerts,
                GuardianGo focuses on providing useful information and
                timely assistance when it matters most.
              </p>
            </div>

          </div>
        </div>

        {/* What We Do */}
        <div className="mt-10">
          <p className="text-xs font-bold uppercase tracking-[.18em] text-[#67A2C5]">
            What We Do
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight">
            One system. Multiple layers of protection.
          </h2>

          <div className="mt-7 grid gap-5 md:grid-cols-3">

            {/* Health Monitoring */}
            <article className="rounded-3xl bg-white/65 p-6 shadow-sm ring-1 ring-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#9BCEC1]/40">
                <HeartPulse size={21} />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Health Monitoring
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#17323A]/55">
                Monitor important vital parameters such as heart rate
                and blood oxygen saturation through the wearable device.
              </p>
            </article>

            {/* Emergency Safety */}
            <article className="rounded-3xl bg-white/65 p-6 shadow-sm ring-1 ring-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#FFB6A6]/50">
                <ShieldCheck size={21} />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Emergency Safety
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#17323A]/55">
                An SOS workflow can respond to serious situations and
                provide feedback through the wearable before escalating
                an emergency alert.
              </p>
            </article>

            {/* Location Support */}
            <article className="rounded-3xl bg-white/65 p-6 shadow-sm ring-1 ring-white">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#67A2C5]/20">
                <MapPin size={21} />
              </div>

              <h3 className="mt-6 text-xl font-bold">
                Location Support
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#17323A]/55">
                Smartphone GPS information can be used to provide
                location details during an emergency situation.
              </p>
            </article>

          </div>
        </div>

        {/* Contact */}
        <div className="mt-10 rounded-4xl bg-[#67A2C5] p-7 text-white sm:p-9">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em] text-white/50">
                Get in Touch
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight">
                Have a question or suggestion?
              </h2>

              <p className="mt-3 text-sm leading-6 text-white/70">
                GuardianGo is an evolving project. Your feedback can help
                improve the system, its usability and its safety-focused
                features.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">

              <button
                onClick={handleContact}
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-xs font-bold text-[#17323A] transition hover:-translate-y-0.5"
              >
                <Mail size={15} />
                Contact Us
                <ExternalLink size={14} />
              </button>

              <button
                onClick={handleFeedback}
                className="inline-flex items-center gap-2 rounded-full bg-[#FFB6A6] px-5 py-3 text-xs font-bold text-[#17323A] transition hover:-translate-y-0.5"
              >
                <MessageCircle size={15} />
                Send Feedback
              </button>

            </div>

          </div>
        </div>

        {/* Disclaimer */}
        <p className="mt-6 text-center text-xs leading-6 text-[#17323A]/40">
          GuardianGo is a project prototype intended for health and
          safety monitoring. It does not replace professional medical
          advice, diagnosis or emergency services.
        </p>

      </div>
    </div>
  );
}

export default AboutUs;