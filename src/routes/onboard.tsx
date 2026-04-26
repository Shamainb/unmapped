import { useMemo, useState } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";

import { supabase } from "@/integrations/supabase/client";
import { countryConfigs } from "@/data/countryConfigs";
import { mapToISCO, generateDigitalID } from "@/lib/helpers";
import { rememberDigitalId } from "@/components/BottomNav";
import { toast } from "sonner";

export const Route = createFileRoute("/onboard")({
  head: () => ({
    meta: [
      { title: "UNMAPPED — Build your Digital Skills Profile" },
      {
        name: "description",
        content:
          "Recognising untapped talent. Build your Digital Skills Profile and surface the value of your informal experience.",
      },
      { property: "og:title", content: "UNMAPPED — Build your Digital Skills Profile" },
      {
        property: "og:description",
        content: "Recognising untapped talent with a portable Digital Skills Profile.",
      },
    ],
  }),
  component: IntakePage,
});

type CountryKey = keyof typeof countryConfigs;

const COUNTRY_KEY_BY_CODE: Record<string, CountryKey> = {
  gh: "ghana",
  in: "india",
};

function IntakePage() {
  const navigate = useNavigate();

  const [country_code, setCountryCode] = useState<string>("gh");
  const [full_name, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [education_level, setEducationLevel] = useState("");
  const [informal_experience, setInformalExperience] = useState<string[]>([]);
  const [competencies, setCompetencies] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const activeConfig = useMemo(() => {
    const key = COUNTRY_KEY_BY_CODE[country_code] ?? "ghana";
    return countryConfigs[key];
  }, [country_code]);

  const cityPlaceholder = country_code === "in" ? "Delhi" : "Accra";

  const handleCountryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setCountryCode(e.target.value);
    setEducationLevel("");
    setInformalExperience([]);
  };

  const toggleSector = (sector: string) => {
    setInformalExperience((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector],
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    try {
      const isco = mapToISCO(informal_experience);
      const digital_id = generateDigitalID(country_code);

      const competenciesArr = competencies
        .split(",")
        .map((c) => c.trim())
        .filter(Boolean);

      const ageNum = age ? parseInt(age, 10) : null;

      const { error } = await supabase.from("profiles").insert({
        digital_id,
        full_name: full_name || null,
        age: ageNum,
        country_code,
        city: city || null,
        education_level: education_level || null,
        informal_experience,
        competencies: competenciesArr,
        isco_code: isco.isco_code,
        isco_title: isco.isco_title,
        esco_tags: isco.esco_tags,
        automation_risk: isco.automation_risk,
        frey_osborne_score: isco.frey_osborne_score,
      });

      if (error) throw error;

      rememberDigitalId(digital_id);
      navigate({ to: "/profile/$digitalId", params: { digitalId: digital_id } });
    } catch (err) {
      console.error(err);
      toast.error("Could not build your profile. Please try again.");
      setSubmitting(false);
    }
  };

  const inputClass =
    "w-full bg-gray-900 border border-gray-700 rounded-lg p-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-orange-500 transition-colors";
  const labelClass = "block text-gray-500 text-xs uppercase tracking-wide mb-2";

  return (
    <div className="min-h-screen px-5 py-8 pb-24" style={{ backgroundColor: "#030712" }}>
      <div className="mx-auto w-full max-w-[480px]">
        <header className="mb-8">
          <p className="text-orange-400 font-semibold text-sm tracking-wide">UNMAPPED</p>
          <h1 className="text-white text-xl font-medium mt-2">
            Build your Digital Skills Profile
          </h1>
          <p className="text-gray-500 text-xs mt-1">
            Powered by World Bank Youth Summit
          </p>
        </header>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className={labelClass}>Country context</label>
            <select
              value={country_code}
              onChange={handleCountryChange}
              className={inputClass}
            >
              <option value="gh">{countryConfigs.ghana.name}</option>
              <option value="in">{countryConfigs.india.name}</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              value={full_name}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Amara"
              className={inputClass}
              aria-label="Full name"
            />
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="22"
              min={0}
              className={inputClass}
              aria-label="Age"
            />
          </div>

          <input
            type="text"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder={cityPlaceholder}
            className={inputClass}
            aria-label="City"
          />

          <select
            value={education_level}
            onChange={(e) => setEducationLevel(e.target.value)}
            className={inputClass}
          >
            <option value="">Select education level</option>
            {activeConfig.education_levels.map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>

          <div>
            <label className={labelClass}>What work have you done?</label>
            <div className="grid grid-cols-2 gap-2">
              {activeConfig.informal_sectors.map((sector) => {
                const selected = informal_experience.includes(sector);
                return (
                  <button
                    key={sector}
                    type="button"
                    onClick={() => toggleSector(sector)}
                    className={
                      selected
                        ? "bg-orange-500 border border-orange-500 text-white rounded-lg p-2 text-xs text-left transition-colors"
                        : "bg-gray-900 border border-gray-700 text-gray-200 rounded-lg p-2 text-xs text-left hover:border-gray-500 transition-colors"
                    }
                  >
                    {sector}
                  </button>
                );
              })}
            </div>
          </div>

          <input
            type="text"
            value={competencies}
            onChange={(e) => setCompetencies(e.target.value)}
            placeholder="customer service, stock management, English"
            className={inputClass}
            aria-label="Competencies"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-orange-500 hover:bg-orange-600 disabled:opacity-70 text-white font-bold py-4 rounded-xl text-lg transition-colors flex items-center justify-center gap-2"
          >
            {submitting ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Building your profile...
              </>
            ) : (
              <>Build My Skills Profile →</>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
