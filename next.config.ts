import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: false,
  // Driver adapter libsql (Turso) punya native binding — jangan di-bundle,
  // biarin di-require langsung dari node_modules saat runtime.
  serverExternalPackages: ["@libsql/client", "@prisma/adapter-libsql"],
};

export default nextConfig;
