"use client";

import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import CartSheet from './cart-sheet';
import { useState } from 'react';
import { FirebaseClientProvider } from '@/firebase';

export default function CartIcon() {
  const { cartCount } = useCart();
  const [isSheetOpen, setSheetOpen] = useState(false);

  return (
    <>
      <Button variant="ghost" size="icon" className="relative" onClick={() => setSheetOpen(true)}>
        <ShoppingCart className="h-6 w-6" />
        {cartCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
            {cartCount}
          </span>
        )}
        <span className="sr-only">Abrir carrinho de compras</span>
      </Button>
      <FirebaseClientProvider>
        <CartSheet isOpen={isSheetOpen} onOpenChange={setSheetOpen} />
      </FirebaseClientProvider>
    </>
  );
}
