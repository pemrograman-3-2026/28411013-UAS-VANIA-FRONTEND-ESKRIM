'use client'
import { api } from "@/lib/axios"
import { getUser } from "@/lib/auth"
import { IDashboardSummary } from "@/types"
import { Users, IceCreamCone, Receipt, Wallet } from "lucide-react"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function DashboardPage() {
    const router = useRouter()
    const [summary, setSummary] = useState<IDashboardSummary | null>(null)
    const [loading, setLoading] = useState(true)

    const getData = async () => {
        setLoading(true)
        try {
            const res = await api.get('/dashboard')
            setSummary((res.data as any).data as IDashboardSummary)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        const user = getUser()
        if (user && user.role !== 'ADMIN') {
            router.replace('/katalog')
            return
        }
        getData()
    }, [])

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value)
    }

    if (loading) {
        return <p className="text-muted">Memuat data dashboard...</p>
    }

    if (!summary) {
        return <p className="text-danger">Gagal memuat data dashboard.</p>
    }

    return (
        <div>
            <h4 className="mb-4">Dashboard</h4>

            <div className="row g-3 mb-4">
                <div className="col-md-3 col-sm-6">
                    <div className="card stat-card border-0 shadow-sm h-100">
                        <div className="card-body d-flex align-items-center gap-3">
                            <div className="bg-primary bg-opacity-10 p-3 rounded">
                                <Users className="text-primary" />
                            </div>
                            <div>
                                <div className="text-muted small">Total Pelanggan</div>
                                <div className="fs-4 fw-bold">{summary.totalPelanggan}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6">
                    <div className="card stat-card border-0 shadow-sm h-100">
                        <div className="card-body d-flex align-items-center gap-3">
                            <div className="bg-success bg-opacity-10 p-3 rounded">
                                <IceCreamCone className="text-success" />
                            </div>
                            <div>
                                <div className="text-muted small">Total Produk</div>
                                <div className="fs-4 fw-bold">{summary.totalProduk}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6">
                    <div className="card stat-card border-0 shadow-sm h-100">
                        <div className="card-body d-flex align-items-center gap-3">
                            <div className="bg-warning bg-opacity-10 p-3 rounded">
                                <Receipt className="text-warning" />
                            </div>
                            <div>
                                <div className="text-muted small">Total Transaksi</div>
                                <div className="fs-4 fw-bold">{summary.totalTransaksi}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6">
                    <div className="card stat-card border-0 shadow-sm h-100">
                        <div className="card-body d-flex align-items-center gap-3">
                            <div className="bg-info bg-opacity-10 p-3 rounded">
                                <Wallet className="text-info" />
                            </div>
                            <div>
                                <div className="text-muted small">Total Pendapatan</div>
                                <div className="fs-6 fw-bold">{formatRupiah(summary.totalPendapatan)}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3">
                <div className="col-md-7">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white fw-semibold">Transaksi Terbaru</div>
                        <div className="table-responsive">
                            <table className="table table-hover mb-0 align-middle">
                                <thead>
                                    <tr>
                                        <td>Kode</td>
                                        <td>Pelanggan</td>
                                        <td>Total</td>
                                        <td>Status</td>
                                    </tr>
                                </thead>
                                <tbody>
                                    {summary.transaksiTerbaru.length === 0 && (
                                        <tr><td colSpan={4} className="text-center text-muted py-3">Belum ada transaksi</td></tr>
                                    )}
                                    {summary.transaksiTerbaru.map(t => (
                                        <tr key={t.id}>
                                            <td>{t.kodeTransaksi}</td>
                                            <td>{t.pelanggan?.nama}</td>
                                            <td>{formatRupiah(t.totalHarga)}</td>
                                            <td><span className="badge text-bg-secondary">{t.status}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-md-5">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white fw-semibold">Stok Menipis (≤ 5)</div>
                        <div className="table-responsive">
                            <table className="table table-hover mb-0 align-middle">
                                <thead>
                                    <tr>
                                        <td>Produk</td>
                                        <td>Stok</td>
                                    </tr>
                                </thead>
                                <tbody>
                                    {summary.produkStokMenipis.length === 0 && (
                                        <tr><td colSpan={2} className="text-center text-muted py-3">Stok aman</td></tr>
                                    )}
                                    {summary.produkStokMenipis.map(p => (
                                        <tr key={p.id}>
                                            <td>{p.nama}</td>
                                            <td><span className="badge text-bg-danger">{p.stok}</span></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
