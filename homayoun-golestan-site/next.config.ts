import type { NextConfig } from "next";

const remotePatterns: Array<{ protocol: "http" | "https"; hostname: string; pathname: string }> = [];
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
if (supabaseUrl) {
  try {
    const parsed = new URL(supabaseUrl);
    remotePatterns.push({
      protocol: parsed.protocol.replace(":", "") as "http" | "https",
      hostname: parsed.hostname,
      pathname: "/storage/v1/object/public/artist-media/**",
    });
  } catch {
    // An invalid URL is reported by the Supabase client when the project is configured.
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  images: { remotePatterns },
};

export default nextConfig;
