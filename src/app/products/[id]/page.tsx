import { notFound } from 'next/navigation';
import Image from 'next/image';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import AddToCartButton from '@/components/add-to-cart-button';
import StarRating from '@/components/star-rating';
import ProductReviews from '@/components/product-reviews';
import ProductRecommendations from '@/components/product-recommendations';
import { Separator } from '@/components/ui/separator';

export async function generateStaticParams() {
  return products.map(product => ({
    id: product.id,
  }));
}

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  const image = PlaceHolderImages.find(p => p.id === product.imageId);
  const imageUrl = image?.imageUrl || 'https://picsum.photos/seed/placeholder/600/400';
  const imageHint = image?.imageHint || 'product image';

  const averageRating = product.reviews.length > 0
    ? product.reviews.reduce((acc, review) => acc + review.rating, 0) / product.reviews.length
    : 0;

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
        <div className="relative aspect-square w-full rounded-lg overflow-hidden shadow-lg">
          <Image
            src={imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
            data-ai-hint={imageHint}
          />
        </div>
        
        <div className="flex flex-col">
          <p className="text-sm font-medium text-primary">{product.category}</p>
          <h1 className="text-3xl lg:text-4xl font-bold font-headline mt-1">{product.name}</h1>
          <p className="text-muted-foreground mt-2">Vendido por <span className="font-medium text-foreground">{product.merchant}</span></p>

          <div className="flex items-center gap-2 mt-4">
            <StarRating rating={averageRating} />
            <span className="text-muted-foreground text-sm">
              ({product.reviews.length} {product.reviews.length === 1 ? 'avaliação' : 'avaliações'})
            </span>
          </div>

          <p className="text-4xl font-bold mt-6">R$ {product.price.toFixed(2)}</p>

          <p className="mt-6 text-foreground/80 leading-relaxed">{product.description}</p>
          
          <div className="mt-8">
             <AddToCartButton product={product} />
             <p className="text-center text-sm text-muted-foreground mt-2">Estoque: {product.stock} unidades</p>
          </div>
        </div>
      </div>

      <Separator className="my-12" />

      <div className="grid md:grid-cols-3 gap-12">
        <div className="md:col-span-2">
            <ProductReviews productId={product.id} reviews={product.reviews} />
        </div>
        <div>
            <ProductRecommendations productId={product.id} category={product.category} />
        </div>
      </div>

    </div>
  );
}
