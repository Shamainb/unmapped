import { createFileRoute, useNavigate, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { supabase } from "@/integrations/supabase/client";
import { wages as ghanaWages, opportunities as ghanaOpportunities } from "@/data/ghanaData";
import type { WageData, Opportunity } from "@/data/ghanaData";
import { ghana, india } from "@/data/countryConfigs";
import { rememberDigitalId } from "@/components/BottomNav";

export const Route = createFileRoute("/match/$digitalId")({
  component: MatchPage,
  errorComponent: ({ error, reset }) => {
    const router = useRouter();
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
        <div className="max-w-[480px] w-full text-center">
          <p className="text-red-400 mb-4">Something went wrong: {error.message}</p>
          <button
            className="bg-orange-500 text-white font-bold py-3 px-6 rounded-xl"
            onClick={() => {
              router.invalidate();
              reset();
            }}
          >
            Retry
          </button>
        </div>
      </div>
    );
  },
  notFoundComponent: () => (
    <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
      <div className="max-w-[480px] w-full text-center">
        <p className="mb-4">Profile not found.</p>
        <Link to="/" className="text-orange-400 underline">
          Go Home
        </Link>
      </div>
    </div>
  ),
});

type Profile = {
  id: string;
  digital_id: string | null;
  full_name: string | null;
  age: number | null;
  city: string | null;
  country_code: string | null;
  isco_code: string | null;
  isco_title: string | null;
};

// Short labels for chart x-axis
const SHORT_SECTOR: Record<string, string> = {
  "ICT & Electronics Repair": "ICT Repair",
  "Retail & Market Trade": "Retail",
  "Technology & Software": "Tech",
  "Personal Services": "Personal",
};

