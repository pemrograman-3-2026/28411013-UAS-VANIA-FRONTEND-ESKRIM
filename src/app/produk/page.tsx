'use client'
import { showToast } from "@/components/toast/Toast"
import { api, baseURL } from "@/lib/axios"
import { getUser } from "@/lib/auth"
import { IProduk } from "@/types"
import { IceCreamCone, Pencil, Plus, Search, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function ProdukPage() {
    const router = useRouter()

    const [data, setData] = useState<IProduk[]>([])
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
            const res = await api.get('/produk', { params: keyword ? { q: keyword } : {} })
            setData((res.data as any).data as IProduk[])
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
        const isAgree = confirm('Yakin ingin menghapus produk ini?')
        if (!isAgree) return

        try {
            const res = await api.delete(`/produk/${id}`)
            showToast((res.data as any).message, 'success')
            getData(q)
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value)
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <h4 className="mb-0">Data Produk</h4>
                <Link href={'/produk/create'}>
                    <button type="button" className="btn btn-primary d-flex align-items-center gap-1">
                        <Plus size={16} /> Tambah Produk
                    </button>
                </Link>
            </div>

            <form onSubmit={onSearch} className="d-flex gap-2 mb-3" style={{ maxWidth: 400 }}>
                <input
                    type="text"
                    className="form-control"
                    placeholder="Cari nama atau rasa..."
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
                                <td>Gambar</td>
                                <td>Nama</td>
                                <td>Rasa</td>
                                <td>Harga</td>
                                <td>Stok</td>
                                <td>Deskripsi</td>
                                <td>Aksi</td>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr><td colSpan={7} className="text-center text-muted py-4">Memuat data...</td></tr>
                            )}
                            {!loading && data.length === 0 && (
                                <tr><td colSpan={7} className="text-center text-muted py-4">Belum ada data produk</td></tr>
                            )}
                            {data.map(d => (
                                <tr key={d.id}>
                                    <td>
                                        <div
                                            className="d-flex align-items-center justify-content-center bg-light rounded"
                                            style={{ width: 56, height: 56, overflow: 'hidden' }}
                                        >
                                            {d.gambar ? (
                                                <img
                                                    src={`${baseURL}${d.gambar}`}
                                                    alt={d.nama}
                                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                                />
                                            ) : (
                                                <IceCreamCone size={22} className="text-muted" />
                                            )}
                                        </div>
                                    </td>
                                    <td>{d.nama}</td>
                                    <td>{d.rasa}</td>
                                    <td>{formatRupiah(d.harga)}</td>
                                    <td>
                                        <span className={`badge ${d.stok <= 5 ? 'text-bg-danger' : 'text-bg-success'}`}>
                                            {d.stok}
                                        </span>
                                    </td>
                                    <td>{d.deskripsi}</td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Link href={`/produk/edit/${d.id}`}>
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
