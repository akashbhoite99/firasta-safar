import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    serverActions: {
      // The enquiry form posts to a Server Action, which Next.js only accepts when the browser's Origin
      // matches the host the server sees. Render forwards the public host, so this is a safety net for
      // both addresses of the site (e.g. a page opened on the bare domain before it redirects).
      allowedOrigins: ["firastasafar.com", "www.firastasafar.com"],
    },
  },
  async redirects() {
    return [
      // www is the main address: send the bare domain there, keeping the path. This only takes effect once
      // firastasafar.com's DNS points at Render (today it still points at the old WordPress host).
      {
        source: "/:path*",
        has: [{ type: "host", value: "firastasafar.com" }],
        destination: "https://www.firastasafar.com/:path*",
        permanent: true,
      },
      // The About Us page moved from /about to /about-us; keep old links and search results working.
      { source: "/about", destination: "/about-us", permanent: true },
    ];
  },
  images: {
    // Sample photography is served from Unsplash until property images move to Supabase Storage.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/photo-**",
      },
    ],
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
