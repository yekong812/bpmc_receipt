const config = {
  distDir: process.env.NEXT_DIST_DIR || ".next",
  experimental: {
    proxyTimeout: 300_000,
    middlewareClientMaxBodySize: "64mb",
  },
  async rewrites() {
    return [
      {
        source: "/api/:path*",
        destination: `${process.env.API_BASE_URL || "http://127.0.0.1:8000"}/api/:path*`,
      },
    ];
  },
};
export default config;
