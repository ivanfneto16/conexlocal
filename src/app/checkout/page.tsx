import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import CheckoutForm from '@/components/checkout-form';

export default function CheckoutPage() {
  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl md:text-4xl font-bold font-headline text-center mb-8">Finalizar Compra</h1>
      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Informações de Entrega e Pagamento</CardTitle>
            </CardHeader>
            <CardContent>
              <CheckoutForm />
            </CardContent>
          </Card>
        </div>
        <div className="order-first lg:order-last">
          {/* OrderSummary will be part of the client component to get cart data */}
          <div className="sticky top-24">
            <h2 className="text-2xl font-bold font-headline mb-4">Resumo do Pedido</h2>
            {/* The actual summary is inside CheckoutForm to access cart state */}
             <p className="text-muted-foreground">Seu resumo do pedido será exibido no formulário de checkout.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
