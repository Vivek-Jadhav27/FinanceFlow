'use server';

/**
 * @fileOverview Analyzes spending habits and provides human-readable insights.
 *
 * - analyzeSpending - Analyzes transactions to provide insights.
 * - AnalyzeSpendingInput - The input type for the analyzeSpending function.
 * - AnalyzeSpendingOutput - The return type for the analyzeSpending function.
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

const AnalyzeSpendingInputSchema = z.object({
  transactions: z.array(TransactionSchema).describe('A list of financial transactions to analyze.'),
});
export type AnalyzeSpendingInput = z.infer<typeof AnalyzeSpendingInputSchema>;

const AnalyzeSpendingOutputSchema = z.object({
  analysisType: z.enum(['date', 'category']).describe('The type of analysis to use for grouping transactions.'),
  insights: z.string().describe('A summary of spending habits and potential advice based on the analyzed transactions.'),
});
export type AnalyzeSpendingOutput = z.infer<typeof AnalyzeSpendingOutputSchema>;

export async function analyzeSpending(input: AnalyzeSpendingInput): Promise<AnalyzeSpendingOutput> {
  return analyzeSpendingFlow(input);
}

const analyzeSpendingPrompt = ai.definePrompt({
  name: 'analyzeSpendingPrompt',
  input: {schema: AnalyzeSpendingInputSchema},
  output: {schema: AnalyzeSpendingOutputSchema},
  prompt: `You are a financial analyst who provides insights into spending habits.

  Analyze the following transactions and determine whether they should be grouped by date or by category for the most human-readable analysis. Consider the transaction descriptions, and if there are similar transactions with slightly different descriptions, group them together.

  Transactions:
  {{#each transactions}}
  - Amount: {{amount}}, Type: {{type}}, Category: {{category}}, Date: {{date}}{{#if notes}}, Notes: {{notes}}{{/if}}
  {{/each}}

  Based on these transactions, should the data be grouped by date or category for optimal human readability?
  Provide a concise, one-paragraph summary of the spending patterns observed.
  If there are areas for improvement or notable positive habits, mention them.

  Set the 'analysisType' field to either 'date' or 'category'.
  Set the 'insights' field to the summary paragraph you generated.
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

const analyzeSpendingFlow = ai.defineFlow(
  {
    name: 'analyzeSpendingFlow',
    inputSchema: AnalyzeSpendingInputSchema,
    outputSchema: AnalyzeSpendingOutputSchema,
  },
  async input => {
    const {output} = await analyzeSpendingPrompt(input);
    if (!output) {
      throw new Error("The AI model failed to return a response. Please try again.");
    }
    return output;
  }
);
