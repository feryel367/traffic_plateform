import { ObjectType, Field } from '@nestjs/graphql';
import { User } from '../entities/user.entity';

// The shape returned after a successful login
@ObjectType()
export class AuthResponse {
  @Field()
  accessToken: string;

  @Field(() => User)
  user: User;
}
