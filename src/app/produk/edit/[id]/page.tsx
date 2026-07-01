'use client'
import { showToast } from "@/components/toast/Toast"
import { api, baseURL } from "@/lib/axios"
import { ImageUp } from "lucide-react"
import Link from "next/link"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function EditProdukPage() {

    const { id } = useParams()
    const router = useRouter()

    const [nama, setNama] = useState('')
    const [rasa, setRasa] = useState('')
    const [harga, setHarga] = useState<number>(0)
    const [stok, setStok] = useState<number>(0)
    const [deskripsi, setDeskripsi] = useState('')
    const [gambar, setGambar] = useState<File | null>(null)
    const [preview, setPreview] = useState<string | null>(null)
    const [loading, setLoading] = useState(true)
    const [saving, setSaving] = useState(false)

    const getData = async () => {
        try {
            const res = await api.get(`/produk/${id}`)
            const d = (res.data as any).data
            setNama(d.nama)
            setRasa(d.rasa)
            setHarga(d.harga)
            setStok(d.stok)
            setDeskripsi(d.deskripsi)
            setPreview(d.gambar ? `${baseURL}${d.gambar}` : null)
        } catch (error) {
            console.log(error)
            showToast('Gagal memuat data produk', 'danger')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        getData()
    }, [id])

    const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] || null
        setGambar(file)
        if (file) setPreview(URL.createObjectURL(file))
    }

    const onSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setSaving(true)
        try {
            const formData = new FormData()
            formData.append('nama', nama)
            formData.append('rasa', rasa)
            formData.append('harga', String(harga))
            formData.append('stok', String(stok))
            formData.append('deskripsi', deskripsi)
            if (gambar) formData.append('gambar', gambar)

            const res = await api.put(`/produk/${id}`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            })
            showToast((res.data as any).message, 'success')
            router.push('/produk')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Terjadi kesalahan', 'danger')
        } finally {
            setSaving(false)
        }
    }

    if (loading) {
        return <p className="text-muted">Memuat data...</p>
    }

    return (
        <div>
            <h4 className="mb-4">Edit Produk</h4>
            <div className="row">
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <form onSubmit={onSubmit}>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Gambar Produk</label>
                                    <div className="d-flex align-items-center gap-3">
                                        <div
                                            className="d-flex align-items-center justify-content-center bg-light rounded border"
                                            style={{ width: 90, height: 90, overflow: 'hidden' }}
                                        >
                                            {preview ? (
                                                <img src={preview} alt="preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                                            ) : (
                                                <ImageUp className="text-muted" size={28} />
                                            )}
                                        </div>
                                        <input
                                            type="file"
                                            accept="image/*"
                                            className="form-control"
                                            onChange={onFileChange}
                                        />
                                    </div>
                                    <div className="form-text">Kosongkan kalau tidak ingin mengganti gambar</div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Nama Produk</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={nama}
                                        onChange={(e) => setNama(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Rasa</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        value={rasa}
                                        onChange={(e) => setRasa(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="row">
                                    <div className="col-6 mb-3">
                                        <label className="form-label small fw-semibold">Harga</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            min={0}
                                            value={harga}
                                            onChange={(e) => setHarga(Number(e.target.value))}
                                            required
                                        />
                                    </div>
                                    <div className="col-6 mb-3">
                                        <label className="form-label small fw-semibold">Stok</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            min={0}
                                            value={stok}
                                            onChange={(e) => setStok(Number(e.target.value))}
                                            required
                                        />
                                    </div>
                                </div>
                                <div className="mb-3">
                                    <label className="form-label small fw-semibold">Deskripsi</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={deskripsi}
                                        onChange={(e) => setDeskripsi(e.target.value)}
                                        required
                                    />
                                </div>
                                <div className="d-flex gap-2">
                                    <button type="submit" className="btn btn-primary" disabled={saving}>
                                        {saving ? 'Menyimpan...' : 'Update'}
                                    </button>
                                    <Link href={'/produk'}>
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
