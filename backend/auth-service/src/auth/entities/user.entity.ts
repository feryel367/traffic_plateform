import { ObjectType, Field, ID, registerEnumType } from '@nestjs/graphql';
import { Directive } from '@nestjs/graphql';

// Register the enum so GraphQL knows about it
export enum UserRole {
  ADMIN = 'ADMIN',
  OPERATOR = 'OPERATOR',
}

registerEnumType(UserRole, { name: 'UserRole' });

// @key makes User resolvable across the federated graph
@ObjectType()
@Directive('@key(fields: "id")')
export class User {
  @Field(() => ID)
  id: string;

  @Field()
  email: string;

  // password is never exposed through GraphQL
  password?: string;

  @Field(() => UserRole)
  role: UserRole;

  @Field()
  createdAt: Date;
}
