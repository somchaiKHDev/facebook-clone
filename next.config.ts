import type { NextConfig } from "next";
import withFlowbiteReact from "flowbite-react/plugin/nextjs";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "scontent.fbkk5-3.fna.fbcdn.net",
      "scontent.fbkk5-1.fna.fbcdn.net",
      "cdn3.iconfinder.com",
      "static.xx.fbcdn.net",
    ],
  },
};

export default withFlowbiteReact(nextConfig);
