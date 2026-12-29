# PetLuvs Ask

A mobile-friendly pet helper website. Visitors browse demo services, parks and playdates, then ask questions in a chat that runs on **their own AI account** through [TensorPass AI Connect](https://tensorpass.app/docs).

The site holds no OpenAI, Anthropic or Google key and pays nothing per answer. The model reads this site's published data through an MCP server at `/api/mcp`.

This project is a separate website. It does not change the PetLuvs mobile app.

## What it shows

- A phone-first catalog of grooming, training, sitting, vet care, walks, parks and playdates
- AI Connect chat (`AiChatPanel`) with suggested questions
- Six read-only MCP tools: `list_categories`, `search_services`, `get_service`, `search_parks`, `list_playdates`, `search_faqs`
- Answers limited to the demo data on this site

All listings are fictional demo data for Dallas and Plano.

## Run it

```bash
cd petluvs-ask
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To get real answers:

1. On a computer, install [AI Wallet](https://tensorpass.app/wallet) and connect an AI account, or choose Continue with OpenRouter.
2. On a phone, install the TensorPass app, connect an account, then open this site in Safari or Chrome.
3. Tap **Ask PetLuvs** and try “Find a dog groomer under $50”.

## Site key

A site key turns on free answers, Sign in with TensorPass, and the TensorPass connector. Create one after you sign in to TensorPass:

```bash
npx @tensorpass/aiconnect site-key localhost
```

Put the public key in `.env.local`:

```bash
NEXT_PUBLIC_TENSORPASS_SITE_KEY=tpk_...
```

The chat still works without a key through AI Wallet or OpenRouter.

## Tests

```bash
npm test
npm run build
```

`npm test` checks the catalog search. The MCP route is at `POST /api/mcp`. `GET` and `DELETE` return 405, which is expected for a stateless MCP server.

## Phone flow

| Where the visitor is | What happens |
| --- | --- |
| Safari on iPhone with the TensorPass app | The page uses AI Wallet in Safari |
| Chrome on Android | The page hands the visit to the TensorPass app |
| TensorPass app browser | The page uses the wallet inside the app |
| Desktop Chrome or Firefox | The page uses the AI Wallet extension |

## Stack

Next.js, React, `@tensorpass/aiconnect`, `@tensorpass/aiconnect-react`, `@modelcontextprotocol/sdk`.
