import { Module } from '@nestjs/common';
import { GraphQLModule } from '@nestjs/graphql';
import { ApolloFederationDriver, ApolloFederationDriverConfig } from '@nestjs/apollo';
import { JwtModule } from '@nestjs/jwt';
import { PassportModule } from '@nestjs/passport';
import { PrismaModule } from './prisma/prisma.module';
import { VehicleModule } from './vehicle/vehicle.module';
import { PositionModule } from './position/position.module';
import { JwtStrategy } from './strategies/jwt.strategy';

@Module({
  imports: [
    GraphQLModule.forRoot<ApolloFederationDriverConfig>({
      driver: ApolloFederationDriver,
      autoSchemaFile: { federation: 2 },
      playground: true,
    }),
    PassportModule,
    JwtModule.register({ secret: process.env.JWT_SECRET || 'fallback_secret', global: true }),
    PrismaModule,
    VehicleModule,
    PositionModule,
  ],
  providers: [JwtStrategy],
})
export class AppModule {}
