'use server';
/**
 * @fileOverview A personalized travel assistant for Egypt.
 *
 * - suggestHotelsAndExperiences - A function that suggests hotels and local experiences based on user preferences.
 * - PersonalizedSuggesterInput - The input type for the suggestHotelsAndExperiences function.
 * - PersonalizedSuggesterOutput - The return type for the suggestHotelsAndExperiences function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedSuggesterInputSchema = z.object({
  budget: z
    .string()
    .describe(
      'The user\u0027s budget for their trip (e.g., \u0022economy\u0022, \u0022mid-range\u0022, \u0022luxury\u0022).'
    ),
  travelInterests: z
    .array(z.string())
    .describe(
      'A list of the user\u0027s travel interests (e.g., \u0022history\u0022, \u0022beaches\u0022, \u0022adventure\u0022, \u0022food\u0022).'
    ),
  specificDates: z
    .string()
    .describe(
      'The specific dates or period of the user\u0027s trip (e.g., \u0022November 2024\u0022, \u0022December 15-22, 2024\u0022).'
    ),
  numberOfTravelers: z
    .number()
    .describe('The number of people traveling.'),
});
export type PersonalizedSuggesterInput = z.infer<
  typeof PersonalizedSuggesterInputSchema
>;

const PersonalizedSuggesterOutputSchema = z.object({
  hotelRecommendations: z
    .array(
      z.object({
        name: z.string().describe('The name of the hotel.'),
        description: z
          .string()
          .describe('A brief description of the hotel.'),
        location: z.string().describe('The city or region of the hotel.'),
        priceRange: z
          .string()
          .describe('The estimated price range (e.g., \u0022$\u0022, \u0022$$\u0022, \u0022$$$\u0022).'),
        reasons: z
          .array(z.string())
          .describe('Reasons why this hotel is a good fit for the user.'),
      })
    )
    .describe('A list of recommended hotels.'),
  localExperiences: z
    .array(
      z.object({
        name: z.string().describe('The name of the experience.'),
        description: z
          .string()
          .describe('A brief description of the experience.'),
        location: z
          .string()
          .describe('The city or region where the experience takes place.'),
        type: z
          .string()
          .describe(
            'The type of experience (e.g., \u0022historical tour\u0022, \u0022cooking class\u0022, \u0022desert safari\u0022).'
          ),
        reasons: z
          .array(z.string())
          .describe(
            'Reasons why this experience is a good fit for the user.'
          ),
        seasonalEvent: z
          .boolean()
          .describe('True if this is a seasonal event.'),
        datesAvailable: z
          .string()
          .optional()
          .describe('Specific dates or period when the experience is available.'),
      })
    )
    .describe('A list of unique local experiences.'),
});
export type PersonalizedSuggesterOutput = z.infer<
  typeof PersonalizedSuggesterOutputSchema
>;

export async function suggestHotelsAndExperiences(
  input: PersonalizedSuggesterInput
): Promise<PersonalizedSuggesterOutput> {
  return personalizedSuggesterFlow(input);
}

const personalizedSuggesterPrompt = ai.definePrompt({
  name: 'personalizedSuggesterPrompt',
  input: {schema: PersonalizedSuggesterInputSchema},
  output: {schema: PersonalizedSuggesterOutputSchema},
  prompt: `You are an AI-powered personal travel assistant specializing in Egypt. Your goal is to provide tailored hotel recommendations and suggest unique local experiences, considering the user's preferences.

User Preferences:
Budget: {{{budget}}}
Travel Interests: {{{travelInterests}}}
Specific Dates: {{{specificDates}}}
Number of Travelers: {{{numberOfTravelers}}}

Based on these preferences, recommend hotels and suggest unique local experiences, including hidden gems and seasonal events, for a trip to Egypt. Ensure the recommendations are relevant to the specified dates and interests.

Structure your response in JSON format according to the output schema.`,
});

const personalizedSuggesterFlow = ai.defineFlow(
  {
    name: 'personalizedSuggesterFlow',
    inputSchema: PersonalizedSuggesterInputSchema,
    outputSchema: PersonalizedSuggesterOutputSchema,
  },
  async input => {
    const {output} = await personalizedSuggesterPrompt(input);
    return output!;
  }
);
