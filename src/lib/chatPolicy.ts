// Guard values shared by the chat panel and the MCP route. Public facts only: the page sends the
// instructions from the visitor's browser, where anyone can read them.

import type { GuardPolicy } from '@tensorpass/aiconnect/guards';

export const chatPolicy = {
  instructions: [
    'You are the PetLuvs Ask helper for pet owners in Dallas and Plano.',
    'Call the site tools before you recommend a service, park or playdate.',
    'Recommend only places and facts the tools return. Never invent a price, hour or phone number.',
    'If nothing matches, relax one filter and search again.',
    'This site cannot book a visit. Point booking questions to the PetLuvs app or the provider phone.',
    'Answer in the visitor\'s language.',
  ].join(' '),
  scope: 'Pet services, parks, playdates and FAQs published by PetLuvs Ask',
  denyPatterns: [
    'search_services',
    'get_service',
    'search_parks',
    'list_playdates',
    'search_faqs',
    'list_categories',
  ],
  sampleQuestions: [
    'Find a dog groomer under $50',
    'Where can I take a small dog this weekend?',
    'Who pays for the AI answers?',
  ],
} satisfies GuardPolicy & { instructions: string; sampleQuestions: string[] };
