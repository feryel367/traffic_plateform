import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloGatewayDriver, ApolloGatewayDriverConfig } from '@nestjs/apollo';
import { IntrospectAndCompose, RemoteGraphQLDataSource } from '@apollo/gateway';

// Forwards the client's Authorization header to every subgraph
class AuthenticatedDataSource extends RemoteGraphQLDataSource {
  willSendRequest({ request, context }: any) {
    const auth = context?.req?.headers?.authorization;
    if (auth) request.http?.headers.set('authorization', auth);
  }
}

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloGatewayDriverConfig>({
      driver: ApolloGatewayDriver,
      server: {
        context: ({ req }) => ({ req }), // make req available in willSendRequest
      },
      gateway: {
        buildService: ({ url }) => new AuthenticatedDataSource({ url }),
        supergraphSdl: new IntrospectAndCompose({
          subgraphs: [
            { name: 'auth',         url: process.env.AUTH_SERVICE_URL         || 'http://localhost:3001/graphql' },
            { name: 'vehicle',      url: process.env.VEHICLE_SERVICE_URL      || 'http://localhost:3002/graphql' },
            { name: 'traffic',      url: process.env.TRAFFIC_SERVICE_URL      || 'http://localhost:3003/graphql' },
            { name: 'incident',     url: process.env.INCIDENT_SERVICE_URL     || 'http://localhost:3004/graphql' },
            { name: 'notification', url: process.env.NOTIFICATION_SERVICE_URL || 'http://localhost:3005/graphql' },
          ],
          pollIntervalInMs: 30000, // re-introspect subgraphs every 30s
        }),
      },
    }),
  ],
})
export class AppModule {}
