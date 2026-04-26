import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
  errorComponent: ({ error }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
        <div className="max-w-[480px] w-full text-center space-y-3">
          <p className="text-red-400">Error: {error.message}</p>
          <button
            onClick={() => router.invalidate()}
            className="px-4 py-2 bg-orange-500 rounded-lg"
          >
            Retry
          </button>
        </div>
      </div>
    );
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center">
      <div className="text-center space-y-3">
        <p>Page not found</p>
        <Link to="/" className="text-orange-400 underline">
          Go home
        </Link>
      </div>
    </div>
  ),
});

type CountryCode = "gh" | "in";

const TOP_OCCUPATIONS: Record<
  CountryCode,
  { name: string; count: number }[]
> = {
  gh: [
    { name: "Electronics Repair", count: 312 },
    { name: "Market Trading", count: 201 },
    { name: "Software Dev", count: 145 },
    { name: "Teaching", count: 98 },
    { name: "Construction", count: 91 },
  ],
  in: [
    { name: "Crop Farming", count: 287 },
    { name: "Construction Labour", count: 198 },
    { name: "Handicrafts", count: 134 },
    { name: "Street Vending", count: 112 },
    { name: "Mobile Repair", count: 89 },
  ],
};

type SkillsGapRow = {
  sector: string;
  growth: number;
  share: number;
  direction: "up" | "down" | "flat";
};

const SKILLS_GAP: Record<CountryCode, SkillsGapRow[]> = {
  gh: [
    { sector: "Technology", growth: 22.7, share: 17, direction: "down" },
    { sector: "ICT Repair", growth: 8.3, share: 37, direction: "flat" },
    { sector: "Retail", growth: 2.1, share: 24, direction: "up" },
  ],
  in: [
    { sector: "Digital Services", growth: 18.4, share: 12, direction: "down" },
    { sector: "Agriculture", growth: 3.2, share: 41, direction: "up" },
    { sector: "Construction", growth: 6.8, share: 22, direction: "flat" },
  ],
};

const AVG_WAGE: Record<CountryCode, string> = {
  gh: "₵1,240",
  in: "₹8,400",
};

function growthColor(g: number) {
  if (g > 10) return "text-green-400";
  if (g >= 5) return "text-yellow-400";
  return "text-red-400";
}

function DashboardPage() {
  const [activeCountry, setActiveCountry] = useState<CountryCode>("gh");
  const [profileCount, setProfileCount] = useState<number | null>(null);
  const [loadingCount, setLoadingCount] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoadingCount(true);
    (async () => {
      const { count, error } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true })
        .eq("country_code", activeCountry);
      if (cancelled) return;
      if (error) {
        console.error("Failed to fetch profile count", error);
        setProfileCount(0);
      } else {
        setProfileCount(count ?? 0);
      }
      setLoadingCount(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [activeCountry]);

  const occupations = useMemo(
    () => TOP_OCCUPATIONS[activeCountry],
    [activeCountry],
  );
  const skillsGap = useMemo(() => SKILLS_GAP[activeCountry], [activeCountry]);

  return (
    <div className="min-h-screen bg-[#030712] text-white pb-24">
      <div className="max-w-[480px] mx-auto px-5 py-6 space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <p className="text-orange-400 text-xs font-semibold tracking-widest">
              UNMAPPED
            </p>
            <h1 className="text-white text-2xl font-medium mt-1">
              Policy Dashboard
            </h1>
          </div>
          <button
            onClick={() =>
              setActiveCountry((c) => (c === "gh" ? "in" : "gh"))
            }
            className="bg-gray-900 border border-gray-700 rounded-full px-3 py-1.5 text-xs text-white hover:border-orange-500 transition-colors"
          >
            {activeCountry === "gh" ? "🌍 Ghana" : "🌍 India"}
          </button>
        </div>

        {/* Stat grid */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard
            value={
              loadingCount ? "…" : (profileCount ?? 0).toLocaleString()
            }
            label="Profiles created"
            valueClass="text-white"
          />
          <StatCard value="68%" label="Match rate" valueClass="text-green-400" />
          <StatCard
            value={AVG_WAGE[activeCountry]}
            label="Avg wage floor"
            valueClass="text-orange-400"
          />
          <StatCard value="12" label="ISCO codes mapped" valueClass="text-white" />
        </div>

        {/* Top occupations chart */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
          <p className="text-gray-500 text-xs uppercase tracking-wide mb-3">
            Top occupations
          </p>
          <div style={{ height: 180 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={occupations}
                layout="vertical"
                margin={{ top: 0, right: 12, bottom: 0, left: 0 }}
              >
                <XAxis
                  type="number"
                  hide
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  width={110}
                  tick={{ fill: "#9ca3af", fontSize: 11 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(249,115,22,0.08)" }}
                  contentStyle={{
                    backgroundColor: "#0b0f19",
                    border: "1px solid #374151",
                    borderRadius: 8,
                    color: "#fff",
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="count" fill="#f97316" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Skills gap table */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
          <p className="text-gray-500 text-xs uppercase tracking-wide mb-3">
            Skills gap — growth vs concentration
          </p>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 text-xs uppercase">
                <th className="text-left font-medium pb-2">Sector</th>
                <th className="text-right font-medium pb-2">Growth</th>
                <th className="text-right font-medium pb-2">Profile share</th>
              </tr>
            </thead>
            <tbody>
              {skillsGap.map((row) => (
                <tr key={row.sector} className="border-t border-gray-800">
                  <td className="py-2 text-gray-200">{row.sector}</td>
                  <td
                    className={`py-2 text-right font-medium ${growthColor(row.growth)}`}
                  >
                    +{row.growth}%
                  </td>
                  <td className="py-2 text-right font-medium text-red-400">
                    {row.share}%
                    {row.direction === "up" && " ↑"}
                    {row.direction === "down" && " ↓"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Data sources */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
          <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">
            Data sources
          </p>
          <ul className="text-gray-400 text-sm leading-loose">
            <li>ILO ILOSTAT 2022-2023</li>
            <li>Frey & Osborne Automation Scores (2013)</li>
            <li>ESCO Skills Taxonomy v1.1</li>
            <li>World Bank WDI 2023</li>
          </ul>
        </div>

        {/* Bottom nav */}
        <div className="flex justify-center gap-6 text-gray-500 text-sm pt-2">
          <Link to="/" className="hover:text-orange-400">
            Home
          </Link>
          <a href="/ussd" className="hover:text-orange-400">
            USSD
          </a>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  value,
  label,
  valueClass,
}: {
  value: string;
  label: string;
  valueClass?: string;
}) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-4">
      <p className={`text-2xl font-semibold ${valueClass ?? "text-white"}`}>
        {value}
      </p>
      <p className="text-gray-500 text-xs mt-1">{label}</p>
    </div>
  );
}
