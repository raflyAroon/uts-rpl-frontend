'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Order } from '../../types/index';
import { OrderStatusBadge } from '@/components/order-status-badge';
import { Button } from '@/components/ui/button';
import { Textarea } from '../../../components/ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';

export default function ApprovalsPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [reason, setReason] = useState('');
  const [actionType, setActionType] = useState<'approve' | 'reject'>('approve');

  const fetchPending = async () => {
    const res = await api.get('/pending-approvals');
    setOrders(res.data);
  };

  useEffect(() => {
    fetchPending();
  }, []);

  const handleAction = async () => {
    try {
      if (actionType === 'approve') {
        await api.post(`/approve/${selectedOrder?.id}`, { notes: reason });
        toast.success('Pesanan disetujui');
      } else {
        await api.post(`/reject/${selectedOrder?.id}`, { notes: reason });
        toast.success('Pesanan ditolak');
      }
      fetchPending();
      setSelectedOrder(null);
      setReason('');
    } catch (err: any) {
      toast.error(err.response?.data?.message);
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Persetujuan Pesanan</h1>
      {orders.length === 0 ? (
        <p>Tidak ada pesanan yang perlu persetujuan.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div key={order.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
              <div>
                <p className="font-bold">{order.order_number}</p>
                <p>Pemesan: {order.user.name}</p>
                <p>Total: Rp {order.total_amount.toLocaleString()}</p>
                <OrderStatusBadge status={order.status} />
              </div>
              <div className="space-x-2">
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="default" onClick={() => { setSelectedOrder(order); setActionType('approve'); }}>Setujui</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Setujui Pesanan {order.order_number}</DialogTitle>
                    </DialogHeader>
                    <Textarea placeholder="Catatan (opsional)" value={reason} onChange={(e) => setReason(e.target.value)} />
                    <Button onClick={handleAction}>Konfirmasi Setuju</Button>
                  </DialogContent>
                </Dialog>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button variant="destructive" onClick={() => { setSelectedOrder(order); setActionType('reject'); }}>Tolak</Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Tolak Pesanan {order.order_number}</DialogTitle>
                    </DialogHeader>
                    <Textarea placeholder="Alasan penolakan (minimal 10 karakter)" value={reason} onChange={(e) => setReason(e.target.value)} />
                    <Button variant="destructive" onClick={handleAction}>Konfirmasi Tolak</Button>
                  </DialogContent>
                </Dialog>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}