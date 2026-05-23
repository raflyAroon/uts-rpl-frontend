'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Product } from '../../../types/index';
import { useRequireRole } from '../../../hooks/useAuth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { toast } from 'sonner';

const productSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  price: z.coerce.number().positive(),
  stock: z.coerce.number().int().min(0),
  category_id: z.coerce.number().optional(),
});

export default function ManageProductsPage() {
  useRequireRole(['admin', 'vendor']);
  const [products, setProducts] = useState<Product[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const { register, handleSubmit, reset } = useForm({
    resolver: zodResolver(productSchema),
  });

  const fetchProducts = async () => {
    const res = await api.get('/products?all=1');
    setProducts(res.data.data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const onSubmit = async (data: any) => {
    try {
      if (editing) {
        await api.put(`/products/${editing.id}`, data);
        toast.success('Produk diperbarui');
      } else {
        await api.post('/products', data);
        toast.success('Produk ditambahkan');
      }
      fetchProducts();
      setOpen(false);
      reset();
      setEditing(null);
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  const deleteProduct = async (id: number) => {
    if (confirm('Yakin hapus produk ini?')) {
      await api.delete(`/products/${id}`);
      toast.success('Produk dihapus');
      fetchProducts();
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Kelola Produk</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button onClick={() => { setEditing(null); reset(); }}>Tambah Produk</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{editing ? 'Edit Produk' : 'Tambah Produk Baru'}</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <Input placeholder="Nama Produk" {...register('name')} />
              <Textarea placeholder="Deskripsi" {...register('description')} />
              <Input type="number" placeholder="Harga" {...register('price')} />
              <Input type="number" placeholder="Stok" {...register('stock')} />
              <Input type="number" placeholder="Kategori ID" {...register('category_id')} />
              <Button type="submit">Simpan</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {products.map((p) => (
          <div key={p.id} className="border p-4 rounded shadow">
            <h3 className="font-bold">{p.name}</h3>
            <p>Harga: Rp {p.price.toLocaleString()}</p>
            <p>Stok: {p.stock}</p>
            <div className="flex gap-2 mt-2">
              <Button size="sm" variant="outline" onClick={() => { setEditing(p); reset(p); setOpen(true); }}>Edit</Button>
              <Button size="sm" variant="destructive" onClick={() => deleteProduct(p.id)}>Hapus</Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}