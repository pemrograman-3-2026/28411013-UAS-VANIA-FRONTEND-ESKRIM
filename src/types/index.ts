export type IRole = "ADMIN" | "USER";

export interface IUser {
  id: number;
  nama: string;
  email: string;
  role: IRole;
  createdAt: string;
  pelangganId: number | null;
}

export interface IPelanggan {
  id: number;
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  createdAt: string;
}

export interface IProduk {
  id: number;
  nama: string;
  rasa: string;
  harga: number;
  stok: number;
  deskripsi: string;
  gambar: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ITransaksiItem {
  id: number;
  transaksiId: number;
  produkId: number;
  jumlah: number;
  subtotal: number;
  produk: IProduk;
}

export interface ITransaksi {
  id: number;
  kodeTransaksi: string;
  pelangganId: number;
  userId: number | null;
  totalHarga: number;
  tanggal: string;
  status: string;
  pelanggan: IPelanggan;
  transaksiitem: ITransaksiItem[];
}

export interface IDashboardSummary {
  totalPelanggan: number;
  totalProduk: number;
  totalTransaksi: number;
  totalPendapatan: number;
  produkStokMenipis: IProduk[];
  transaksiTerbaru: ITransaksi[];
}

export type IApiResponse<T> = {
  success: boolean;
  message?: string;
  data: T;
};
