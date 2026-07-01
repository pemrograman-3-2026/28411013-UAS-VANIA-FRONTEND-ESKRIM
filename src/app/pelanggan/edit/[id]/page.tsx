'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function EditPelangganPage() {

    const { id } = useParams()
    const router = useRouter()

    const [nama, setNama] = useState('')
    const [email, setEmail] = useState('')
    const [telepon, setTelepon] = useState('')
    const [alamat, setAlamat] = useState('')
    const [loading, setLoading] = useState(true)

    const getData = async () => {
        try {
            const res = await api.get(`/pelanggan/${id}`)
            const d = (res.data as any).data
            setNama(d.nama)
            setEmail(d.email)
            setTelepon(d.telepon)
            setAlamat(d.alamat)
        } catch (error) {
            console.log(error)
            showToast('Gagal memuat data pelanggan', 'danger')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [id])

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            const res = await api.put(`/pelanggan/${id}`, {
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

    if (loading) {
        return <p className="text-muted">Memuat data...</p>
    }

    return (
        <div>
            <h4 className="mb-4">Edit Pelanggan</h4>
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
                                    <button type="submit" className="btn btn-primary">Update</button>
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
