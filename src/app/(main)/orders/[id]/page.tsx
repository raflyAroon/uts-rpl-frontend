'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import api from '@/lib/api';
import { Order } from '../../../types/index';
import { OrderStatusBadge } from '@/components/order-status-badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);

  const fetchOrder = async () => {
    const res = await api.get(`/orders/${id}`);
    setOrder(res.data);
  };

  useEffect(() => {
    fetchOrder();
  }, [id]);

  const handleProcess = async (newStatus: string) => {
    try {
      await api.post(`/orders/${id}/status`, { status: newStatus });
      toast.success('Status diperbarui');
      fetchOrder();
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  const printPDF = async (type: 'po' | 'bast') => {
    const res = await api.get(`/orders/${id}/pdf/${type}`, { responseType: 'blob' });
    const url = window.URL.createObjectURL(new Blob([res.data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `${type}_${order?.order_number}.pdf`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  if (!order) return <div>Loading...</div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Detail Pesanan {order.order_number}</h1>
      <Card>
        <CardHeader>
          <CardTitle>Informasi Pesanan</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          <p>Status: <OrderStatusBadge status={order.status} /></p>
          <p>Tanggal: {format(new Date(order.created_at), 'dd/MM/yyyy HH:mm')}</p>
          <p>Alamat: {order.shipping_address}</p>
          <p>Total: Rp {order.total_amount.toLocaleString()}</p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Item Pesanan</CardTitle>
        </CardHeader>
        <CardContent>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-2">Produk</th>
                <th className="text-left">Qty</th>
                <th className="text-left">Harga</th>
                <th className="text-left">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {order.items.map((item) => (
                <tr key={item.id} className="border-b">
                  <td className="py-2">{item.product.name}</td>
                  <td>{item.quantity}</td>
                  <td>Rp {item.unit_price.toLocaleString()}</td>
                  <td>Rp {item.subtotal.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Riwayat Status</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {order.status_histories.map((h, idx) => (
              <div key={idx} className="text-sm">
                <span className="font-semibold">{h.status}</span> - {h.notes} - {format(new Date(h.created_at), 'dd/MM/yyyy HH:mm')}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="flex gap-4">
        <Button onClick={() => printPDF('po')}>Cetak PO</Button>
        {order.status === 'selesai' && <Button onClick={() => printPDF('bast')}>Cetak BAST</Button>}
      </div>
    </div>
  );
}