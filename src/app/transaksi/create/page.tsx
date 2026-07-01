'use client'
import { showToast } from "@/components/toast/Toast"
import { api } from "@/lib/axios"
import { getUser } from "@/lib/auth"
import { IPelanggan, IProduk } from "@/types"
import { Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface ICartItem {
    produkId: number
    jumlah: number
}

export default function CreateTransaksiPage() {

    const router = useRouter()
    const [pelangganList, setPelangganList] = useState<IPelanggan[]>([])
    const [produkList, setProdukList] = useState<IProduk[]>([])

    const [pelangganId, setPelangganId] = useState<number>(0)
    const [status, setStatus] = useState('selesai')
    const [cart, setCart] = useState<ICartItem[]>([])

    const [selectedProdukId, setSelectedProdukId] = useState<number>(0)
    const [selectedJumlah, setSelectedJumlah] = useState<number>(1)

    const loadRefs = async () => {
        try {
            const [resPelanggan, resProduk] = await Promise.all([
                api.get('/pelanggan'),
                api.get('/produk')
            ])
            setPelangganList((resPelanggan.data as any).data as IPelanggan[])
            setProdukList((resProduk.data as any).data as IProduk[])
        } catch (error) {
            console.log(error)
        }
    }

    useEffect(() => {
        const user = getUser()
        if (user && user.role !== 'ADMIN') {
            router.replace('/katalog')
            return
        }
        loadRefs()
    }, [])

    const getProduk = (id: number) => produkList.find(p => p.id === id)

    const addToCart = () => {
        if (!selectedProdukId) {
            showToast('Silahkan pilih produk terlebih dahulu', 'danger')
            return
        }
        if (selectedJumlah <= 0) {
            showToast('Jumlah harus lebih dari 0', 'danger')
            return
        }

        const produk = getProduk(selectedProdukId)
        if (!produk) return

        const existing = cart.find(c => c.produkId === selectedProdukId)
        const totalJumlah = (existing?.jumlah || 0) + selectedJumlah

        if (totalJumlah > produk.stok) {
            showToast(`Stok ${produk.nama} hanya tersisa ${produk.stok}`, 'danger')
            return
        }

        if (existing) {
            setCart(cart.map(c => c.produkId === selectedProdukId ? { ...c, jumlah: totalJumlah } : c))
        } else {
            setCart([...cart, { produkId: selectedProdukId, jumlah: selectedJumlah }])
        }

        setSelectedProdukId(0)
        setSelectedJumlah(1)
    }

    const removeFromCart = (produkId: number) => {
        setCart(cart.filter(c => c.produkId !== produkId))
    }

    const total = cart.reduce((sum, c) => {
        const produk = getProduk(c.produkId)
        return sum + (produk ? produk.harga * c.jumlah : 0)
    }, 0)

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value)
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!pelangganId) {
            showToast('Silahkan pilih pelanggan', 'danger')
            return
        }
        if (cart.length === 0) {
            showToast('Keranjang masih kosong, tambahkan minimal 1 produk', 'danger')
            return
        }

        try {
            const res = await api.post('/transaksi', {
                pelangganId,
                status,
                items: cart
            })
            showToast((res.data as any).message, 'success')
            router.push('/transaksi')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        }
    }

    return (
        <div>
            <h4 className="mb-4">Buat Transaksi</h4>

            <form onSubmit={onSubmit}>
                <div className="row g-3">
                    <div className="col-md-6">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-body">
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Pelanggan</label>
                                    <select
                                        className="form-select"
                                        value={pelangganId}
                                        onChange={(e) => setPelangganId(Number(e.target.value))}
                                    >
                                        <option value={0}>-- Pilih Pelanggan --</option>
                                        {pelangganList.map(p => (
                                            <option key={p.id} value={p.id}>{p.nama} ({p.telepon})</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Status</label>
                                    <select
                                        className="form-select"
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                    >
                                        <option value="pending">pending</option>
                                        <option value="selesai">selesai</option>
                                        <option value="dibatalkan">dibatalkan</option>
                                    </select>
                                </div>

                                <hr />

                                <label className="form-label small fw-semibold">Tambah Produk ke Keranjang</label>
                                <div className="row g-2 align-items-end">
                                    <div className="col-7">
                                        <select
                                            className="form-select"
                                            value={selectedProdukId}
                                            onChange={(e) => setSelectedProdukId(Number(e.target.value))}
                                        >
                                            <option value={0}>-- Pilih Produk --</option>
                                            {produkList.map(p => (
                                                <option key={p.id} value={p.id} disabled={p.stok === 0}>
                                                    {p.nama} - {p.rasa} (stok: {p.stok})
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div className="col-3">
                                        <input
                                            type="number"
                                            className="form-control"
                                            min={1}
                                            value={selectedJumlah}
                                            onChange={(e) => setSelectedJumlah(Number(e.target.value))}
                                        />
                                    </div>
                                    <div className="col-2">
                                        <button type="button" className="btn btn-outline-primary w-100" onClick={addToCart}>
                                            <Plus size={16} />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-6">
                        <div className="card border-0 shadow-sm h-100">
                            <div className="card-header bg-white fw-semibold">Keranjang</div>
                            <div className="table-responsive">
                                <table className="table table-hover mb-0 align-middle">
                                    <thead>
                                        <tr>
                                            <td>Produk</td>
                                            <td>Jumlah</td>
                                            <td>Subtotal</td>
                                            <td></td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cart.length === 0 && (
                                            <tr><td colSpan={4} className="text-center text-muted py-3">Keranjang kosong</td></tr>
                                        )}
                                        {cart.map(c => {
                                            const produk = getProduk(c.produkId)
                                            return (
                                                <tr key={c.produkId}>
                                                    <td>{produk?.nama}</td>
                                                    <td>{c.jumlah}</td>
                                                    <td>{formatRupiah((produk?.harga || 0) * c.jumlah)}</td>
                                                    <td>
                                                        <button
                                                            type="button"
                                                            className="btn btn-sm btn-danger"
                                                            onClick={() => removeFromCart(c.produkId)}
                                                        >
                                                            <Trash2 size={14} />
                                                        </button>
                                                    </td>
                                                </tr>
                                            )
                                        })}
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td colSpan={2} className="text-end fw-semibold">Total</td>
                                            <td colSpan={2} className="fw-bold">{formatRupiah(total)}</td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="d-flex gap-2 mt-3">
                    <button type="submit" className="btn btn-primary">Simpan Transaksi</button>
                    <Link href={'/transaksi'}>
                        <button type="button" className="btn btn-outline-secondary">Batal</button>
                    </Link>
                </div>
            </form>
        </div>
    )
}
