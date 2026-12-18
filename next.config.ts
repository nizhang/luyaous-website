import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Short link to share with clients: luyaous.com/review → Google review form
      {
        source: "/review",
        destination: "https://g.page/r/CR5LBkomIZRIEAI/review",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
