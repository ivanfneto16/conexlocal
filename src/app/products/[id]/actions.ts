"use server";

import { z } from 'zod';
import { revalidatePath } from 'next/cache';

const reviewSchema = z.object({
  productId: z.string(),
  rating: z.coerce.number().min(1).max(5),
  author: z.string().min(2, "O nome deve ter pelo menos 2 caracteres."),
  comment: z.string().min(10, "O comentário deve ter pelo menos 10 caracteres."),
});

export async function submitReview(prevState: any, formData: FormData) {
  const validatedFields = reviewSchema.safeParse(Object.fromEntries(formData.entries()));

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Erro: Por favor, corrija os campos e tente novamente.',
    };
  }

  // In a real application, you would save the review to your database here.
  // For this demo, we'll just log it and revalidate the path to simulate an update.
  console.log('New review submitted:', validatedFields.data);

  revalidatePath(`/products/${validatedFields.data.productId}`);
  
  return {
    message: 'Avaliação enviada com sucesso! Obrigado pelo seu feedback.',
    errors: {},
    reset: true,
  };
}
