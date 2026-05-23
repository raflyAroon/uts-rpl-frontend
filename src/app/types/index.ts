export interface User {
  id: number;
  name: string;
  email: string;
  role: 'admin' | 'ppk' | 'pejabat_pengadaan' | 'vendor';
  opd_id: number | null;
  opd?: Opd;
}

export interface Opd {
  id: number;
  name: string;
  code: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  stock: number;
  category_id: number;
  category?: Category;
  vendor_id: number;
  vendor?: User;
  image_url?: string;
  is_active: boolean;
  created_at: string;
}

export interface Category {
  id: number;
  name: string;
}

export interface OrderItem {
  id: number;
  product_id: number;
  product: Product;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface OrderStatusHistory {
  id: number;
  status: string;
  notes: string;
  user_id: number;
  user?: User;
  created_at: string;
}

export interface Order {
  id: number;
  order_number: string;
  user_id: number;
  user: User;
  total_amount: number;
  status: 'draft' | 'menunggu_persetujuan' | 'disetujui' | 'diproses' | 'dikirim' | 'selesai' | 'ditolak';
  shipping_address: string;
  receipt_file?: string;
  approved_by?: number;
  approver?: User;
  items: OrderItem[];
  status_histories: OrderStatusHistory[];
  created_at: string;
}

export interface Budget {
  id: number;
  opd_id: number;
  opd: Opd;
  year: number;
  pagu_amount: number;
  realized_amount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}