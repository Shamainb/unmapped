import { createFileRoute, useNavigate, Link, useRouter } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Share2 } from "lucide-react";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { rememberDigitalId } from "@/components/BottomNav";

export const Route = createFileRoute("/profile/$digitalId")({
  component: ProfilePage,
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
  education_level: string | null;
  languages: string[] | null;
  informal_experience: string[] | null;
  competencies: string[] | null;
  isco_code: string | null;
  isco_title: string | null;
  esco_tags: string[] | null;
  trust_level: number | null;
  trust_label: string | null;
  automation_risk: string | null;
  frey_osborne_score: number | null;
};

function ProfilePage() {
  const { digitalId } = Route.useParams();
  const navigate = useNavigate();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [qrUrl, setQrUrl] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      setQrUrl(window.location.href);
    }
  }, []);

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

  async function handleShare() {
    const url = typeof window !== "undefined" ? window.location.href : "";
    const shareData = {
      title: "My UNMAPPED Digital Skills ID",
      text: `${profile?.full_name ?? ""} — ${profile?.digital_id ?? ""}`,
      url,
    };
    try {
      if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
        await navigator.share(shareData);
        return;
      }
    } catch {
      // user cancelled or share failed — fall through to clipboard
    }
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Copied!");
    } catch {
      toast.error("Could not copy link");
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-[#030712] text-white flex items-center justify-center p-6">
        <div className="max-w-[480px] w-full text-center">
          <div className="inline-block w-8 h-8 border-2 border-orange-500 border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-gray-400 text-sm">Loading profile...</p>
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

  const risk = profile.automation_risk ?? "";
  const riskColor =
    risk === "Low"
      ? "text-green-400"
      : risk === "Medium"
        ? "text-yellow-400"
        : risk === "High" || risk === "Very High"
          ? "text-red-400"
          : "text-gray-400";

  const ussdDigits = (profile.digital_id ?? "").match(/\d{4}/)?.[0] ?? "0000";

  return (
    <div className="min-h-screen bg-[#030712] text-white pb-24">
      <div className="max-w-[480px] mx-auto px-5 py-8">
        {/* Header */}
        <div className="mb-5">
          <p className="text-orange-400 text-xs font-semibold tracking-wider">UNMAPPED</p>
          <h1 className="text-white text-2xl font-medium mt-1">Digital Skills ID</h1>
          <p className="text-gray-500 text-sm mt-1">
            {profile.full_name} · {profile.age} · {profile.city}
          </p>
        </div>

        {/* ID Card */}
        <div className="bg-gray-900 border border-gray-700 rounded-2xl p-5 flex justify-between gap-4">
          <div className="flex-1 min-w-0">
            <p className="text-white text-xl font-medium truncate">{profile.full_name}</p>
            <p className="text-gray-400 text-sm">
              {profile.age} · {profile.city}
            </p>
            <p className="text-gray-500 text-xs uppercase tracking-wide mt-3">
              DIGITAL SKILLS ID
            </p>
            <p className="text-orange-400 font-mono text-xl font-semibold break-all">
              {profile.digital_id}
            </p>
            <div className="mt-3">
              <span className="inline-block border border-gray-600 text-gray-400 text-xs rounded-full px-3 py-1">
                ✓ {profile.trust_label ?? "Self-reported"}
              </span>
            </div>
          </div>
          <div className="shrink-0">
            {qrUrl && (
              <QRCodeSVG
                value={qrUrl}
                size={80}
                bgColor="transparent"
                fgColor="#f97316"
              />
            )}
          </div>
        </div>

        {/* ISCO Card */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 mt-3">
          <p className="text-gray-500 text-xs uppercase tracking-wide">
            MAPPED OCCUPATION (ISCO-08)
          </p>
          <p className="text-white font-medium text-base mt-1">{profile.isco_title}</p>
          <p className="text-gray-500 text-xs">Code: {profile.isco_code}</p>
          {profile.esco_tags && profile.esco_tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {profile.esco_tags.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-800 text-gray-300 text-xs px-2 py-1 rounded-full"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* AI Resilience Card */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 mt-3">
          <p className="text-gray-500 text-xs uppercase tracking-wide">
            AI RESILIENCE SCORE
          </p>
          <p className={`mt-1 font-medium ${riskColor}`}>
            Automation Risk: {profile.automation_risk}
          </p>
          <p className="text-gray-400 text-sm mt-1">
            Frey-Osborne score: {profile.frey_osborne_score}
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Source: Frey & Osborne (2013), calibrated for LMIC context
          </p>
        </div>

        {/* Education Card */}
        <div className="bg-gray-900 border border-gray-700 rounded-xl p-4 mt-3">
          <p className="text-gray-500 text-xs uppercase tracking-wide">EDUCATION</p>
          <p className="text-white mt-1">{profile.education_level}</p>
          <p className="text-gray-500 text-xs mt-2">
            Languages: {profile.languages?.join(", ") || "—"}
          </p>
        </div>

        {/* Buttons */}
        <div className="mt-5 space-y-3">
          <button
            onClick={() => navigate({ to: `/match/${digitalId}` })}
            className="w-full bg-orange-500 text-white font-bold py-4 rounded-xl text-base"
          >
            View Job Matches & Wage Data →
          </button>
          <button
            onClick={handleShare}
            className="w-full bg-gray-800 text-white font-medium py-4 rounded-xl text-base border border-gray-700 flex items-center justify-center gap-2"
          >
            <Share2 size={18} />
            Share my ID
          </button>
          <button
            onClick={() => navigate({ to: "/ussd" })}
            className="w-full bg-gray-800 text-gray-300 font-medium py-4 rounded-xl text-base border border-gray-700"
          >
            📱 USSD Access (*384*{ussdDigits}#)
          </button>
        </div>
      </div>
    </div>
  );
}
