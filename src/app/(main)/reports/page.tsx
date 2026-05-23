'use client';
import { useState } from 'react';
import api from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export default function ReportsPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  const exportExcel = async () => {
    try {
      const res = await api.get('/export-orders', {
        params: { start_date: startDate, end_date: endDate },
        responseType: 'blob',
      });
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'laporan_pesanan.xlsx');
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast.success('Laporan diunduh');
    } catch (err) {
      toast.error('Gagal export');
    }
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Laporan Pesanan</h1>
      <div className="flex gap-4 items-end">
        <div>
          <label className="block text-sm">Tanggal Mulai</label>
          <Input type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} />
        </div>
        <div>
          <label className="block text-sm">Tanggal Akhir</label>
          <Input type="date" value={endDate} onChange={(e) => setEndDate(e.target.value)} />
        </div>
        <Button onClick={exportExcel}>Export ke Excel</Button>
      </div>
    </div>
  );
}