import { LayoutDashboard, Users, IceCreamCone, Receipt, ShoppingBag, ClipboardList } from "lucide-react";

export const adminMenu = [
    { to: "/", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/pelanggan", icon: Users, label: "Pelanggan" },
    { to: "/produk", icon: IceCreamCone, label: "Produk" },
    { to: "/transaksi", icon: Receipt, label: "Transaksi" },
];

export const userMenu = [
    { to: "/katalog", icon: ShoppingBag, label: "Katalog" },
    { to: "/transaksi", icon: ClipboardList, label: "Pesanan Saya" },
];

export type IMenu = typeof adminMenu
