import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Сімейний бюджет — фінанси родини",
  description: "Сімейний бюджет із плануванням витрат, категоріями та спільними фінансовими цілями.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body>{children}</body></html>;
}

