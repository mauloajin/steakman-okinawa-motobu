export default function robots() {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://steakman-okinawa-motobu.vercel.app/sitemap.xml",
  };
}
