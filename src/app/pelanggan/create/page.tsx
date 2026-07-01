'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

export default function CreatePelangganPage() {

    const [nama, setNama] = useState('')
    const [email, setEmail] = useState('')
    const [telepon, setTelepon] = useState('')
    const [alamat, setAlamat] = useState('')
    const router = useRouter()

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await api.post('/pelanggan', {
                nama,
                email,
                telepon,
                alamat
            })
            showToast((res.data as any).message, 'success')
            router.push('/pelanggan')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    return (
        <div>
            <h4 className="mb-4">Tambah Pelanggan</h4>
            <div className="row">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <form onSubmit={onSubmit}>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Nama</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={nama}
                                        onChange={(e) => setNama(e.target.value)}
                                        required
                                    />
                                </div>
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
                                    <label className="form-label small fw-semibold">Telepon</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={telepon}
                                        onChange={(e) => setTelepon(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Alamat</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={alamat}
                                        onChange={(e) => setAlamat(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-primary">Simpan</button>
                                    <Link href={'/pelanggan'}>
                                        <button type="button" className="btn btn-outline-secondary">Batal</button>
                                    </Link>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
