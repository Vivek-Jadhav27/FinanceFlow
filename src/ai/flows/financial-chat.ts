'use server';

/**
 * @fileOverview A financial chat assistant that answers questions about transactions.
 *
 * - financialChat - A function that handles the financial chat interaction.
 * - FinancialChatInput - The input type for the financialChat function.
 * - FinancialChatOutput - The return type for the financialChat function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TransactionSchema = z.object({
  id: z.string(),
  amount: z.number(),
  type: z.enum(['income', 'expense']),
  category: z.string(),
  date: z.string(),
  notes: z.string().optional(),
});

const FinancialChatInputSchema = z.object({
  transactions: z.array(TransactionSchema).describe('A list of financial transactions to analyze.'),
  userQuery: z.string().describe('The user\'s question about their finances.'),
});
export type FinancialChatInput = z.infer<typeof FinancialChatInputSchema>;

const FinancialChatOutputSchema = z.object({
  response: z.string().describe("The chatbot's response."),
});
export type FinancialChatOutput = z.infer<typeof FinancialChatOutputSchema>;


export async function financialChat(input: FinancialChatInput): Promise<FinancialChatOutput> {
  return financialChatFlow(input);
}

const financialChatPrompt = ai.definePrompt({
  name: 'financialChatPrompt',
  input: {schema: FinancialChatInputSchema},
  output: {schema: FinancialChatOutputSchema},
  prompt: `You are a friendly and helpful financial assistant. Your role is to answer a user's questions about their spending based on the transaction data they provide. Be concise and clear in your answers.

  Here are the user's transactions:
  {{#each transactions}}
  - Amount: {{amount}}, Type: {{type}}, Category: {{category}}, Date: {{date}}{{#if notes}}, Notes: {{notes}}{{/if}}
  {{/each}}

  User's question: "{{userQuery}}"

  Based on the data, provide a helpful response.
  `,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
       {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_MEDIUM_AND_ABOVE',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_LOW_AND_ABOVE',
      },
    ],
  },
});

const financialChatFlow = ai.defineFlow(
  {
    name: 'financialChatFlow',
    inputSchema: FinancialChatInputSchema,
    outputSchema: FinancialChatOutputSchema,
  },
  async input => {
    const {output} = await financialChatPrompt(input);
    if (!output) {
      throw new Error("The AI model failed to return a response. Please try again.");
    }
    return output;
  }
);
