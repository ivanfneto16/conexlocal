"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect, useRef } from 'react';
import type { Review } from '@/lib/types';
import { submitReview } from '@/app/products/[id]/actions';
import StarRating from './star-rating';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

interface ProductReviewsProps {
  productId: string;
  reviews: Review[];
}

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? 'Enviando...' : 'Enviar Avaliação'}
    </Button>
  );
}

export default function ProductReviews({ productId, reviews }: ProductReviewsProps) {
  const initialState = { message: null, errors: {}, reset: false };
  const [state, dispatch] = useFormState(submitReview, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.errors && Object.keys(state.errors).length > 0) {
        toast({
          title: "Erro de Validação",
          description: state.message,
          variant: 'destructive',
        });
      } else {
         toast({
          title: "Sucesso!",
          description: state.message,
        });
        if(state.reset) {
            formRef.current?.reset();
        }
      }
    }
  }, [state, toast]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold font-headline mb-4">Avaliações dos Clientes</h2>
        {reviews.length > 0 ? (
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="border-b pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center font-bold text-lg">
                    {review.author.charAt(0)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-semibold">{review.author}</p>
                      <span className="text-muted-foreground text-sm">&bull; {new Date(review.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                    <StarRating rating={review.rating} />
                  </div>
                </div>
                <p className="mt-3 text-foreground/90">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-muted-foreground">Este produto ainda não tem avaliações. Seja o primeiro a avaliar!</p>
        )}
      </div>

      <Separator />

      <div>
        <h3 className="text-xl font-bold font-headline mb-4">Deixe sua avaliação</h3>
        <Card>
          <CardContent className="p-6">
            <form ref={formRef} action={dispatch} className="space-y-4">
              <input type="hidden" name="productId" value={productId} />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="author">Seu Nome</Label>
                  <Input id="author" name="author" placeholder="Ex: João Silva" required />
                  {state.errors?.author && <p className="text-sm text-destructive">{state.errors.author[0]}</p>}
                </div>
                <div className="space-y-2">
                  <Label htmlFor="rating">Sua Nota</Label>
                   <select name="rating" id="rating" required className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                        <option value="5">5 Estrelas</option>
                        <option value="4">4 Estrelas</option>
                        <option value="3">3 Estrelas</option>
                        <option value="2">2 Estrelas</option>
                        <option value="1">1 Estrela</option>
                    </select>
                   {state.errors?.rating && <p className="text-sm text-destructive">{state.errors.rating[0]}</p>}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="comment">Seu Comentário</Label>
                <Textarea id="comment" name="comment" placeholder="Conte-nos o que você achou do produto..." required />
                 {state.errors?.comment && <p className="text-sm text-destructive">{state.errors.comment[0]}</p>}
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
