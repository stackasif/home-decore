export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/account", "/checkout"],
    },
    sitemap: "https://aureliahome.example.com/sitemap.xml",
  };
}
