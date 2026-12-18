const FREE_TIER_SLEEP_HOSTS = [
  ".onrender.com",
  ".railway.app",
  ".herokuapp.com",
  ".fly.dev",
  ".glitch.me",
  ".koyeb.app",
];

export const COLD_START_NOTE = "May take ~30s to wake on free tier";

/**
 * Returns true when a URL points to a free-tier hosting provider whose
 * instances sleep after inactivity and experience cold-start delays.
 */
export function isFreeTierColdStartUrl(url?: string | null): boolean {
  if (!url) return false;

  try {
    const { hostname } = new URL(url);
    const lowerHost = hostname.toLowerCase();
    return FREE_TIER_SLEEP_HOSTS.some((suffix) => lowerHost.endsWith(suffix));
  } catch {
    return false;
  }
}
