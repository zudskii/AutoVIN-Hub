

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: false,
  images: {
    domains: ['vin-history.s3.us-west-2.amazonaws.com', 'cs.copart.com','anvis.iaai.com','vis.iaai.com'],
  },
  webpack(webpackConfig) {
    return {
      ...webpackConfig,
      optimization: {
        minimize: false,
      }
    };
  }
};

export default nextConfig;
