'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { saveSession } from "@/lib/auth"
import { IUser } from "@/types"
import { IceCreamCone } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await api.post('/auth/login', { email, password })
            const { token, user } = (res.data as any).data as { token: string, user: IUser }
            saveSession(token, user)
            showToast('Login berhasil', 'success')
            router.push(user.role === 'ADMIN' ? '/' : '/katalog')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="d-flex align-items-center justify-content-center vh-100 bg-light">
            <div className="card border-0 shadow-sm" style={{ width: 380 }}>
                <div className="card-body p-4">
                    <div className="text-center mb-4">
                        <IceCreamCone size={36} className="text-primary mb-2" />
                        <h5 className="fw-bold mb-0">Toko Es Krim</h5>
                        <p className="text-muted small">Silahkan login untuk melanjutkan</p>
                    </div>
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Password</label>
                            <input
                                type="password"
                                className="form-control"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                            {loading ? 'Memproses...' : 'Login'}
                        </button>
                    </form>
                    <p className="text-center small text-muted mt-3 mb-0">
                        Belum punya akun? <Link href="/register">Daftar di sini</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
