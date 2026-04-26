import { createFileRoute, useNavigate } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "UNMAPPED — Skills Passport for the invisible economy" },
      {
        name: "description",
        content:
          "UNMAPPED is open infrastructure giving every informal worker a verified, portable Skills Passport — readable by employers, understood by governments, owned by you.",
      },
      {
        property: "og:title",
        content: "UNMAPPED — Skills Passport for the invisible economy",
      },
      {
        property: "og:description",
        content:
          "Open infrastructure for the invisible economy. A portable Skills Passport for every informal worker.",
      },
    ],
  }),
  component: LandingPage,
});

function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen px-5 py-10" style={{ backgroundColor: "#030712" }}>
      <div className="mx-auto w-full max-w-[480px]">
        {/* Hero */}
        <section className="text-center">
          <p className="text-orange-400 text-xs font-semibold tracking-widest uppercase">
            UNMAPPED
          </p>
          <h1 className="text-white text-3xl font-bold mt-2 leading-tight">
            Your skills are real. The economy just can&apos;t see you. Yet.
          </h1>
          <p className="text-gray-400 text-sm mt-3 max-w-xs mx-auto">
            UNMAPPED is open infrastructure that gives every informal worker a verified,
            portable Skills Passport — readable by employers, understood by governments,
            owned by you.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Built for the World Bank Youth Summit
          </p>
        </section>

        {/* Entry cards */}
        <section className="mt-8 flex flex-col gap-4">
          {/* Worker */}
          <div className="bg-gray-900 border border-orange-900 rounded-2xl p-5">
            <span className="bg-orange-500/10 text-orange-400 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-3">
              FOR WORKERS
            </span>
            <h2 className="text-white text-lg font-semibold">
              Build your Skills Passport
            </h2>
            <p className="text-gray-400 text-sm mt-1 leading-relaxed">
              Get a verified digital ID, see what your skills are worth locally, and
              understand your automation risk — in your language, on any device.
            </p>
            <button
              type="button"
              onClick={() => navigate({ to: "/onboard" })}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-3 rounded-xl mt-4 text-base transition-colors"
            >
              Create my Skills ID →
            </button>
          </div>

          {/* Policymaker */}
          <div className="bg-gray-900 border border-blue-900 rounded-2xl p-5">
            <span className="bg-blue-500/10 text-blue-400 text-xs font-semibold px-3 py-1 rounded-full inline-block mb-3">
              FOR POLICYMAKERS
            </span>
            <h2 className="text-white text-lg font-semibold">
              See the invisible workforce
            </h2>
            <p className="text-gray-400 text-sm mt-1 leading-relaxed">
              Real-time skills concentration, wage gaps, and automation exposure across
              the informal economy — at sector and population level.
            </p>
            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              className="w-full bg-gray-800 border border-blue-800 text-blue-300 font-semibold py-3 rounded-xl mt-4 text-base hover:bg-gray-700 transition-colors"
            >
              Open Policy Dashboard →
            </button>
          </div>
        </section>

        {/* How it works */}
        <section className="mt-10">
          <p className="text-gray-500 text-xs uppercase tracking-widest text-center mb-5">
            HOW IT WORKS
          </p>
          <div className="space-y-4">
            <Step
              num="01"
              title="Build your profile"
              body="Answer a few questions about your work and skills. No CV needed."
            />
            <Step
              num="02"
              title="Get your Skills ID"
              body="Receive a unique UMP-ID and a plain-language skills passport mapped to international standards."
            />
            <Step
              num="03"
              title="See your signals"
              body="Wage benchmarks, automation risk, and your next two moves — grounded in real labour market data."
            />
          </div>
        </section>

        {/* USSD */}
        <section className="mt-8 bg-gray-900 border border-gray-700 rounded-xl p-4">
          <p className="text-white text-sm font-semibold">
            NO SMARTPHONE? NO PROBLEM.
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Dial *384*[Your ID]# on any basic phone to access your Skills Passport as
            plain text. Works everywhere.
          </p>
          <span className="bg-gray-800 text-gray-400 text-xs px-3 py-1 rounded-full mt-3 inline-block">
            📱 USSD enabled
          </span>
        </section>

        {/* Footer */}
        <footer className="mt-10 mb-24 text-center">
          <p className="text-gray-600 text-xs">
            Open infrastructure for the invisible economy
          </p>
          <p className="text-gray-700 text-xs mt-1">
            Data: ILO ILOSTAT · ESCO v1.1 · Frey-Osborne (2013)
          </p>
        </footer>
      </div>
    </div>
  );
}

function Step({ num, title, body }: { num: string; title: string; body: string }) {
  return (
    <div className="flex gap-4">
      <div className="w-7 h-7 bg-orange-500/10 rounded-lg flex items-center justify-center shrink-0">
        <span className="text-orange-400 font-mono text-xs font-bold">{num}</span>
      </div>
      <div>
        <p className="text-white text-sm font-semibold">{title}</p>
        <p className="text-gray-500 text-xs mt-0.5">{body}</p>
      </div>
    </div>
  );
}
