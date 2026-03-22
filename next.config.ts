import type { NextConfig } from "next";

const REPO_NAME =
  process.env.GITHUB_REPOSITORY?.split("/")[1] ?? "kilo-dashboard";
const isProductionBuild = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  basePath: isProductionBuild ? `/${REPO_NAME}` : "",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
