import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "chow.fra1.digitaloceanspaces.com",
        port: "",
      },
    ],
  },
  eslint: {
    dirs: ["actions", "app", "components", "lib"],
  },
  serverExternalPackages: ["pino", "pino-pretty"],
};

export default nextConfig;
