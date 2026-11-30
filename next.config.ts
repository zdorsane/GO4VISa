import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // photos uploaded from the back-office live in Vercel Blob
  images: {
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  async redirects() {
    return [
      // www.go4visa.net is the official address (SITE_URL in src/lib/seo.ts): the Vercel address answers with a 301 to the same page there
      // (this exact host only, so preview deployments keep working)
      {
        source: "/:path*",
        has: [{ type: "host", value: "go4visa.vercel.app" }],
        destination: "https://www.go4visa.net/:path*",
        statusCode: 301,
      },
      // The old destination pages were replaced by the scholarship directory: keep shared links working.
      { source: "/:lang(en|fr|ar)/destinations/:slug*", destination: "/:lang/scholarships", permanent: true },
    ];
  },
  experimental: {
    // 404 for unmatched URLs, since the root layout lives under app/[lang]
    globalNotFound: true,
    // Optional: limit build workers on low-memory machines, e.g. NEXT_BUILD_CPUS=1 npm run build
    ...(process.env.NEXT_BUILD_CPUS ? { cpus: Number(process.env.NEXT_BUILD_CPUS) } : {}),
  },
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
