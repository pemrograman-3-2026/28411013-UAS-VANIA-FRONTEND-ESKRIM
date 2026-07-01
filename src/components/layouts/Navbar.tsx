'use client'
import { logout } from "@/lib/auth"
import { IUser } from "@/types"
import { LogOut } from "lucide-react"

export default function Navbar(
  {
    user,
    onToggleSidebar,
    onToggleCollapse
  }: {
    user: IUser,
    onToggleSidebar: () => void,
    onToggleCollapse: () => void,
  }
) {
  return (
    <nav className="navbar navbar-light bg-white border-bottom px-3">
      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-sm btn-outline-secondary d-md-none"
          onClick={onToggleSidebar}
        >
          ☰
        </button>
        <button
          className="btn btn-sm btn-outline-secondary d-none d-md-inline-flex"
          onClick={onToggleCollapse}
        >
          ☰
        </button>
        <span className="text-muted small fw-semibold">Dashboard Toko Es Krim</span>
      </div>

      <div className="d-flex align-items-center gap-3">
        <div className="text-end d-none d-sm-block">
          <div className="small fw-semibold">{user.nama}</div>
          <div className="text-muted" style={{ fontSize: 11 }}>
            <span className={`badge ${user.role === 'ADMIN' ? 'text-bg-primary' : 'text-bg-secondary'}`}>
              {user.role}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="btn btn-sm btn-outline-danger d-flex align-items-center gap-1"
          onClick={logout}
        >
          <LogOut size={14} /> Keluar
        </button>
      </div>
    </nav>
  );
}
