'use client';

// The only client boundary on the home page. AI Connect reaches the visitor's wallet in the browser,
// and the panel calls /api/mcp from that same browser.

import { useState } from 'react';
import { AiConnect } from '@tensorpass/aiconnect';
import { AiChatPanel, AiConnectProvider, useAiConnect } from '@tensorpass/aiconnect-react';
import '@tensorpass/aiconnect-react/styles.css';
import { chatPolicy } from '@/lib/chatPolicy';

// TensorPass site keys are public, like a publishable key. Prefer a real tpk_ value from
// the environment, and fall back to the live workers.dev key so Cloudflare builds still
// ship Sign in with TensorPass when the dashboard only has a runtime variable.
const PUBLIC_SITE_KEY = 'tpk_gLptGqZ_fSdt5KIgY3NHXNmx';

function createClient() {
  const envKey = process.env.NEXT_PUBLIC_TENSORPASS_SITE_KEY;
  return new AiConnect({
    siteKey: envKey?.startsWith('tpk_') ? envKey : PUBLIC_SITE_KEY,
    signInCallback: '/aiconnect/callback',
  });
}

// Free answers hide the SDK connect list, including Continue with OpenRouter.
// Keep that sign-in visible in the panel while free answers are the ones answering.
function OpenRouterFooter() {
  const { client, state } = useAiConnect();
  if (state.status === 'connected' || state.status === 'signingIn') {
    return null;
  }

  return (
    <button
      type="button"
      className="petluvs-openrouter"
      onClick={() => void client.signIn('openrouter')}
    >
      Continue with OpenRouter
    </button>
  );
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
        footer={<OpenRouterFooter />}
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
