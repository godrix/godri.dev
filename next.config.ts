import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/cataratas", destination: "/cataratas/index.html" },
      { source: "/cataratas/", destination: "/cataratas/index.html" },
      { source: "/cataratas-demo", destination: "/cataratas-demo/index.html" },
      { source: "/cataratas-demo/", destination: "/cataratas-demo/index.html" },
      { source: "/cataratas/privacidade", destination: "/cataratas/privacidade.html" },
      { source: "/seu-guarda/privacidade", destination: "/seu-guarda/privacidade.html" },
      { source: "/duelo/privacidade", destination: "/duelo/privacidade.html" },
    ];
  },
};

export default nextConfig;
