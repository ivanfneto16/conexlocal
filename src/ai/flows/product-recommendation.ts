'use server';

/**
 * @fileOverview AI-powered product recommendation flow.
 *
 * - getProductRecommendations - A function that returns personalized product recommendations based on user history.
 * - ProductRecommendationInput - The input type for the getProductRecommendations function.
 * - ProductRecommendationOutput - The return type for the getProductRecommendations function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProductRecommendationInputSchema = z.object({
  userHistory: z
    .array(
      z.object({
        productId: z.string().describe('The ID of the product.'),
        productName: z.string().describe('The name of the product.'),
        category: z.string().describe('The category of the product.'),
        interactionType: z
          .enum(['view', 'add_to_cart', 'purchase'])
          .describe('The type of interaction the user had with the product.'),
      })
    )
    .describe(
      'An array of the user purchase history, including product name, product ID, interaction type and category.'
    ),
  numberOfRecommendations: z
    .number()
    .min(1)
    .max(10)
    .default(5)
    .describe('The number of product recommendations to return.'),
});
export type ProductRecommendationInput = z.infer<
  typeof ProductRecommendationInputSchema
>;

const ProductRecommendationOutputSchema = z.object({
  recommendations: z
    .array(
      z.object({
        productId: z.string().describe('The ID of the recommended product.'),
        productName: z.string().describe('The name of the recommended product.'),
        category: z.string().describe('The category of the recommended product.'),
        reason: z
          .string()
          .describe('The reason why this product is recommended.'),
      })
    )
    .describe('An array of product recommendations.'),
});
export type ProductRecommendationOutput = z.infer<
  typeof ProductRecommendationOutputSchema
>;

export async function getProductRecommendations(
  input: ProductRecommendationInput
): Promise<ProductRecommendationOutput> {
  return productRecommendationFlow(input);
}

const productRecommendationPrompt = ai.definePrompt({
  name: 'productRecommendationPrompt',
  input: {schema: ProductRecommendationInputSchema},
  output: {schema: ProductRecommendationOutputSchema},
  prompt: `You are an e-commerce product recommendation expert.

  Based on the user's purchase history, provide {{numberOfRecommendations}} personalized product recommendations.

  User History:
  {{#each userHistory}}
  - Product Name: {{productName}}, Product ID: {{productId}}, Category: {{category}}, Interaction: {{interactionType}}
  {{/each}}

  For each recommendation, explain why the product is being recommended to the user based on their purchase history.

  Respond in a JSON format.`,
});

const productRecommendationFlow = ai.defineFlow(
  {
    name: 'productRecommendationFlow',
    inputSchema: ProductRecommendationInputSchema,
    outputSchema: ProductRecommendationOutputSchema,
  },
  async input => {
    const {output} = await productRecommendationPrompt(input);
    return output!;
  }
);
