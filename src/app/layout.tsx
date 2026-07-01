import type { Metadata } from "next";
import "./globals.css";
import 'bootstrap/dist/css/bootstrap.min.css'
import Toast from "@/components/toast/Toast";
import AppShell from "@/components/layouts/AppShell";

export const metadata: Metadata = {
  title: "Toko Es Krim - Admin",
  description: "Sistem manajemen penjualan es krim",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>
        <AppShell>{children}</AppShell>
        <Toast />
      </body>
    </html>
  );
}
