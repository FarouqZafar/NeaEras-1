// Pages from the old site. Google and other sites still link to them,
// so each one sends visitors to the matching page on the new site.
const oldPages = [
  ["/index.html", "/"],
  ["/styles.html", "/"],
  ["/Blackstone.html", "/work/blackstone"],
  ["/blackstone.html", "/work/blackstone"],
  ["/ansari.html", "/work/ansari-group"],
  ["/pullokiska.html", "/work/pullokiska"],
  ["/wecontrol.html", "/work/wecontrol"],
  // Aerospace and Zenith have no page on the new site.
  ["/aerospace.html", "/work"],
  ["/zenith.html", "/work"],
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return oldPages.map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
