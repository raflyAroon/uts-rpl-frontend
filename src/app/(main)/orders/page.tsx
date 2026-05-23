'use client';
import { useEffect, useState } from 'react';
import api from '@/lib/api';
import { Order } from '../../types/index';
import { OrderStatusBadge } from '@/components/order-status-badge';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { format } from 'date-fns';

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    const fetchOrders = async () => {
      const res = await api.get('/orders');
      setOrders(res.data.data);
    };
    fetchOrders();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Pesanan Saya</h1>
      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <p className="font-bold">{order.order_number}</p>
              <p className="text-sm text-gray-500">{format(new Date(order.created_at), 'dd/MM/yyyy HH:mm')}</p>
              <p className="text-sm">Total: Rp {order.total_amount.toLocaleString()}</p>
              <OrderStatusBadge status={order.status} />
            </div>
            <Link href={`/orders/${order.id}`}>
              <Button variant="outline">Detail</Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}