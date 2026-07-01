'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { getUser } from "@/lib/auth"
import { ITransaksi } from "@/types"
import { Eye, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function TransaksiPage() {

    const [data, setData] = useState<ITransaksi[]>([])
    const [loading, setLoading] = useState(true)
    const isAdmin = getUser()?.role === 'ADMIN'

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        setLoading(true)
        try {
            const res = await api.get('/transaksi')
            setData((res.data as any).data as ITransaksi[])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Yakin ingin menghapus transaksi ini? Stok produk akan dikembalikan.')
        if (!isAgree) return

        try {
            const res = await api.delete(`/transaksi/${id}`)
            showToast((res.data as any).message, 'success')
            getData()
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    const updateStatus = async (id: number, status: string) => {
        try {
            const res = await api.put(`/transaksi/${id}`, { status })
            showToast((res.data as any).message, 'success')
            getData()
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value)
    }

    const formatTanggal = (value: string) => {
        return new Date(value).toLocaleString('id-ID')
    }

    const statusBadge = (status: string) => {
        if (status === 'selesai') return 'text-bg-success'
        if (status === 'dibatalkan') return 'text-bg-danger'
        return 'text-bg-secondary'
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <h4 className="mb-0">{isAdmin ? 'Data Transaksi' : 'Pesanan Saya'}</h4>
                {isAdmin && (
                    <Link href={'/transaksi/create'}>
                        <button type="button" className="btn btn-primary d-flex align-items-center gap-1">
                            <Plus size={16} /> Buat Transaksi
                        </button>
                    </Link>
                )}
            </div>

            <div className="card border-0 shadow-sm">
                <div className="table-responsive">
                    <table className="table table-hover mb-0 align-middle">
                        <thead>
                            <tr>
                                <td>Kode</td>
                                <td>Pelanggan</td>
                                <td>Tanggal</td>
                                <td>Total</td>
                                <td>Status</td>
                                <td>Aksi</td>
                            </tr>
                        </thead>
                        <tbody>
                            {loading && (
                                <tr><td colSpan={6} className="text-center text-muted py-4">Memuat data...</td></tr>
                            )}
                            {!loading && data.length === 0 && (
                                <tr><td colSpan={6} className="text-center text-muted py-4">Belum ada data transaksi</td></tr>
                            )}
                            {data.map(d => (
                                <tr key={d.id}>
                                    <td>{d.kodeTransaksi}</td>
                                    <td>{d.pelanggan?.nama}</td>
                                    <td>{formatTanggal(d.tanggal)}</td>
                                    <td>{formatRupiah(d.totalHarga)}</td>
                                    <td>
                                        {isAdmin ? (
                                            <select
                                                className={`form-select form-select-sm badge ${statusBadge(d.status)}`}
                                                value={d.status}
                                                onChange={(e) => updateStatus(d.id, e.target.value)}
                                                style={{ width: 140 }}
                                            >
                                                <option value="pending">pending</option>
                                                <option value="selesai">selesai</option>
                                                <option value="dibatalkan">dibatalkan</option>
                                            </select>
                                        ) : (
                                            <span className={`badge ${statusBadge(d.status)}`}>{d.status}</span>
                                        )}
                                    </td>
                                    <td>
                                        <div className="d-flex gap-2">
                                            <Link href={`/transaksi/${d.id}`}>
                                                <button type="button" className="btn btn-sm btn-primary d-flex align-items-center gap-1">
                                                    <Eye size={14} /> Detail
                                                </button>
                                            </Link>
                                            {isAdmin && (
                                                <button onClick={() => deleteData(d.id)} type="button" className="btn btn-sm btn-danger d-flex align-items-center gap-1">
                                                    <Trash2 size={14} /> Hapus
                                                </button>
                                            )}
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
