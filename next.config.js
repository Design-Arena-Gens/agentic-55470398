/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    serverActions: {
      allowedOrigins: [
        "https://agentic-55470398.vercel.app",
        "http://localhost:3000"
      ]
    }
  }
};

module.exports = nextConfig;
