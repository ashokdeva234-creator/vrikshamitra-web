
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VRIKSHAMITRA | Give Trees a Second Life",
  description:
    "India's Tree Relocation and Conservation Network. Connect trees with safe relocation opportunities and help protect our green future.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
