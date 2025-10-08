import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CheckCircle2 } from 'lucide-react';

export default function OrderConfirmationPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <CheckCircle2 className="mx-auto h-24 w-24 text-green-500" />
      <h1 className="mt-8 text-3xl md:text-4xl font-bold font-headline">Obrigado pelo seu pedido!</h1>
      <p className="mt-4 max-w-xl mx-auto text-muted-foreground">
        Seu pedido foi recebido e está sendo processado. Você receberá uma confirmação por email em breve.
        (Esta é uma simulação, nenhum pedido real foi feito).
      </p>
      <div className="mt-10">
        <Button asChild>
          <Link href="/">Continuar Comprando</Link>
        </Button>
      </div>
    </div>
  );
}
