import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Lets other devices on the local network use the dev server (npm run dev).
  // Update the IP if this machine's network address changes.
  allowedDevOrigins: ["192.168.18.4"],

  // Destinations are named by country; keep old (possibly indexed) URLs working.
  async redirects() {
    return [
      { source: "/services/holiday-tours/baku", destination: "/services/holiday-tours/azerbaijan", permanent: true },
      { source: "/services/holiday-tours/bali", destination: "/services/holiday-tours/indonesia", permanent: true },
      // We are visa consultants, not an appointment provider.
      { source: "/services/visa-appointments", destination: "/services/visa-consultancy", permanent: true },
    ];
  },
};

export default nextConfig;
