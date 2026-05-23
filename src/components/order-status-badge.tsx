const statusMap: Record<string, string> = {
  draft: 'bg-gray-200 text-gray-800',
  menunggu_persetujuan: 'bg-yellow-100 text-yellow-800',
  disetujui: 'bg-blue-100 text-blue-800',
  diproses: 'bg-purple-100 text-purple-800',
  dikirim: 'bg-indigo-100 text-indigo-800',
  selesai: 'bg-green-100 text-green-800',
  ditolak: 'bg-red-100 text-red-800',
};

export const OrderStatusBadge = ({ status }: { status: string }) => {
  return (
    <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusMap[status] || 'bg-gray-100'}`}>
      {status.replace('_', ' ').toUpperCase()}
    </span>
  );
};