"use client";

import { useForm } from 'react-hook-form';
import { useFormState, useFormStatus } from 'react-dom';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCart } from '@/hooks/use-cart';
import { processCheckout } from '@/app/checkout/actions';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { useToast } from '@/hooks/use-toast';

const addressSchema = z.object({
  street: z.string().min(3, "Rua é obrigatória."),
  city: z.string().min(2, "Cidade é obrigatória."),
  state: z.string().min(2, "Estado é obrigatório."),
  zip: z.string().regex(/^\d{5}-\d{3}$/, "CEP inválido. Formato: 12345-678"),
});

const checkoutFormSchema = z.object({
  name: z.string().min(3, "Nome completo é obrigatório."),
  email: z.string().email("Email inválido."),
  address: addressSchema,
  cardNumber: z.string().min(19, "Número do cartão inválido.").max(19, "Número do cartão inválido."),
  cardExpiry: z.string().min(5, "Data de validade inválida.").max(5, "Data de validade inválida."),
  cardCVC: z.string().min(3, "CVC inválido.").max(4, "CVC inválido."),
  discountCode: z.string().optional(),
});

type CheckoutFormValues = z.infer<typeof checkoutFormSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full" size="lg">
      {pending ? 'Processando Pagamento...' : 'Pagar Agora'}
    </Button>
  );
}

export default function CheckoutForm() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [discount, setDiscount] = useState(0);
  const router = useRouter();
  const { toast } = useToast();

  const form = useForm<CheckoutFormValues>({
    resolver: zodResolver(checkoutFormSchema),
    defaultValues: {
      name: '', email: '', address: { street: '', city: '', state: '', zip: '' },
      cardNumber: '', cardExpiry: '', cardCVC: '', discountCode: ''
    },
  });

  const [state, formAction] = useFormState(processCheckout, { success: false, message: '', errors: {} });

  useEffect(() => {
    if (state.success) {
      toast({ title: "Pedido Realizado!", description: state.message });
      clearCart();
      router.push('/order-confirmation');
    } else if (state.message && state.errors) {
      toast({ title: "Erro no Checkout", description: state.message, variant: 'destructive' });
    }
  }, [state, router, clearCart, toast]);

  const handleDiscountApply = () => {
    const code = form.getValues('discountCode');
    if (code?.toUpperCase() === 'EIXO10') {
      setDiscount(0.10); // 10% discount
      toast({ title: "Desconto aplicado!", description: "Você recebeu 10% de desconto." });
    } else {
      setDiscount(0);
      if (code) {
        toast({ title: "Cupom inválido", variant: 'destructive' });
      }
    }
  };
  
  const finalTotal = cartTotal * (1 - discount);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      <form action={formAction} className="space-y-8 order-2 lg:order-1">
        {/* Shipping Information */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold font-headline">Informações Pessoais</h3>
          <div className="space-y-2">
            <Label htmlFor="name">Nome Completo</Label>
            <Input id="name" {...form.register('name')} />
            {form.formState.errors.name && <p className="text-sm text-destructive">{form.formState.errors.name.message}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" {...form.register('email')} />
            {form.formState.errors.email && <p className="text-sm text-destructive">{form.formState.errors.email.message}</p>}
          </div>
        </div>

        {/* Address Information */}
        <div className="space-y-4">
            <h3 className="text-xl font-semibold font-headline">Endereço de Entrega</h3>
            <div className="space-y-2">
                <Label htmlFor="address.street">Rua e Número</Label>
                <Input id="address.street" {...form.register('address.street')} />
                {form.formState.errors.address?.street && <p className="text-sm text-destructive">{form.formState.errors.address.street.message}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                    <Label htmlFor="address.city">Cidade</Label>
                    <Input id="address.city" {...form.register('address.city')} />
                    {form.formState.errors.address?.city && <p className="text-sm text-destructive">{form.formState.errors.address.city.message}</p>}
                </div>
                <div className="space-y-2">
                    <Label htmlFor="address.state">Estado</Label>
                    <Input id="address.state" {...form.register('address.state')} />
                    {form.formState.errors.address?.state && <p className="text-sm text-destructive">{form.formState.errors.address.state.message}</p>}
                </div>
            </div>
             <div className="space-y-2">
                <Label htmlFor="address.zip">CEP</Label>
                <Input id="address.zip" placeholder="00000-000" {...form.register('address.zip')} />
                {form.formState.errors.address?.zip && <p className="text-sm text-destructive">{form.formState.errors.address.zip.message}</p>}
            </div>
        </div>

        {/* Payment Information */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold font-headline">Pagamento (Simulação)</h3>
          <div className="space-y-2">
            <Label htmlFor="cardNumber">Número do Cartão</Label>
            <Input id="cardNumber" placeholder="0000 0000 0000 0000" {...form.register('cardNumber')} />
             {form.formState.errors.cardNumber && <p className="text-sm text-destructive">{form.formState.errors.cardNumber.message}</p>}
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="cardExpiry">Validade (MM/AA)</Label>
              <Input id="cardExpiry" placeholder="MM/AA" {...form.register('cardExpiry')} />
              {form.formState.errors.cardExpiry && <p className="text-sm text-destructive">{form.formState.errors.cardExpiry.message}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="cardCVC">CVC</Label>
              <Input id="cardCVC" {...form.register('cardCVC')} />
              {form.formState.errors.cardCVC && <p className="text-sm text-destructive">{form.formState.errors.cardCVC.message}</p>}
            </div>
          </div>
        </div>
        
        <SubmitButton />

      </form>

      <div className="order-1 lg:order-2">
        <Card className="sticky top-24">
          <CardHeader>
            <CardTitle className="font-headline">Resumo</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
                {cartItems.map(item => (
                    <div key={item.id} className="flex justify-between items-center">
                        <div className="flex items-center gap-4">
                            <div className="relative w-12 h-12 rounded-md overflow-hidden">
                                <Image src={item.image} alt={item.name} fill className="object-cover" sizes="48px" />
                            </div>
                            <div>
                                <p className="font-semibold">{item.name}</p>
                                <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                            </div>
                        </div>
                        <p className="font-medium">R$ {(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                ))}
            </div>
            <Separator className="my-4" />
             <div className="space-y-2">
              <div className="flex gap-2">
                <Input placeholder="Código de Desconto" {...form.register('discountCode')} />
                <Button type="button" variant="secondary" onClick={handleDiscountApply}>Aplicar</Button>
              </div>
            </div>
            <Separator className="my-4" />
            <div className="space-y-2">
                <div className="flex justify-between">
                    <p>Subtotal</p>
                    <p>R$ {cartTotal.toFixed(2)}</p>
                </div>
                {discount > 0 && (
                     <div className="flex justify-between text-green-600">
                        <p>Desconto ({discount * 100}%)</p>
                        <p>- R$ {(cartTotal * discount).toFixed(2)}</p>
                    </div>
                )}
                 <div className="flex justify-between font-bold text-lg">
                    <p>Total</p>
                    <p>R$ {finalTotal.toFixed(2)}</p>
                </div>
            </div>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
