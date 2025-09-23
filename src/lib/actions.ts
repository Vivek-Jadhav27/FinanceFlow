'use server';

import {
  analyzeSpending,
  type AnalyzeSpendingInput,
  type AnalyzeSpendingOutput,
} from '@/ai/flows/spending-analysis-insights';
import {
  financialChat,
  type FinancialChatInput,
  type FinancialChatOutput,
} from '@/ai/flows/financial-chat';


export async function generateInsightsAction(
  input: AnalyzeSpendingInput
): Promise<AnalyzeSpendingOutput> {
  try {
    const result = await analyzeSpending(input);
    return result;
  } catch (error) {
    console.error('Error generating AI insights:', error);
    throw new Error('Failed to generate insights. Please try again.');
  }
}

export async function financialChatAction(
  input: FinancialChatInput
): Promise<FinancialChatOutput> {
  try {
    const result = await financialChat(input);
    return result;
  } catch (error) {
    console.error('Error in financial chat:', error);
    throw new Error('Failed to get response from assistant. Please try again.');
  }
}