function MatchPage() {
  const { digitalId } = Route.useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    async function fetchProfile() {
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("*")
        .eq("digital_id", digitalId)
        .maybeSingle();

      if (cancelled) return;

      if (error) {
        setError(error.message);
      } else if (!data) {
        setError("Profile not found");
      } else {
        setProfile(data as Profile);
        if (data.digital_id) rememberDigitalId(data.digital_id);
      }
      setLoading(false);
    }
    fetchProfile();
    return () => {
      cancelled = true;
    };
  }, [digitalId]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
        <div className="max-w-[480px] w-full text-center">
          <div className="inline-block w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-gray-400 text-sm">Loading opportunities...</p>
        </div>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
        <div className="max-w-[480px] w-full text-center">
          <p className="text-red-400 mb-4">{error ?? "Profile not found"}</p>
          <Link to="/" className="text-orange-400 underline">
            Go Home
          </Link>
        </div>
      </div>
    );
  }

  const countryCode = profile.country_code ?? "gh";
  const countryConfig = countryCode === "in" ? india : ghana;
  // Note: indiaData not yet available — fallback to ghanaData for both countries
  const wages: WageData[] = ghanaWages;
  const opportunities: Opportunity[] = ghanaOpportunities;

  const matchedWage =
    wages.find((w) => w.isco_code === profile.isco_code) ?? wages[0];
  const matchedOpportunities = opportunities.filter((o) =>
    profile.isco_code ? o.isco_codes.includes(profile.isco_code) : true,
  );
  const opportunitiesToShow =
    matchedOpportunities.length > 0 ? matchedOpportunities : opportunities;

  const chartData = wages.map((w) => ({
    sector: SHORT_SECTOR[w.sector] ?? w.sector,
    growth: w.employment_growth_pct,
  }));

  return (
    <div className="min-h-screen bg-[#030712] text-white pb-24">
      <div className="max-w-[480px] mx-auto px-5 py-8">
        {/* Header */}
        <div className="mb-5">
          <p className="text-orange-400 text-xs font-semibold tracking-wider">UNMAPPED</p>
          <h1 className="text-white text-2xl font-medium mt-1">Your Opportunities</h1>
          <p className="text-gray-500 text-sm mt-1">
            {profile.full_name} · {profile.city}
          </p>
        </div>

        {/* Econometric Signal 1 — Wage Data */}
        <div className="bg-gray-900 border border-orange-900 rounded-xl p-4">
          <p className="text-orange-400 text-xs font-semibold">
            📊 ECONOMETRIC SIGNAL 1 — WAGE DATA
          </p>
          <p className="text-gray-300 text-sm mt-2">
            Median monthly wage for {profile.isco_title} in {countryConfig.name}:
          </p>
          <div className="flex items-baseline gap-2 mt-1 flex-wrap">
            <p className="text-white text-3xl font-semibold">
              {countryConfig.currency_symbol}
              {matchedWage.median_monthly_wage_ghs.toLocaleString()}
            </p>
            <p className="text-gray-500 text-sm">
              (~${matchedWage.median_monthly_wage_usd}/month)
            </p>
          </div>
          <p className="text-gray-600 text-xs mt-2">
            Source: {countryConfig.wage_source} · Formality: {matchedWage.formality}
          </p>
        </div>

        {/* Econometric Signal 2 — Sector Growth */}
        <div className="bg-gray-900 border border-blue-900 rounded-xl p-4 mt-3">
          <p className="text-blue-400 text-xs font-semibold">
            📈 ECONOMETRIC SIGNAL 2 — SECTOR GROWTH
          </p>
          <p className="text-gray-300 text-sm mt-2">
            Employment growth in {matchedWage.sector}:
          </p>
          <p className="text-green-400 text-3xl font-semibold mt-1">
            +{matchedWage.employment_growth_pct}%
          </p>
          <p className="text-gray-400 text-sm mt-1">
            ({matchedWage.growth_period}) · Youth share: {matchedWage.youth_share_pct}%
          </p>
          <p className="text-gray-600 text-xs mt-2">Source: ILO ILOSTAT 2023</p>
        </div>

        {/* Sector Growth Chart */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 mt-3">
          <p className="text-gray-500 text-xs uppercase tracking-wide mb-2">
            SECTOR GROWTH COMPARISON (%)
          </p>
          <div style={{ width: "100%", height: 160 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid stroke="#1f2937" vertical={false} />
                <XAxis
                  dataKey="sector"
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                  axisLine={{ stroke: "#374151" }}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fill: "#9ca3af", fontSize: 10 }}
                  axisLine={{ stroke: "#374151" }}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: "rgba(249,115,22,0.1)" }}
                  contentStyle={{
                    backgroundColor: "#111827",
                    border: "1px solid #374151",
                    borderRadius: 8,
                    color: "#fff",
                    fontSize: 12,
                  }}
                  labelStyle={{ color: "#9ca3af" }}
                  formatter={(value: number) => [`${value}%`, "Growth"]}
                />
                <Bar dataKey="growth" fill="#f97316" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Opportunities */}
        <p className="text-gray-500 text-xs uppercase tracking-wide mt-4 mb-3">
          REALISTIC OPPORTUNITIES FOR YOUR PROFILE
        </p>

        <div className="space-y-3">
          {opportunitiesToShow.map((opp) => (
            <div
              key={opp.id}
              className="bg-gray-900 border border-gray-700 rounded-xl p-4"
            >
              <div className="flex justify-between items-start gap-2">
                <p className="text-white font-medium">{opp.title}</p>
                <span className="bg-gray-800 text-gray-400 text-xs px-2 py-1 rounded-full shrink-0">
                  {opp.type}
                </span>
              </div>
              <p className="text-gray-400 text-sm mt-1">{opp.description}</p>
              <p className="text-orange-400 font-medium text-sm mt-2">
                Wage floor: {countryConfig.currency_symbol}
                {opp.wage_floor_ghs.toLocaleString()}/month
              </p>
              <p className="text-gray-600 text-xs mt-1">{opp.training}</p>
            </div>
          ))}
        </div>

        {/* Back Button */}
        <button
          onClick={() => navigate({ to: "/profile/$digitalId", params: { digitalId } })}
          className="w-full mt-5 bg-transparent border border-gray-700 text-gray-300 font-medium py-3 rounded-xl text-sm"
        >
          ← Back to my ID
        </button>
      </div>
    </div>
  );
}
