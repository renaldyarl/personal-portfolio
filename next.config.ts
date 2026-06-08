import type { NextConfig } from "next";
import createMDX from "@next/mdx";

const nextConfig: NextConfig = {
  // Izinkan halaman & komponen MDX (untuk blog) di samping tsx/ts.
  pageExtensions: ["ts", "tsx", "js", "jsx", "md", "mdx"],
  images: {
    // Sumber avatar GitHub untuk integrasi pinned repos / profil nanti.
    remotePatterns: [
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
      { protocol: "https", hostname: "raw.githubusercontent.com" },
    ],
  },
};

const withMDX = createMDX({
  // Tambahkan remark/rehype plugin di sini saat blog dibangun.
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withMDX(nextConfig);
