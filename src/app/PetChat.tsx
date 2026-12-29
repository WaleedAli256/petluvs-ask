'use client';

// The only client boundary on the home page. AI Connect reaches the visitor's wallet in the browser,
// and the panel calls /api/mcp from that same browser.

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '@/lib/chatPolicy';

function createClient() {
  return new AiConnect({
    siteKey: process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY,
    signInCallback: '/aiconnect/callback',
  });
}

export function PetChat() {
  const [client] = useState(createClient);

  return (
    <AiConnectProvider client={client}>
      <AiChatPanel
        title="PetLuvs Ask"
        intro="Ask about groomers, parks, playdates or this site. Answers run on your own AI account."
        placeholder="Find a dog groomer under $50"
        system={chatPolicy.instructions}
        mcp="/api/mcp"
        guards={chatPolicy}
        suggestions={chatPolicy.sampleQuestions}
        launcherLabel="Ask PetLuvs"
        toolLabels={{
          list_categories: 'Checking service types',
          search_services: 'Searching services',
          get_service: 'Reading service details',
          search_parks: 'Searching parks',
          list_playdates: 'Checking playdates',
          search_faqs: 'Reading FAQs',
        }}
      />
    </AiConnectProvider>
  );
}
