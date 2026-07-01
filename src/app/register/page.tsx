'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { saveSession } from "@/lib/auth"
import { IUser } from "@/types"
import { IceCreamCone } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function RegisterPage() {
    const router = useRouter()
    const [nama, setNama] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [telepon, setTelepon] = useState('')
    const [alamat, setAlamat] = useState('')
    const [loading, setLoading] = useState(false)

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        try {
            const res = await api.post('/auth/register', { nama, email, password, telepon, alamat })
            const { token, user } = (res.data as any).data as { token: string, user: IUser }
            saveSession(token, user)
            showToast('Registrasi berhasil, selamat datang!', 'success')
            router.push('/katalog')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="d-flex align-items-center justify-content-center py-5 bg-light" style={{ minHeight: '100vh' }}>
            <div className="card border-0 shadow-sm" style={{ width: 420 }}>
                <div className="card-body p-4">
                    <div className="text-center mb-4">
                        <IceCreamCone size={36} className="text-primary mb-2" />
                        <h5 className="fw-bold mb-0">Daftar Akun</h5>
                        <p className="text-muted small">Buat akun untuk mulai belanja es krim</p>
                    </div>
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Lengkap</label>
                            <input type="text" className="form-control" value={nama} onChange={(e) => setNama(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Email</label>
                            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Password</label>
                            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Telepon</label>
                            <input type="text" className="form-control" value={telepon} onChange={(e) => setTelepon(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Alamat</label>
                            <textarea className="form-control" rows={2} value={alamat} onChange={(e) => setAlamat(e.target.value)} required />
                        </div>
                        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
                            {loading ? 'Memproses...' : 'Daftar'}
                        </button>
                    </form>
                    <p className="text-center small text-muted mt-3 mb-0">
                        Sudah punya akun? <Link href="/login">Login di sini</Link>
                    </p>
                </div>
            </div>
        </div>
    )
}
