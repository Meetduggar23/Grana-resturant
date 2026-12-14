import "./globals.css";

export const metadata = {
  title: "Grana — Progressive Italian Dining | Kothrud, Pune",
  description:
    "Grana is a progressive Italian restaurant in Kothrud, Pune. Handmade pasta, risotto from the fire, desserts and cold beverages. Reserve a table.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
