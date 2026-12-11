import "server-only";

import { jobberGraphql, type Connection, type JobberRequestOptions } from "@/server/jobber/graphql";
import { MOCK_CLIENTS, MOCK_QUOTES } from "@/server/jobber/fixtures";
import {
  CLIENT_PAGE_SIZE,
  CLIENT_QUERY,
  clientsPageQuery,
  LINE_ITEMS_PER_QUOTE,
  QUOTE_LINE_ITEMS_QUERY,
  QUOTE_PAGE_SIZE,
  QUOTE_QUERY,
  quotesPageQuery,
} from "@/server/jobber/queries";
import type { ClientNode, LineItemNode, QuoteNode } from "@/server/jobber/read-map";

export type ReaderQuery = { updatedAfter?: string | null };

export type QuotePage = Connection<QuoteNode> & {
  /** Permission errors Jobber returned with the page. */
  notices: string[];
  /** Null nodes removed because Jobber hid them. */
  hidden: number;
};

/** Source of Jobber records. The live and mock readers feed the same sync code. */
export interface JobberReader {
  readonly source: "JOBBER" | "MOCK";
  clientsPage(after: string | null, query?: ReaderQuery): Promise<Connection<ClientNode>>;
  quotesPage(after: string | null, query?: ReaderQuery): Promise<QuotePage>;
  quoteLineItemsPage(quoteId: string, after: string | null): Promise<Connection<LineItemNode>>;
  client(id: string): Promise<ClientNode | null>;
  quote(id: string): Promise<QuoteNode | null>;
}

export function liveReader(options: JobberRequestOptions = {}): JobberReader {
  const request = { retries: 4, timeoutMs: 15_000, ...options };
  return {
    source: "JOBBER",
    async clientsPage(after, query) {
      const updatedAfter = query?.updatedAfter || null;
      const data = await jobberGraphql<{ clients: Connection<ClientNode> }>(
        clientsPageQuery(Boolean(updatedAfter)),
        { first: CLIENT_PAGE_SIZE, after, ...(updatedAfter ? { updatedAfter } : {}) },
        request,
      );
      return data.clients;
    },
    async quotesPage(after, query) {
      const updatedAfter = query?.updatedAfter || null;
      const result = await jobberGraphql<{ quotes: Connection<QuoteNode | null> }>(
        quotesPageQuery(Boolean(updatedAfter)),
        { first: QUOTE_PAGE_SIZE, after, ...(updatedAfter ? { updatedAfter } : {}) },
        { ...request, allowPartial: true },
      );
      const connection = result.data.quotes;
      const nodes = connection.nodes.filter((node): node is QuoteNode => Boolean(node && node.id));
      return {
        nodes,
        pageInfo: connection.pageInfo,
        notices: result.errors.map((error) => error.message).filter((message): message is string => Boolean(message)),
        hidden: connection.nodes.length - nodes.length,
      };
    },
    async quoteLineItemsPage(quoteId, after) {
      const data = await jobberGraphql<{ quote: { lineItems: Connection<LineItemNode> } | null }>(
        QUOTE_LINE_ITEMS_QUERY,
        { id: quoteId, first: LINE_ITEMS_PER_QUOTE, after },
        request,
      );
      return data.quote?.lineItems ?? { nodes: [], pageInfo: { hasNextPage: false, endCursor: null } };
    },
    async client(id) {
      const data = await jobberGraphql<{ client: ClientNode | null }>(CLIENT_QUERY, { id }, request);
      return data.client;
    },
    async quote(id) {
      const data = await jobberGraphql<{ quote: QuoteNode | null }>(QUOTE_QUERY, { id }, request);
      return data.quote;
    },
  };
}

function page<T>(items: T[], after: string | null, size: number): Connection<T> {
  const start = after ? Number(after) : 0;
  const nodes = items.slice(start, start + size);
  const end = start + nodes.length;
  return { nodes, pageInfo: { hasNextPage: end < items.length, endCursor: end < items.length ? String(end) : null } };
}

/** Serves the fixtures in small pages so the pagination path is exercised too. */
export function mockReader(pageSize = 2): JobberReader {
  return {
    source: "MOCK",
    async clientsPage(after) {
      return page(MOCK_CLIENTS, after, pageSize);
    },
    async quotesPage(after) {
      return { ...page(MOCK_QUOTES, after, pageSize), notices: [], hidden: 0 };
    },
    async quoteLineItemsPage(quoteId, after) {
      const quote = MOCK_QUOTES.find((q) => q.id === quoteId);
      return page(quote?.lineItems?.nodes ?? [], after, LINE_ITEMS_PER_QUOTE);
    },
    async client(id) {
      return MOCK_CLIENTS.find((c) => c.id === id) ?? null;
    },
    async quote(id) {
      return MOCK_QUOTES.find((q) => q.id === id) ?? null;
    },
  };
}
