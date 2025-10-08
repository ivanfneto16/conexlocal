import ProductGrid from '@/components/product-grid';
import { products } from '@/lib/data';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const productsWithImages = products.map(product => {
    const image = PlaceHolderImages.find(p => p.id === product.imageId);
    return {
      ...product,
      imageUrl: image?.imageUrl || '',
      imageHint: image?.imageHint || 'product image'
    };
  });

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <section className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold font-headline tracking-tight">Descubra o Comércio Local</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
          Produtos únicos e de qualidade, feitos por vendedores da sua comunidade.
        </p>
      </section>
      
      <ProductGrid products={productsWithImages} />
    </div>
  );
}
