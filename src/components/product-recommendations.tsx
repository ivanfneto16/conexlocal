"use client";

import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { getProductRecommendations, ProductRecommendationOutput } from '@/ai/flows/product-recommendation';
import { Skeleton } from './ui/skeleton';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { products } from '@/lib/data';

interface ProductRecommendationsProps {
  productId: string;
  category: string;
}

// Mock user history for demonstration purposes
const mockUserHistory = [
    { productId: '2', productName: 'Camiseta de Algodão Orgânico', category: 'Vestuário', interactionType: 'add_to_cart' as const },
    { productId: '3', productName: 'Grãos de Café Especial', category: 'Alimentos & Bebidas', interactionType: 'purchase' as const },
];

export default function ProductRecommendations({ productId, category }: ProductRecommendationsProps) {
  const [recommendations, setRecommendations] = useState<ProductRecommendationOutput['recommendations'] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        setLoading(true);
        const result = await getProductRecommendations({
          userHistory: mockUserHistory,
          numberOfRecommendations: 3,
        });
        
        // Filter out the current product from recommendations
        const filteredRecommendations = result.recommendations.filter(rec => rec.productId !== productId);
        setRecommendations(filteredRecommendations);

      } catch (err) {
        console.error('Failed to fetch recommendations:', err);
        setError('Não foi possível carregar as recomendações.');
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, [productId]);

  const getProductImage = (recommendedProductId: string) => {
    const product = products.find(p => p.id === recommendedProductId);
    if(product) {
      const image = PlaceHolderImages.find(p => p.id === product.imageId);
      return image?.imageUrl || 'https://picsum.photos/seed/default/200/200';
    }
    // Fallback if product ID from recommendation is not in our mock data
    const seed = recommendedProductId.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    return `https://picsum.photos/seed/${seed}/200/200`;
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline text-xl">Recomendado para Você</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {loading && (
          <>
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4">
                <Skeleton className="h-16 w-16 rounded-md" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-32" />
                  <Skeleton className="h-3 w-40" />
                </div>
              </div>
            ))}
          </>
        )}
        {error && <p className="text-destructive text-sm">{error}</p>}
        {!loading && !error && recommendations && (
          recommendations.map(rec => (
            <Link href={`/products/${rec.productId}`} key={rec.productId} className="flex items-center gap-4 group">
              <div className="relative h-16 w-16 rounded-md overflow-hidden flex-shrink-0">
                  <Image src={getProductImage(rec.productId)} alt={rec.productName} fill className="object-cover" sizes="64px"/>
              </div>
              <div>
                <h4 className="font-semibold group-hover:text-primary transition-colors">{rec.productName}</h4>
                <p className="text-sm text-muted-foreground">{rec.reason}</p>
              </div>
            </Link>
          ))
        )}
      </CardContent>
    </Card>
  );
}
