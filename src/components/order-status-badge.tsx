import { Badge } from "@/components/ui/badge";
import type { Order } from '@/lib/types';

interface OrderStatusBadgeProps {
  status: Order['status'];
}

export default function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  const statusStyles: Record<Order['status'], string> = {
    Pendente: 'bg-yellow-100 text-yellow-800 border-yellow-200 hover:bg-yellow-100',
    Processando: 'bg-blue-100 text-blue-800 border-blue-200 hover:bg-blue-100',
    Enviado: 'bg-sky-100 text-sky-800 border-sky-200 hover:bg-sky-100',
    Entregue: 'bg-green-100 text-green-800 border-green-200 hover:bg-green-100',
    Cancelado: 'bg-red-100 text-red-800 border-red-200 hover:bg-red-100',
  };

  return (
    <Badge className={statusStyles[status]} variant="outline">
      {status}
    </Badge>
  );
}
