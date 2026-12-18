import type { Metadata } from "next";
import { Sidebar } from "@/components/Sidebar";
import { Topbar } from "@/components/Topbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Сімейний бюджет — фінанси родини",
  description: "Сімейний бюджет із плануванням витрат, категоріями та спільними фінансовими цілями.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body>
    <main className="app-shell">
      <Sidebar />
      <section className="main-column">
        <Topbar />
        {children}
      </section>
    </main>
  </body></html>;
}

