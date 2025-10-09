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
  paymentMethod: z.enum(['credit', 'pix']),
  cardNumber: z.string().optional(),
  cardExpiry: z.string().optional(),
  cardCVC: z.string().optional(),
  discountCode: z.string().optional(),
}).refine(data => {
    if (data.paymentMethod === 'credit') {
        return data.cardNumber && data.cardNumber.length >= 16 &&
               data.cardExpiry && /^\d{2}\/\d{2}$/.test(data.cardExpiry) &&
               data.cardCVC && /^\d{3,4}$/.test(data.cardCVC);
    }
    return true;
}, {
    message: "Detalhes do cartão de crédito são obrigatórios e devem ser válidos.",
    path: ["cardNumber"], 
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
    paymentMethod: formData.get('paymentMethod'),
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

  console.log("Checkout successful for:", validatedFields.data.email, "with method:", validatedFields.data.paymentMethod);

  // In a real app, you would save the order to the database here.

  return {
    success: true,
    message: 'Pagamento processado com sucesso!',
  };
}
