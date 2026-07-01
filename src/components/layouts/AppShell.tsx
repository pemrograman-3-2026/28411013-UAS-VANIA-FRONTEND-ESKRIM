'use client'
import { adminMenu, userMenu } from "@/components/layouts/menu/main.menu";
import Navbar from "@/components/layouts/Navbar";
import Sidebar from "@/components/layouts/Sidebar";
import { getUser } from "@/lib/auth";
import { IUser } from "@/types";
import { usePathname, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";

const PUBLIC_ROUTES = ["/login", "/register"];

export default function AppShell({
  children
}: Readonly<{
  children: React.ReactNode
}>) {
  const pathname = usePathname();
  const router = useRouter();
  const isPublic = PUBLIC_ROUTES.includes(pathname);

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState<IUser | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const currentUser = getUser();
    setUser(currentUser);

    if (!isPublic && !currentUser) {
      router.replace("/login");
      return;
    }

    // Admin diarahkan ke dashboard, user biasa diarahkan ke katalog
    if (isPublic && currentUser) {
      router.replace(currentUser.role === "ADMIN" ? "/" : "/katalog");
      return;
    }

    setChecked(true);
  }, [pathname]);

  if (isPublic) {
    return <>{children}</>;
  }

  if (!checked || !user) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <span className="text-muted">Memuat...</span>
      </div>
    );
  }

  const listMenu = user.role === "ADMIN" ? adminMenu : userMenu;

  return (
    <div className="d-flex">
      <div
        className={`sidebar-backdrop ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      <Sidebar
        isOpen={sidebarOpen}
        listMenu={listMenu}
        collapsed={collapsed}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-grow-1 d-flex flex-column main-content">
        <Navbar
          user={user}
          onToggleSidebar={() => setSidebarOpen((prev) => !prev)}
          onToggleCollapse={() => setCollapsed((prev) => !prev)}
        />

        <main className="p-4 flex-grow-1 bg-light">
          {children}
        </main>
      </div>
    </div>
  )
}
