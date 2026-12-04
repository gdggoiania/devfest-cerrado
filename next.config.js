/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  reactStrictMode: true,
  trailingSlash: true,
  images: {
    loader: "custom",
    domains: ["firebasestorage.googleapis.com"],
    loaderFile: "./akamai-loader.js",
  },
};

module.exports = nextConfig;
