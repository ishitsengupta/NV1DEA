export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/admin/", "/employee/", "/hr/"],
      },
    ],
    sitemap: "https://nv1dea.vercel.app/sitemap.xml",
  };
}