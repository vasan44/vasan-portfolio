const path = require("path");

/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ["10.68.122.40"],
  devIndicators: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
};

module.exports = nextConfig;
