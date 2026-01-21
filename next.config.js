/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone", // Wajib agar Dockerfile multi-stage berfungsi
  reactStrictMode: true,
};

module.exports = nextConfig;