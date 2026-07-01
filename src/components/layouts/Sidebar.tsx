'use client'
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IMenu } from "./menu/main.menu";

export default function Sidebar(
    {
        isOpen,
        listMenu,
        collapsed,
        onClose
    }: {
        isOpen: boolean,
        listMenu: IMenu,
        collapsed: boolean,
        onClose: () => void
    }
) {
    const pathname = usePathname();

    return (
        <div
            className={`sidebar ${isOpen ? "open" : ""} ${collapsed ? "collapsed" : ""}`}
        >
            <div className="sidebar-brand">
                {!collapsed && <span className="brand-name">Toko Es Krim</span>}
                <button
                    className="btn d-md-none ms-auto"
                    style={{ color: "white" }}
                    onClick={onClose}
                >
                    ✕
                </button>
            </div>

            <nav className="mt-2">
                <ul className="nav flex-column">
                    {listMenu.map(({ to, icon: Icon, label }) => {
                        const isActive = to === "/" ? pathname === "/" : pathname.startsWith(to);
                        return (
                            <li className="nav-item" key={to}>
                                <Link
                                    href={to}
                                    className={`nav-link ${isActive ? "active" : ""}`}
                                    onClick={onClose}
                                    title={collapsed ? label : ""}
                                >
                                    <span className="nav-icon"><Icon size={18} /></span>
                                    {!collapsed && <span className="nav-label">{label}</span>}
                                </Link>
                            </li>
                        )
                    })}
                </ul>
            </nav>
        </div>
    );
}
