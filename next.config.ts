import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Every page is static; the only server code is netlify/functions/chat.mts.
  output: "export",
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
