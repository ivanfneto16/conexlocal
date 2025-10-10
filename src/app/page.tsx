import Link from 'next/link';
import Image from 'next/image';
import ProductGrid from '@/components/product-grid';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';

export default function Home() {
  const productsWithImages = products.map(product => {
    const image = PlaceHolderImages.find(p => p.id === product.imageId);
    return {
      ...product,
      imageUrl: image?.imageUrl || '',
      imageHint: image?.imageHint || 'product image'
    };
  });
  
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero_1');

  return (
    <>
      <section className="bg-card border-b">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8 items-center py-16 md:py-24">
                <div className="text-center md:text-left">
                    <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight">
                        Apoie o Comércio Local
                    </h1>
                    <p className="mt-6 max-w-2xl mx-auto md:mx-0 text-lg text-muted-foreground">
                        Encontre produtos únicos e de alta qualidade, feitos com paixão por vendedores da sua comunidade. Faça a diferença a cada compra.
                    </p>
                    <div className="mt-8 flex justify-center md:justify-start gap-4">
                       <Button size="lg" asChild>
                         <Link href="#featured-products">Ver Produtos</Link>
                       </Button>
                       <Button size="lg" variant="outline" asChild>
                          <Link href="/register">Seja um Vendedor</Link>
                       </Button>
                    </div>
                </div>
                 <div className="relative aspect-video w-full rounded-lg overflow-hidden shadow-lg">
                    {heroImage && (
                        <Image
                            src={heroImage.imageUrl}
                            alt={heroImage.description}
                            fill
                            className="object-cover"
                            sizes="(max-width: 768px) 100vw, 50vw"
                            data-ai-hint={heroImage.imageHint}
                        />
                    )}
                </div>
            </div>
        </div>
      </section>

      <div id="featured-products" className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold font-headline">Produtos em Destaque</h2>
          <p className="mt-2 text-muted-foreground">Uma seleção especial do que o nosso comércio local tem a oferecer.</p>
        </div>
        <ProductGrid products={productsWithImages} />
      </div>
    </>
  );
}
