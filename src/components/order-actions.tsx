"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Order } from '@/lib/types';

interface OrderActionsProps {
  orderId: string;
  currentStatus: Order['status'];
  onStatusChange: (orderId: string, newStatus: Order['status']) => void;
}

const allStatuses: Order['status'][] = ['Pendente', 'Processando', 'Enviado', 'Entregue', 'Cancelado'];

export default function OrderActions({ orderId, currentStatus, onStatusChange }: OrderActionsProps) {
  const { toast } = useToast();

  const handleStatusChange = (newStatus: Order['status']) => {
    // In a real app, you would make an API call to update the order status.
    // For this demo, we call the passed-in function to update the parent state.
    onStatusChange(orderId, newStatus);
    toast({
      title: "Status do Pedido Atualizado",
      description: `O pedido ${orderId} foi atualizado para "${newStatus}".`,
    });
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="h-8 w-8 p-0">
          <span className="sr-only">Abrir menu</span>
          <MoreHorizontal className="h-4 w-4" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuLabel>Mudar Status</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {allStatuses.map((s) => (
          <DropdownMenuItem
            key={s}
            onClick={() => handleStatusChange(s)}
            disabled={s === currentStatus}
          >
            {s}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
