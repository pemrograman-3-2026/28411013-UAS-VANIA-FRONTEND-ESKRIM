'use client'
import { showToast } from "@/components/toast/Toast"
import { api, baseURL } from "@/lib/axios"
import { IProduk } from "@/types"
import { IceCreamCone, Search, ShoppingCart } from "lucide-react"
import { useEffect, useState } from "react"

export default function KatalogPage() {
    const [data, setData] = useState<IProduk[]>([])
    const [q, setQ] = useState('')
    const [loading, setLoading] = useState(true)

    const [buyTarget, setBuyTarget] = useState<IProduk | null>(null)
    const [jumlah, setJumlah] = useState(1)
    const [buying, setBuying] = useState(false)

    useEffect(() => {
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

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value)
    }

    const openBuy = (produk: IProduk) => {
        setBuyTarget(produk)
        setJumlah(1)
    }

    const closeBuy = () => {
        setBuyTarget(null)
    }

    const confirmBuy = async () => {
        if (!buyTarget) return
        if (jumlah <= 0) {
            showToast('Jumlah harus lebih dari 0', 'danger')
            return
        }
        if (jumlah > buyTarget.stok) {
            showToast(`Stok tinggal ${buyTarget.stok}`, 'danger')
            return
        }

        setBuying(true)
        try {
            const res = await api.post('/transaksi', {
                items: [{ produkId: buyTarget.id, jumlah }],
                status: 'selesai'
            })
            showToast((res.data as any).message || 'Pembelian berhasil', 'success')
            closeBuy()
            getData(q)
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        } finally {
            setBuying(false)
        }
    }

    return (
        <div>
            <h4 className="mb-3">Katalog Produk</h4>

            <form onSubmit={onSearch} className="d-flex gap-2 mb-4" style={{ maxWidth: 400 }}>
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

            {loading && <p className="text-muted">Memuat produk...</p>}
            {!loading && data.length === 0 && <p className="text-muted">Produk tidak ditemukan</p>}

            <div className="row g-3">
                {data.map(p => (
                    <div className="col-md-4 col-sm-6" key={p.id}>
                        <div className="card border-0 shadow-sm h-100">
                            <div
                                className="d-flex align-items-center justify-content-center bg-light"
                                style={{ height: 180, overflow: 'hidden' }}
                            >
                                {p.gambar ? (
                                    <img
                                        src={`${baseURL}${p.gambar}`}
                                        alt={p.nama}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                ) : (
                                    <IceCreamCone size={48} className="text-muted" />
                                )}
                            </div>
                            <div className="card-body d-flex flex-column">
                                <h6 className="fw-bold mb-1">{p.nama}</h6>
                                <div className="text-muted small mb-2">Rasa: {p.rasa}</div>
                                <p className="small text-muted flex-grow-1">{p.deskripsi}</p>
                                <div className="d-flex justify-content-between align-items-center mb-2">
                                    <span className="fw-bold text-primary">{formatRupiah(p.harga)}</span>
                                    <span className={`badge ${p.stok <= 5 ? 'text-bg-danger' : 'text-bg-success'}`}>
                                        Stok: {p.stok}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    className="btn btn-primary d-flex align-items-center justify-content-center gap-1"
                                    disabled={p.stok === 0}
                                    onClick={() => openBuy(p)}
                                >
                                    <ShoppingCart size={16} /> {p.stok === 0 ? 'Stok Habis' : 'Beli'}
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {buyTarget && (
                <div
                    className="position-fixed top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center"
                    style={{ background: 'rgba(0,0,0,0.5)', zIndex: 1050 }}
                    onClick={closeBuy}
                >
                    <div
                        className="card border-0 shadow-lg"
                        style={{ width: 360 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="card-body p-4">
                            <h6 className="fw-bold mb-3">Beli {buyTarget.nama}</h6>
                            <p className="text-muted small mb-3">
                                Harga satuan: {formatRupiah(buyTarget.harga)} &middot; Stok tersedia: {buyTarget.stok}
                            </p>
                            <div className="mb-3">
                                <label className="form-label small fw-semibold">Jumlah</label>
                                <input
                                    type="number"
                                    className="form-control"
                                    min={1}
                                    max={buyTarget.stok}
                                    value={jumlah}
                                    onChange={(e) => setJumlah(Number(e.target.value))}
                                />
                            </div>
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <span className="text-muted small">Total</span>
                                <span className="fw-bold">{formatRupiah(buyTarget.harga * jumlah)}</span>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="button" className="btn btn-primary flex-grow-1" onClick={confirmBuy} disabled={buying}>
                                    {buying ? 'Memproses...' : 'Konfirmasi Beli'}
                                </button>
                                <button type="button" className="btn btn-outline-secondary" onClick={closeBuy}>
                                    Batal
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
