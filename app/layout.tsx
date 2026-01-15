import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "AgriAlerte",
  description: "Application d’alerte et de diagnostic agricole",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
