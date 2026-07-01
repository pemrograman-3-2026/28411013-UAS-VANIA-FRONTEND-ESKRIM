'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { getUser } from "@/lib/auth"
import { IPelanggan } from "@/types"
import { Pencil, Plus, Search, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function PelangganPage() {
    const router = useRouter()

    const [data, setData] = useState<IPelanggan[]>([])
    const [q, setQ] = useState('')
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        const user = getUser()
        if (user && user.role !== 'ADMIN') {
            router.replace('/katalog')
            return
        }
        getData()
    }, [])

    const getData = async (keyword?: string) => {
        setLoading(true)
        try {
            const res = await api.get('/pelanggan', { params: keyword ? { q: keyword } : {} })
            setData((res.data as any).data as IPelanggan[])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const onSearch = (e: React.FormEvent) => {
        e.preventDefault()
        getData(q)
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Yakin ingin menghapus pelanggan ini?')
        if (!isAgree) return

        try {
            const res = await api.delete(`/pelanggan/${id}`)
            showToast((res.data as any).message, 'success')
            getData(q)
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <h4 className="mb-0">Data Pelanggan</h4>
                <Link href={'/pelanggan/create'}>
                    <button type="button" className="btn btn-primary d-flex align-items-center gap-1">
                        <Plus size={16} /> Tambah Pelanggan
                    </button>
                </Link>
            </div>

            <form onSubmit={onSearch} className="d-flex gap-2 mb-3" style={{ maxWidth: 400 }}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Cari nama, email, atau telepon..."
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                />
                <button type="submit" className="btn btn-outline-secondary">
                    <Search size={16} />
                </button>
            </form>

            <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover mb-0 align-middle">
                        <thead>
                            <tr>
                                <td>Nama</td>
                                <td>Email</td>
                                <td>Telepon</td>
                                <td>Alamat</td>
                                <td>Aksi</td>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr><td colSpan={5} className="text-center text-muted py-4">Memuat data...</td></tr>
                            )}
                            {!loading && data.length === 0 && (
                                <tr><td colSpan={5} className="text-center text-muted py-4">Belum ada data pelanggan</td></tr>
                            )}
                            {data.map(d => (
                                <tr key={d.id}>
                                    <td>{d.nama}</td>
                                    <td>{d.email}</td>
                                    <td>{d.telepon}</td>
                                    <td>{d.alamat}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Link href={`/pelanggan/edit/${d.id}`}>
                                                <button type="button" className="btn btn-sm btn-warning d-flex align-items-center gap-1">
                                                    <Pencil size={14} /> Edit
                                                </button>
                                            </Link>
                                            <button onClick={() => deleteData(d.id)} type="button" className="btn btn-sm btn-danger d-flex align-items-center gap-1">
                                                <Trash2 size={14} /> Hapus
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
