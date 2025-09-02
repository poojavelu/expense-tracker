import { createYoga } from 'graphql-yoga';
import { schema } from '../../../src/graphql/schema';
import { createContext } from '../../../src/graphql/context';
import type { Context } from '../../../src/graphql/context';

export const { handleRequest } = createYoga<Context>({
  schema,
  graphqlEndpoint: '/api/graphql',
  context: createContext,
  fetchAPI: { Response },
});

export { handleRequest as GET, handleRequest as POST };
