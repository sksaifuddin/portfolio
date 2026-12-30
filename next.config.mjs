/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Served at shaiksaifuddin.com/work by a rewrite in the personal-website repo.
  basePath: "/work",
  async redirects() {
    // Keeps the old *.vercel.app address working.
    return [{ source: "/", destination: "/work", basePath: false, permanent: false }];
  },
};

export default nextConfig;
