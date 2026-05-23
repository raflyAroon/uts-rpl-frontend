'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { CartItem } from '../../types/index';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';

export default function CartPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { register, handleSubmit } = useForm({ defaultValues: { shipping_address: '' } });

  const fetchCart = async () => {
    const res = await api.get('/cart');
    setItems(res.data);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const removeItem = async (productId: number) => {
    await api.delete('/cart/remove', { data: { product_id: productId } });
    fetchCart();
    toast.info('Item dihapus');
  };

  const checkout = async (data: any) => {
    setLoading(true);
    try {
      const res = await api.post('/checkout', { shipping_address: data.shipping_address });
      toast.success('Pesanan berhasil dibuat');
      router.push(`/orders/${res.data.id}`);
    } catch (err: any) {
      toast.error(err.response?.data?.message || 'Checkout gagal');
    } finally {
      setLoading(false);
    }
  };

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Keranjang Belanja</h1>
      {items.length === 0 ? (
        <p>Keranjang kosong</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-4">
            {items.map((item) => (
              <Card key={item.product.id}>
                <CardContent className="flex justify-between items-center p-4">
                  <div>
                    <h3 className="font-bold">{item.product.name}</h3>
                    <p>Rp {item.product.price.toLocaleString()} x {item.quantity}</p>
                    <p className="font-semibold">Subtotal: Rp {(item.product.price * item.quantity).toLocaleString()}</p>
                  </div>
                  <Button variant="destructive" size="sm" onClick={() => removeItem(item.product.id)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div>
            <Card>
              <CardHeader>
                <CardTitle>Ringkasan</CardTitle>
              </CardHeader>
              <form onSubmit={handleSubmit(checkout)}>
                <CardContent className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium">Alamat Pengiriman</label>
                    <Input {...register('shipping_address')} required />
                  </div>
                  <p className="text-lg font-bold">Total: Rp {total.toLocaleString()}</p>
                </CardContent>
                <CardFooter>
                  <Button type="submit" className="w-full" disabled={loading}>
                    {loading ? 'Memproses...' : 'Buat Pesanan'}
                  </Button>
                </CardFooter>
              </form>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}