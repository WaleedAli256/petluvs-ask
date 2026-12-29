// PetLuvs Ask MCP server at /api/mcp. The browser calls this origin, so CORS is not needed.
// Each POST gets a new stateless server. Tools only read published demo data.

import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js';
import { checkToolResult } from '@tensorpass/aiconnect/guards';
import { z } from 'zod';
import {
  CATEGORIES,
  getService,
  listCategories,
  listPlaydates,
  searchFaqs,
  searchParks,
  searchServices,
} from '@/lib/catalog';
import { chatPolicy } from '@/lib/chatPolicy';
import { takeRateLimit, tooManyRequests, visitorAddress } from '@/lib/rateLimit';

const MAX_BODY_BYTES = 16_384;
const READ_ONLY = { readOnlyHint: true, openWorldHint: false };

const text = (value: string, isError = false) => ({
  content: [{ type: 'text' as const, text: value }],
  isError,
});

const checked = (value: string) => (
  checkToolResult(value, chatPolicy).ok ? text(value) : text('This result is not available.', true)
);

function petluvsServer() {
  const server = new McpServer({ name: 'petluvs-ask', version: '0.1.0' });

  server.registerTool('list_categories', {
    title: 'List service categories',
    description: 'The service categories search_services accepts, with how many published services each one has.',
    annotations: READ_ONLY,
  }, async () => checked(JSON.stringify(listCategories())));

  server.registerTool('search_services', {
    title: 'Search pet services',
    description: 'Find published pet services by words, category, city and maximum starting price in US dollars. '
      + 'Send only the filters the visitor named. With no arguments it lists every service. '
      + 'If nothing matches, the answer is [] and a relaxed filter is the next try.',
    inputSchema: {
      query: z.string().max(80).optional().describe('Words from a service name, neighborhood or pet type.'),
      category: z.enum(CATEGORIES).optional().describe('One category from list_categories.'),
      city: z.string().max(40).optional().describe('City name, such as Dallas or Plano.'),
      maxPriceUsd: z.number().positive().max(200).optional().describe('Highest starting price in US dollars.'),
    },
    annotations: READ_ONLY,
  }, async (args) => checked(JSON.stringify(searchServices(args))));

  server.registerTool('get_service', {
    title: 'Get one service',
    description: 'Full published details for one service id returned by search_services.',
    inputSchema: {
      id: z.string().min(1).max(40).describe('The service id, such as svc-paws-polish.'),
    },
    annotations: READ_ONLY,
  }, async ({ id }) => {
    const service = getService(id);
    return service ? checked(JSON.stringify(service)) : text(`No service has the id ${id}.`, true);
  });

  server.registerTool('search_parks', {
    title: 'Search dog parks',
    description: 'Find published parks by words, city and whether the park is fenced.',
    inputSchema: {
      query: z.string().max(80).optional().describe('Words from a park name or neighborhood.'),
      city: z.string().max(40).optional().describe('City name, such as Dallas.'),
      fenced: z.boolean().optional().describe('True for a fenced dog run, false for an open trail.'),
    },
    annotations: READ_ONLY,
  }, async (args) => checked(JSON.stringify(searchParks(args))));

  server.registerTool('list_playdates', {
    title: 'List playdates',
    description: 'Upcoming published playdates. size may be small, medium, large or any.',
    inputSchema: {
      size: z.enum(['small', 'medium', 'large', 'any']).optional()
        .describe('Dog size the visitor named. Leave it out for every playdate.'),
    },
    annotations: READ_ONLY,
  }, async ({ size }) => checked(JSON.stringify(listPlaydates({ size }))));

  server.registerTool('search_faqs', {
    title: 'Search FAQs',
    description: 'Search published answers about booking, playdates, phones and who pays for AI answers.',
    inputSchema: {
      query: z.string().max(80).optional().describe('Words from the visitor question.'),
    },
    annotations: READ_ONLY,
  }, async ({ query }) => checked(JSON.stringify(searchFaqs(query))));

  return server;
}

export async function POST(request: Request): Promise<Response> {
  const allowed = takeRateLimit(visitorAddress(request.headers, 'x-real-ip'));
  if (!allowed.ok) {
    return tooManyRequests(allowed.retryAfterSeconds);
  }

  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined,
    maxRequestBodySize: MAX_BODY_BYTES,
  });
  await petluvsServer().connect(transport);
  return transport.handleRequest(request);
}

function methodNotAllowed(): Response {
  return Response.json({ error: 'Method not allowed' }, { status: 405, headers: { Allow: 'POST' } });
}

export const GET = methodNotAllowed;
export const DELETE = methodNotAllowed;
