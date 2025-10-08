"use client";

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/hooks/use-cart';
import type { Product } from '@/lib/types';
import { ShoppingCart, Check } from 'lucide-react';

interface AddToCartButtonProps {
  product: Product;
  className?: string;
  quantity?: number;
}

export default function AddToCartButton({ product, className, quantity = 1 }: AddToCartButtonProps) {
  const { addToCart } = useCart();
  const [wasAdded, setWasAdded] = useState(false);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    setWasAdded(true);
    setTimeout(() => setWasAdded(false), 2000);
  };

  return (
    <Button onClick={handleAddToCart} className={`w-full ${className}`} disabled={wasAdded}>
      {wasAdded ? (
        <>
          <Check className="mr-2 h-4 w-4" />
          Adicionado!
        </>
      ) : (
        <>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Adicionar ao Carrinho
        </>
      )}
    </Button>
  );
}
