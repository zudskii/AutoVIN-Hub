import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    unoptimized: true,
    domains: ["res.cloudinary.com",
      "vinhistory.s3.us-west-2.amazonaws.com",
      "vinhistory.s3.amazonaws.com",
      "via.placeholder.com",
      'cs.copart.com', 'anvis.iaai.com', 'vis.iaai.com'
    ],
  },
};

export default nextConfig;
