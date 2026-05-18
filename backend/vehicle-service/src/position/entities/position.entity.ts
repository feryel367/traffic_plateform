import { ObjectType, Field, ID, Float } from '@nestjs/graphql';
import { Directive } from '@nestjs/graphql';

@ObjectType()
@Directive('@key(fields: "id")')
export class Position {
  @Field(() => ID)
  id: string;

  @Field(() => Float)
  latitude: number;

  @Field(() => Float)
  longitude: number;

  @Field()
  timestamp: Date;

  @Field()
  vehicleId: string;
}
