'use client'
import { api } from "@/lib/axios"
import { ITransaksi } from "@/types"
import Link from "next/link"
import { useParams } from "next/navigation"
import { useEffect, useState } from "react"

export default function DetailTransaksiPage() {

    const { id } = useParams()
    const [data, setData] = useState<ITransaksi | null>(null)
    const [loading, setLoading] = useState(true)

    const getData = async () => {
        setLoading(true)
        try {
            const res = await api.get(`/transaksi/${id}`)
            setData((res.data as any).data as ITransaksi)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [id])

    const formatRupiah = (value: number) => {
        return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(value)
    }

    const formatTanggal = (value: string) => {
        return new Date(value).toLocaleString('id-ID')
    }

    if (loading) {
        return <p className="text-muted">Memuat data...</p>
    }

    if (!data) {
        return <p className="text-danger">Transaksi tidak ditemukan.</p>
    }

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-2">
                <h4 className="mb-0">Detail Transaksi</h4>
                <Link href={'/transaksi'}>
                    <button type="button" className="btn btn-outline-secondary">Kembali</button>
                </Link>
            </div>

            <div className="row g-3">
                <div className="col-md-5">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <h6 className="fw-semibold mb-3">Informasi Transaksi</h6>
                            <table className="table table-borderless mb-0">
                                <tbody>
                                    <tr>
                                        <td className="text-muted" style={{ width: 140 }}>Kode</td>
                                        <td>{data.kodeTransaksi}</td>
                                    </tr>
                                    <tr>
                                        <td className="text-muted">Tanggal</td>
                                        <td>{formatTanggal(data.tanggal)}</td>
                                    </tr>
                                    <tr>
                                        <td className="text-muted">Status</td>
                                        <td><span className="badge text-bg-secondary">{data.status}</span></td>
                                    </tr>
                                    <tr>
                                        <td className="text-muted">Total</td>
                                        <td className="fw-bold">{formatRupiah(data.totalHarga)}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-md-7">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-body">
                            <h6 className="fw-semibold mb-3">Data Pelanggan</h6>
                            <table className="table table-borderless mb-0">
                                <tbody>
                                    <tr>
                                        <td className="text-muted" style={{ width: 140 }}>Nama</td>
                                        <td>{data.pelanggan?.nama}</td>
                                    </tr>
                                    <tr>
                                        <td className="text-muted">Email</td>
                                        <td>{data.pelanggan?.email}</td>
                                    </tr>
                                    <tr>
                                        <td className="text-muted">Telepon</td>
                                        <td>{data.pelanggan?.telepon}</td>
                                    </tr>
                                    <tr>
                                        <td className="text-muted">Alamat</td>
                                        <td>{data.pelanggan?.alamat}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card border-0 shadow-sm mt-3">
                <div className="card-header bg-white fw-semibold">Item Transaksi</div>
                <div className="table-responsive">
                    <table className="table table-hover mb-0 align-middle">
                        <thead>
                            <tr>
                                <td>Produk</td>
                                <td>Rasa</td>
                                <td>Harga Satuan</td>
                                <td>Jumlah</td>
                                <td>Subtotal</td>
                            </tr>
                        </thead>
                        <tbody>
                            {data.transaksiitem.map(item => (
                                <tr key={item.id}>
                                    <td>{item.produk?.nama}</td>
                                    <td>{item.produk?.rasa}</td>
                                    <td>{formatRupiah(item.produk?.harga || 0)}</td>
                                    <td>{item.jumlah}</td>
                                    <td>{formatRupiah(item.subtotal)}</td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan={4} className="text-end fw-semibold">Total</td>
                                <td className="fw-bold">{formatRupiah(data.totalHarga)}</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>
        </div>
    )
}
