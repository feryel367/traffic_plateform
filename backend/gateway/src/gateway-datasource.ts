import { RemoteGraphQLDataSource } from '@apollo/gateway';

// This datasource forwards the Authorization header from the client
// to every subgraph, so guards in each service can validate the JWT
export function createDataSource(url: string) {
  return new RemoteGraphQLDataSource({
    url,
    willSendRequest({ request, context }) {
      // context.req is the incoming HTTP request from the Apollo Gateway server option
      const authHeader = context?.req?.headers?.authorization;
      if (authHeader) {
        request.http?.headers.set('authorization', authHeader);
      }
    },
  });
}
