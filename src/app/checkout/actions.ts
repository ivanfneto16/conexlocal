"use server";

import { z } from 'zod';

const addressSchema = z.object({
  street: z.string().min(3, "Rua é obrigatória."),
  city: z.string().min(2, "Cidade é obrigatória."),
  state: z.string().min(2, "Estado é obrigatório."),
  zip: z.string().regex(/^\d{5}-\d{3}$/, "CEP inválido."),
});

const checkoutSchema = z.object({
  name: z.string().min(3, "Nome completo é obrigatório."),
  email: z.string().email("Email inválido."),
  address: addressSchema,
  cardNumber: z.string().regex(/^\d{4} \d{4} \d{4} \d{4}$/, "Número do cartão inválido."),
  cardExpiry: z.string().regex(/^\d{2}\/\d{2}$/, "Data de validade inválida."),
  cardCVC: z.string().regex(/^\d{3,4}$/, "CVC inválido."),
  discountCode: z.string().optional(),
});

export async function processCheckout(prevState: any, formData: FormData) {
  const data = {
    name: formData.get('name'),
    email: formData.get('email'),
    address: {
      street: formData.get('address.street'),
      city: formData.get('address.city'),
      state: formData.get('address.state'),
      zip: formData.get('address.zip'),
    },
    cardNumber: formData.get('cardNumber'),
    cardExpiry: formData.get('cardExpiry'),
    cardCVC: formData.get('cardCVC'),
    discountCode: formData.get('discountCode'),
  };
  
  const validatedFields = checkoutSchema.safeParse(data);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
      message: 'Erro: Por favor, corrija os campos e tente novamente.',
    };
  }
  
  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 1500));

  console.log("Checkout successful for:", validatedFields.data.email);

  // In a real app, you would save the order to the database here.

  return {
    success: true,
    message: 'Pagamento processado com sucesso!',
  };
}
