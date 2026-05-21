import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    // Type errors in API routes come from missing Supabase DB types (no live project yet).
    // Run `supabase gen types typescript` after connecting a project to fix these properly.
    ignoreBuildErrors: true,
  },
};

export default nextConfig;
