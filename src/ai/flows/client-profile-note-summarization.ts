'use server';
/**
 * @fileOverview Summarizes client profile notes using AI to provide technicians with a quick understanding of client preferences and service history.
 *
 * - summarizeClientProfileNotes - A function that handles the summarization of client profile notes.
 * - SummarizeClientProfileNotesInput - The input type for the summarizeClientProfileNotes function.
 * - SummarizeClientProfileNotesOutput - The return type for the summarizeClientProfileNotes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeClientProfileNotesInputSchema = z.object({
  notes: z
    .string()
    .describe('The client profile notes to be summarized.'),
});
export type SummarizeClientProfileNotesInput = z.infer<typeof SummarizeClientProfileNotesInputSchema>;

const SummarizeClientProfileNotesOutputSchema = z.object({
  summary: z.string().describe('The summarized client profile notes.'),
});
export type SummarizeClientProfileNotesOutput = z.infer<typeof SummarizeClientProfileNotesOutputSchema>;

export async function summarizeClientProfileNotes(input: SummarizeClientProfileNotesInput): Promise<SummarizeClientProfileNotesOutput> {
  return summarizeClientProfileNotesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'summarizeClientProfileNotesPrompt',
  input: {schema: SummarizeClientProfileNotesInputSchema},
  output: {schema: SummarizeClientProfileNotesOutputSchema},
  prompt: `You are an AI assistant that summarizes client profile notes for salon technicians.

  Summarize the following notes to help the technician quickly understand the client's key preferences and service history before the appointment:

  Notes: {{{notes}}}`,
});

const summarizeClientProfileNotesFlow = ai.defineFlow(
  {
    name: 'summarizeClientProfileNotesFlow',
    inputSchema: SummarizeClientProfileNotesInputSchema,
    outputSchema: SummarizeClientProfileNotesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
