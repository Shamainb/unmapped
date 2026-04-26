import { Link, useLocation } from "@tanstack/react-router";
import { Home, IdCard, Briefcase, BarChart3 } from "lucide-react";
import { useEffect, useState } from "react";

const LAST_ID_KEY = "unmapped:lastDigitalId";

export function rememberDigitalId(id: string) {
  if (typeof window === "undefined" || !id) return;
  try {
    localStorage.setItem(LAST_ID_KEY, id);
  } catch {
    // ignore
  }
}

export function BottomNav() {
  const location = useLocation();
  const pathname = location.pathname;
  const [lastId, setLastId] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      setLastId(localStorage.getItem(LAST_ID_KEY));
    } catch {
      setLastId(null);
    }
    // refresh whenever the route changes (e.g. after visiting a new profile)
  }, [pathname]);

  // Hide on /ussd
  if (pathname.startsWith("/ussd")) return null;

  const isHome = pathname === "/";
  const isProfile = pathname.startsWith("/profile");
  const isMatch = pathname.startsWith("/match");
  const isDashboard = pathname.startsWith("/dashboard");

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-40 bg-gray-900 border-t border-gray-800"
      style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
    >
      <div className="max-w-[480px] mx-auto grid grid-cols-4">
        <NavItem to="/" active={isHome} label="Home" icon={<Home size={20} />} />
        {lastId ? (
          <NavLinkItem
            to="/profile/$digitalId"
            params={{ digitalId: lastId }}
            active={isProfile}
            label="My ID"
            icon={<IdCard size={20} />}
          />
        ) : (
          <NavItemDisabled label="My ID" icon={<IdCard size={20} />} />
        )}
        {lastId ? (
          <NavLinkItem
            to="/match/$digitalId"
            params={{ digitalId: lastId }}
            active={isMatch}
            label="Matches"
            icon={<Briefcase size={20} />}
          />
        ) : (
          <NavItemDisabled label="Matches" icon={<Briefcase size={20} />} />
        )}
        <NavItem
          to="/dashboard"
          active={isDashboard}
          label="Dashboard"
          icon={<BarChart3 size={20} />}
        />
      </div>
    </nav>
  );
}

function NavItem({
  to,
  active,
  label,
  icon,
}: {
  to: "/" | "/dashboard";
  active: boolean;
  label: string;
  icon: React.ReactNode;
}) {
  const color = active ? "text-orange-400" : "text-gray-600";
  return (
    <Link
      to={to}
      className={`flex flex-col items-center justify-center py-2 gap-1 ${color}`}
    >
      {icon}
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </Link>
  );
}

function NavLinkItem({
  to,
  params,
  active,
  label,
  icon,
}: {
  to: "/profile/$digitalId" | "/match/$digitalId";
  params: { digitalId: string };
  active: boolean;
  label: string;
  icon: React.ReactNode;
}) {
  const color = active ? "text-orange-400" : "text-gray-600";
  return (
    <Link
      to={to}
      params={params}
      className={`flex flex-col items-center justify-center py-2 gap-1 ${color}`}
    >
      {icon}
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </Link>
  );
}

function NavItemDisabled({
  label,
  icon,
}: {
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-2 gap-1 text-gray-700 opacity-50">
      {icon}
      <span className="text-[10px] font-medium tracking-wide">{label}</span>
    </div>
  );
}
