/** @type {import('next').NextConfig} */
const nextConfig = {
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
  experimental: {
    serverComponentsExternalPackages: ["pino", "pino-pretty"],
    instrumentationHook: true,
  },
};

export default nextConfig;
