'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Product } from '../../types/index';
import { ProductCard } from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import { useAuthStore } from '../../store/authStore';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const { user } = useAuthStore();

  const fetchProducts = async () => {
    const res = await api.get('/products', { params: { search } });
    setProducts(res.data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, [search]);

  const addToCart = async (product: Product) => {
    try {
      await api.post('/cart/add', { product_id: product.id, quantity: 1 });
      toast.success(`${product.name} ditambahkan ke keranjang`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Gagal menambah ke keranjang');
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Katalog Produk</h1>
      <Input
        placeholder="Cari produk..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="mb-6 max-w-sm"
      />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}