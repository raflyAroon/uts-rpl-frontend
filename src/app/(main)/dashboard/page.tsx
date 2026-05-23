'use client';
import { useEffect, useState } from 'react';
import { useAuthStore } from '../../store/authStore';
import api from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardData {
  chart: { month: string; total: number }[];
  budget_vs_realization: { opd: string; pagu: number; realisasi: number }[];
}

export default function DashboardPage() {
  const { user } = useAuthStore();
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await api.get('/dashboard');
      setData(res.data);
    };
    fetchDashboard();
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Pesanan per Bulan (6 bulan terakhir)</CardTitle>
          </CardHeader>
          <CardContent>
            {data?.chart && (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data.chart}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip formatter={(value) => `Rp ${(value as number).toLocaleString()}`} />
                  <Legend />
                  <Bar dataKey="total" fill="#3b82f6" name="Nilai Pesanan (Rp)" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {(user?.role === 'admin' || user?.role === 'ppk') && (
          <Card>
            <CardHeader>
              <CardTitle>Pagu vs Realisasi Anggaran per OPD</CardTitle>
            </CardHeader>
            <CardContent>
              {data?.budget_vs_realization?.map((item) => (
                <div key={item.opd} className="mb-4">
                  <p className="font-medium">{item.opd}</p>
                  <div className="w-full bg-gray-200 rounded-full h-4">
                    <div
                      className="bg-blue-600 h-4 rounded-full"
                      style={{ width: `${(item.realisasi / item.pagu) * 100}%` }}
                    />
                  </div>
                  <p className="text-sm">
                    Rp {item.realisasi.toLocaleString()} / Rp {item.pagu.toLocaleString()}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}