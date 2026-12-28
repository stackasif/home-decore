export default function sitemap() {
  const baseUrl = "https://aureliahome.example.com";
  const routes = [
    "",
    "/shop",
    "/collections",
    "/about",
    "/contact",
    "/policies",
    "/cart",
    "/wishlist",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: route === "" ? 1 : 0.8,
  }));
}
